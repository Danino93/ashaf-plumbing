import { promises as fs } from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const postsDirectory = path.join(process.cwd(), 'app/blog')
    const categories = await fs.readdir(postsDirectory)
    
    const posts = []
    
    for (const category of categories) {
      const categoryPath = path.join(postsDirectory, category)
      const stat = await fs.stat(categoryPath)
      
      if (stat.isDirectory()) {
        const files = await fs.readdir(categoryPath)
        
        for (const file of files) {
          if (file.endsWith('.mdx')) {
            const filePath = path.join(categoryPath, file)
            const fileContents = await fs.readFile(filePath, 'utf8')
            const { data } = matter(fileContents)
            
            posts.push({
              slug: `${category}/${file.replace('.mdx', '')}`,
              title: data.title,
              description: data.description,
              date: data.date,
              author: data.author,
              category: category,
              tags: data.tags,
              image: data.image,
              readTime: data.readTime,
              views: Math.floor(Math.random() * 1000), // לצורך הדגמה
              likes: Math.floor(Math.random() * 100), // לצורך הדגמה
            })
          }
        }
      }
    }
    
    return NextResponse.json(posts)
  } catch (error) {
    console.error('Error loading blog posts:', error)
    return NextResponse.json({ error: 'Failed to load blog posts' }, { status: 500 })
  }
} 