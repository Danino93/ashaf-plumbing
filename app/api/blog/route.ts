import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export async function GET() {
  try {
    const postsDirectory = path.join(process.cwd(), 'app/blog');
    const categories = ['plumbing', 'leak-detection', 'renovations', 'housekeeping', 'tips'];
    const posts = [];

    for (const category of categories) {
      const categoryPath = path.join(postsDirectory, category);
      
      try {
        const files = fs.readdirSync(categoryPath);
        
        for (const file of files) {
          if (file.endsWith('.mdx')) {
            const filePath = path.join(categoryPath, file);
            const fileContents = fs.readFileSync(filePath, 'utf8');
            const { data } = matter(fileContents);
            
            posts.push({
              title: data.title,
              description: data.description,
              category: data.category,
              image: data.image,
              date: data.date,
              slug: `/blog/${category}/${file.replace('.mdx', '')}`,
              readTime: data.readTime
            });
          }
        }
      } catch (error) {
        console.error(`Error reading category ${category}:`, error);
      }
    }

    // מיון לפי תאריך
    const sortedPosts = posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return NextResponse.json(sortedPosts);
  } catch (error) {
    console.error('Error fetching posts:', error);
    return NextResponse.json({ error: 'Failed to fetch posts' }, { status: 500 });
  }
} 