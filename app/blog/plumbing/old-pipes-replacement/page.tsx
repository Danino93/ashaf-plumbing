import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { serialize } from 'next-mdx-remote/serialize'
import DarkGradientLayout from '@/app/components/layouts/DarkGradientLayout'
import MDXArticleWrapper from './MDXArticleWrapper'

import { getArticleMetadata } from '../../utils/blogUtils'

export async function generateMetadata() {
  return getArticleMetadata('plumbing', 'old-pipes-replacement')
}

export default async function ArticlePage() {
  const mdxFilePath = path.join(process.cwd(), 'app/blog/plumbing/old-pipes-replacement.mdx')
  const source = fs.readFileSync(mdxFilePath, 'utf-8')
  const { data: frontmatter, content } = matter(source)
  
  // Serialize the MDX content
  const mdxSource = await serialize(content, { blockJS: false })

  // Get navigation data
  const categoryPath = path.join(process.cwd(), 'app/blog/plumbing')
  const files = fs.readdirSync(categoryPath)
  const mdxFiles = files.filter(file => file.endsWith('.mdx'))
  const sortedFiles = mdxFiles.sort((a, b) => {
    const aData = matter(fs.readFileSync(path.join(categoryPath, a), 'utf-8')).data
    const bData = matter(fs.readFileSync(path.join(categoryPath, b), 'utf-8')).data
    return new Date(bData.date).getTime() - new Date(aData.date).getTime()
  })

  const currentIndex = sortedFiles.indexOf('old-pipes-replacement.mdx')
  const navigation = {
    prev: currentIndex < sortedFiles.length - 1 ? {
      slug: sortedFiles[currentIndex + 1].replace('.mdx', ''),
      title: matter(fs.readFileSync(path.join(categoryPath, sortedFiles[currentIndex + 1]), 'utf-8')).data.title,
      category: 'plumbing'
    } : undefined,
    next: currentIndex > 0 ? {
      slug: sortedFiles[currentIndex - 1].replace('.mdx', ''),
      title: matter(fs.readFileSync(path.join(categoryPath, sortedFiles[currentIndex - 1]), 'utf-8')).data.title,
      category: 'plumbing'
    } : undefined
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
            "url": "https://ashaf-d.com/blog/plumbing/old-pipes-replacement",
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://ashaf-d.com/blog/plumbing/old-pipes-replacement"
            }
          })
        }}
      />
    <DarkGradientLayout
      title={frontmatter.title}
      subtitle={frontmatter.description}
      description="מאמרים מקצועיים בתחום האינסטלציה והשיפוצים"
    >
      <div className="min-h-screen">
        <MDXArticleWrapper 
          source={mdxSource} 
          frontmatter={frontmatter}
          navigation={navigation}
        />
      </div>
    </DarkGradientLayout>
    </>
  )
} 