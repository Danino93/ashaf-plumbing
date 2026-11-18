import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { serialize } from 'next-mdx-remote/serialize'
import DarkGradientLayout from '@/app/components/layouts/DarkGradientLayout'
import MDXArticleWrapper from './MDXArticleWrapper'

import { getArticleMetadata } from '../../utils/blogUtils'

export async function generateMetadata() {
  return getArticleMetadata('renovations', 'complete-apartment-renovation')
}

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

function validateFrontmatter(data: unknown): Frontmatter {
  if (!data || typeof data !== 'object') {
    throw new Error('Invalid frontmatter: data is not an object')
  }

  const frontmatter = data as Partial<Frontmatter>
  
  if (!frontmatter.title || typeof frontmatter.title !== 'string') {
    throw new Error('Invalid frontmatter: missing or invalid title')
  }
  if (!frontmatter.description || typeof frontmatter.description !== 'string') {
    throw new Error('Invalid frontmatter: missing or invalid description')
  }
  if (!frontmatter.date || typeof frontmatter.date !== 'string') {
    throw new Error('Invalid frontmatter: missing or invalid date')
  }
  if (!frontmatter.author || typeof frontmatter.author !== 'string') {
    throw new Error('Invalid frontmatter: missing or invalid author')
  }
  if (!frontmatter.category || typeof frontmatter.category !== 'string') {
    throw new Error('Invalid frontmatter: missing or invalid category')
  }
  if (!Array.isArray(frontmatter.tags)) {
    throw new Error('Invalid frontmatter: missing or invalid tags')
  }
  if (!frontmatter.image || typeof frontmatter.image !== 'string') {
    throw new Error('Invalid frontmatter: missing or invalid image')
  }
  if (!frontmatter.readTime || typeof frontmatter.readTime !== 'string') {
    throw new Error('Invalid frontmatter: missing or invalid readTime')
  }

  return frontmatter as Frontmatter
}

export default async function ArticlePage() {
  // קריאת קובץ ה-MDX
  const filePath = path.join(process.cwd(), 'app/blog/renovations/complete-apartment-renovation.mdx')
  const source = fs.readFileSync(filePath, 'utf8')
  
  // חילוץ תוכן ומטא-דאטה
  const { data, content } = matter(source)
  const frontmatter = validateFrontmatter(data)
  
  // המרת תוכן ל-MDX
  const mdxSource = await serialize(content, { blockJS: false })

  // קריאת כל המאמרים בקטגוריה לצורך ניווט
  const categoryPath = path.join(process.cwd(), 'app/blog/renovations')
  const files = fs.readdirSync(categoryPath)
    .filter(file => file.endsWith('.mdx'))
  
  const articles = files.map(file => {
    const source = fs.readFileSync(path.join(categoryPath, file), 'utf8')
    const { data } = matter(source)
    return {
      slug: file.replace('.mdx', ''),
      title: data.title,
      category: 'renovations'
    }
  })

  // מציאת המאמר הנוכחי במערך
  const currentIndex = articles.findIndex(article => 
    article.slug === 'complete-apartment-renovation'
  )

  // יצירת אובייקט ניווט
  const navigation = {
    prev: currentIndex > 0 ? articles[currentIndex - 1] : undefined,
    next: currentIndex < articles.length - 1 ? articles[currentIndex + 1] : undefined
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
            "url": "https://ashaf-d.com/blog/renovations/complete-apartment-renovation",
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://ashaf-d.com/blog/renovations/complete-apartment-renovation"
            }
          })
        }}
      />
    <DarkGradientLayout
      title={frontmatter.title}
      subtitle={frontmatter.description}
      description="מאמרים מקצועיים בתחום השיפוצים והבנייה"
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