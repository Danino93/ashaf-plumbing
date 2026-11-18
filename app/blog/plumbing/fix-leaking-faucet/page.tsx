import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { serialize } from 'next-mdx-remote/serialize'
import DarkGradientLayout from '@/app/components/layouts/DarkGradientLayout'
import MDXArticleWrapper from './MDXArticleWrapper'

import { getArticleMetadata } from '../../utils/blogUtils'

export async function generateMetadata() {
  return getArticleMetadata('plumbing', 'fix-leaking-faucet')
}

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
  const files = await fs.promises.readdir(categoryPath)
  const mdxFiles = files.filter(file => file.endsWith('.mdx'))
  
  // מיון הקבצים לפי תאריך
  const articles = await Promise.all(
    mdxFiles.map(async (file) => {
      const source = await fs.promises.readFile(path.join(categoryPath, file), 'utf8')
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
  const source = await fs.promises.readFile(articlePath, 'utf8')
  
  // חילוץ ה-frontmatter והתוכן
  const { data, content } = matter(source)
  const frontmatter = data as Frontmatter
  
  // מציאת המאמרים הקודם והבא
  const { prev, next } = await getAdjacentArticles(currentSlug, category)
  
  // המרת התוכן ל-MDX
  const mdxSource = await serialize(content, {
    blockJS: false,
    mdxOptions: {
      development: process.env.NODE_ENV === 'development',
    },
  })

  const navigation = {
    prev: prev ? { slug: prev.slug, title: prev.title, category } : undefined,
    next: next ? { slug: next.slug, title: next.title, category } : undefined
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
            "url": "https://ashaf-d.com/blog/plumbing/fix-leaking-faucet",
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://ashaf-d.com/blog/plumbing/fix-leaking-faucet"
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