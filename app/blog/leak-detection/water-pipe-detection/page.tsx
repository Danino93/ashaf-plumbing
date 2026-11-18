import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { serialize } from 'next-mdx-remote/serialize'
import DarkGradientLayout from '@/app/components/layouts/DarkGradientLayout'
import MDXArticleWrapper from './MDXArticleWrapper'

import { getArticleMetadata } from '../../utils/blogUtils'

export async function generateMetadata() {
  return getArticleMetadata('leak-detection', 'water-pipe-detection')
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

  const requiredFields: (keyof Frontmatter)[] = [
    'title',
    'description',
    'date',
    'author',
    'category',
    'tags',
    'image',
    'readTime'
  ]

  for (const field of requiredFields) {
    if (!(field in data)) {
      throw new Error(`Invalid frontmatter: missing required field "${field}"`)
    }
  }

  return data as Frontmatter
}

export default async function ArticlePage() {
  // קריאת קובץ ה-MDX
  const mdxPath = path.join(process.cwd(), 'app/blog/leak-detection/water-pipe-detection.mdx')
  const source = fs.readFileSync(mdxPath, 'utf-8')
  
  // חילוץ תוכן ומטא-דאטה
  const { data, content } = matter(source)
  const frontmatter = validateFrontmatter(data)
  
  // המרת התוכן ל-MDX
  const mdxSource = await serialize(content, { blockJS: false })
  
  // קריאת כל המאמרים בקטגוריה לצורך ניווט
  const categoryPath = path.join(process.cwd(), 'app/blog/leak-detection')
  const files = fs.readdirSync(categoryPath)
    .filter(file => file.endsWith('.mdx'))
    .map(file => {
      const source = fs.readFileSync(path.join(categoryPath, file), 'utf-8')
      const { data } = matter(source)
      return {
        slug: file.replace('.mdx', ''),
        title: data.title,
        category: data.category
      }
    })
    .sort((a, b) => a.title.localeCompare(b.title))

  // מציאת המאמר הקודם והבא
  const currentIndex = files.findIndex(file => file.slug === 'water-pipe-detection')
  const navigation = {
    prev: currentIndex > 0 ? files[currentIndex - 1] : undefined,
    next: currentIndex < files.length - 1 ? files[currentIndex + 1] : undefined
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
            "url": "https://ashaf-d.com/blog/leak-detection/water-pipe-detection",
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://ashaf-d.com/blog/leak-detection/water-pipe-detection"
            }
          })
        }}
      />
    <DarkGradientLayout
      title={frontmatter.title}
      subtitle={frontmatter.description}
      description="מאמרים מקצועיים בתחום איתור נזילות ותיקון נזקי מים"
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