"use client";

import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { serialize } from 'next-mdx-remote/serialize'
import DarkGradientLayout from '@/app/components/layouts/DarkGradientLayout'
import dynamic from 'next/dynamic'

const MDXArticle = dynamic(() => import('@/app/components/MDXArticle'), {
  ssr: false,
  loading: () => (
    <div className="animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-2/3"></div>
    </div>
  ),
})

// הגדרת הטיפוס של ה-frontmatter
interface Frontmatter {
  title: string
  description: string
  date: string
  author: string
  category: string
  tags: string[]
  image: string
  readTime: string
}

// פונקציית עזר לוודא שה-frontmatter תקין
function validateFrontmatter(data: unknown): Frontmatter {
  const frontmatter = data as any
  
  if (!frontmatter.title || typeof frontmatter.title !== 'string') {
    throw new Error('Missing or invalid title in frontmatter')
  }
  if (!frontmatter.description || typeof frontmatter.description !== 'string') {
    throw new Error('Missing or invalid description in frontmatter')
  }
  if (!frontmatter.date || typeof frontmatter.date !== 'string') {
    throw new Error('Missing or invalid date in frontmatter')
  }
  if (!frontmatter.author || typeof frontmatter.author !== 'string') {
    throw new Error('Missing or invalid author in frontmatter')
  }
  if (!frontmatter.category || typeof frontmatter.category !== 'string') {
    throw new Error('Missing or invalid category in frontmatter')
  }
  if (!Array.isArray(frontmatter.tags)) {
    throw new Error('Missing or invalid tags in frontmatter')
  }
  if (!frontmatter.image || typeof frontmatter.image !== 'string') {
    throw new Error('Missing or invalid image in frontmatter')
  }
  if (!frontmatter.readTime || typeof frontmatter.readTime !== 'string') {
    throw new Error('Missing or invalid readTime in frontmatter')
  }

  return frontmatter as Frontmatter
}

export default async function ArticlePage() {
  // קריאת קובץ ה-MDX
  const filePath = path.join(process.cwd(), 'app/blog/tips/caustic-soda-dangers.mdx')
  const source = fs.readFileSync(filePath, 'utf8')
  
  // חילוץ תוכן ומטא-דאטה
  const { data, content } = matter(source)
  const frontmatter = validateFrontmatter(data)
  
  // המרת תוכן ל-MDX
  const mdxSource = await serialize(content)

  // קריאת כל המאמרים בקטגוריה לצורך ניווט
  const categoryPath = path.join(process.cwd(), 'app/blog/tips')
  const files = fs.readdirSync(categoryPath)
    .filter(file => file.endsWith('.mdx'))
  
  const articles = files.map(file => {
    const source = fs.readFileSync(path.join(categoryPath, file), 'utf8')
    const { data } = matter(source)
    return {
      slug: file.replace('.mdx', ''),
      title: data.title,
      category: 'tips'
    }
  })

  // מציאת המאמר הנוכחי במערך
  const currentIndex = articles.findIndex(article => 
    article.slug === 'caustic-soda-dangers'
  )

  // יצירת אובייקט ניווט
  const navigation = {
    prev: currentIndex > 0 ? articles[currentIndex - 1] : undefined,
    next: currentIndex < articles.length - 1 ? articles[currentIndex + 1] : undefined
  }

  return (
    <DarkGradientLayout
      title={frontmatter.title}
      subtitle={frontmatter.description}
      description="טיפים והמלצות מקצועיות לתחזוקת הבית"
    >
      <MDXArticle 
        source={mdxSource} 
        frontmatter={frontmatter}
        navigation={navigation}
      />
    </DarkGradientLayout>
  )
} 