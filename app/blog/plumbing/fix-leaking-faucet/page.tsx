import { promises as fs } from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { serialize } from 'next-mdx-remote/serialize'
import MDXArticle from '@/app/components/MDXArticle'
import DarkGradientLayout from '@/app/components/layouts/DarkGradientLayout'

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

async function getAdjacentArticles(currentSlug: string, category: string) {
  const categoryPath = path.join(process.cwd(), 'app/blog', category)
  const files = await fs.readdir(categoryPath)
  const mdxFiles = files.filter(file => file.endsWith('.mdx'))
  
  // מיון הקבצים לפי תאריך
  const articles = await Promise.all(
    mdxFiles.map(async (file) => {
      const source = await fs.readFile(path.join(categoryPath, file), 'utf8')
      const { data } = matter(source)
      return {
        slug: file.replace('.mdx', ''),
        title: data.title,
        date: data.date,
        category
      }
    })
  )
  
  articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  
  const currentIndex = articles.findIndex(article => article.slug === currentSlug)
  
  return {
    prev: currentIndex < articles.length - 1 ? articles[currentIndex + 1] : undefined,
    next: currentIndex > 0 ? articles[currentIndex - 1] : undefined
  }
}

export default async function ArticlePage() {
  const currentSlug = 'fix-leaking-faucet'
  const category = 'plumbing'
  
  // קריאת קובץ ה-MDX
  const articlePath = path.join(process.cwd(), 'app/blog', category, `${currentSlug}.mdx`)
  const source = await fs.readFile(articlePath, 'utf8')
  
  // חילוץ ה-frontmatter והתוכן
  const { data, content } = matter(source)
  const frontmatter = data as Frontmatter
  
  // מציאת המאמרים הקודם והבא
  const { prev, next } = await getAdjacentArticles(currentSlug, category)
  
  // המרת התוכן ל-MDX
  const mdxSource = await serialize(content, {
    mdxOptions: {
      development: process.env.NODE_ENV === 'development',
    },
  })

  return (
    <DarkGradientLayout
      title={frontmatter.title}
      subtitle={frontmatter.description}
      description="מאמרים מקצועיים בתחום האינסטלציה והשיפוצים"
    >
      <MDXArticle 
        source={mdxSource} 
        frontmatter={frontmatter}
        navigation={{ prev, next }}
      />
    </DarkGradientLayout>
  )
} 