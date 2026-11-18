import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { serialize } from 'next-mdx-remote/serialize'
import DarkGradientLayout from '@/app/components/layouts/DarkGradientLayout'
import MDXArticleWrapper from './MDXArticleWrapper'

import { getArticleMetadata } from '../../utils/blogUtils'

export async function generateMetadata() {
  return getArticleMetadata('plumbing', 'no-water-at-home')
}

// הוספת טיפוס ל-frontmatter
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
  const filePath = path.join(process.cwd(), 'app/blog/plumbing/no-water-at-home.mdx')
  const source = fs.readFileSync(filePath, 'utf-8')
  
  // חילוץ ה-frontmatter והתוכן עם וידוא טיפוסים
  const { data, content } = matter(source)
  const frontmatter = validateFrontmatter(data)
  
  // המרת התוכן ל-MDX
  const mdxSource = await serialize(content, { blockJS: false })

  // קריאת כל המאמרים בקטגוריה לצורך ניווט
  const categoryPath = path.join(process.cwd(), 'app/blog/plumbing')
  const files = fs.readdirSync(categoryPath)
  const mdxFiles = files.filter(file => file.endsWith('.mdx'))

  // מיון המאמרים לפי תאריך
  const articles = mdxFiles.map(file => {
    const source = fs.readFileSync(path.join(categoryPath, file), 'utf-8')
    const { data } = matter(source)
    return {
      slug: file.replace('.mdx', ''),
      title: data.title,
      category: data.category
    }
  }).sort((a, b) => {
    const aSource = fs.readFileSync(path.join(categoryPath, `${a.slug}.mdx`), 'utf-8')
    const bSource = fs.readFileSync(path.join(categoryPath, `${b.slug}.mdx`), 'utf-8')
    const aDate = matter(aSource).data.date
    const bDate = matter(bSource).data.date
    return new Date(bDate).getTime() - new Date(aDate).getTime()
  })

  // מציאת האינדקס של המאמר הנוכחי
  const currentIndex = articles.findIndex(article => article.slug === 'no-water-at-home')
  
  // יצירת אובייקט הניווט
  const navigation = {
    prev: currentIndex < articles.length - 1 ? articles[currentIndex + 1] : undefined,
    next: currentIndex > 0 ? articles[currentIndex - 1] : undefined
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": frontmatter.title,
            "description": frontmatter.description,
            "datePublished": frontmatter.date,
            "dateModified": frontmatter.date,
            "author": {
              "@type": "Person",
              "name": frontmatter.author || "אשף האינסטלציה",
              "url": "https://ashaf-d.com"
            },
            "publisher": {
              "@type": "Organization",
              "name": "אשף האינסטלציה",
              "url": "https://ashaf-d.com"
            },
            "url": "https://ashaf-d.com/blog/plumbing/no-water-at-home",
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://ashaf-d.com/blog/plumbing/no-water-at-home"
            }
          })
        }}
      />
    <DarkGradientLayout
      title={frontmatter.title}
      subtitle={frontmatter.description}
      description="מאמרים מקצועיים בתחום האינסטלציה והשיפוצים"
    >
      <MDXArticleWrapper 
        source={mdxSource} 
        frontmatter={frontmatter}
        navigation={navigation}
      />
    </DarkGradientLayout>
    </>
  )
} 