import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

// ממשק למאמר
export interface BlogPost {
  id: string;
  title: string;
  description: string;
  content: string;
  category: string;
  date: string;
  author: string;
  views: number;
  likes: number;
  image: string;
  tags: string[];
  slug: string;
}

// פונקציה להמרת שם תיקייה לקטגוריה בעברית
const categoryMap: { [key: string]: string } = {
  'plumbing': 'אינסטלציה',
  'leak-detection': 'איתור נזילות',
  'renovations': 'שיפוצים',
  'housekeeping': 'תחזוקת בית',
  'tips': 'טיפים והמלצות'
};

// פונקציה לקריאת כל המאמרים
export async function getAllPosts(): Promise<BlogPost[]> {
  const blogDir = path.join(process.cwd(), 'app/blog');
  const categories = ['plumbing', 'leak-detection', 'renovations', 'housekeeping', 'tips'];
  let posts: BlogPost[] = [];

  for (const category of categories) {
    const categoryDir = path.join(blogDir, category);
    if (!fs.existsSync(categoryDir)) continue;

    const files = fs.readdirSync(categoryDir);
    const categoryPosts = files
      .filter(file => file.endsWith('.mdx'))
      .map(file => {
        const filePath = path.join(categoryDir, file);
        const fileContent = fs.readFileSync(filePath, 'utf8');
        const { data, content } = matter(fileContent);
        
        return {
          id: path.basename(file, '.mdx'),
          title: data.title,
          description: data.description,
          content: content,
          category: categoryMap[category] || category,
          date: data.date,
          author: data.author,
          views: data.views || 0,
          likes: data.likes || 0,
          image: data.image || `/images/blog/${category}/default.jpg`,
          tags: data.tags || [],
          slug: `${category}/${path.basename(file, '.mdx')}`
        };
      });

    posts = [...posts, ...categoryPosts];
  }

  // מיון לפי תאריך מהחדש לישן
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

// פונקציה לקבלת מאמר ספציפי לפי קטגוריה וslug
export async function getPostBySlug(category: string, slug: string): Promise<BlogPost | null> {
  const filePath = path.join(process.cwd(), 'app/blog', category, `${slug}.mdx`);
  
  if (!fs.existsSync(filePath)) return null;

  const fileContent = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContent);

  return {
    id: slug,
    title: data.title,
    description: data.description,
    content: content,
    category: categoryMap[category] || category,
    date: data.date,
    author: data.author,
    views: data.views || 0,
    likes: data.likes || 0,
    image: data.image || `/images/blog/${category}/default.jpg`,
    tags: data.tags || [],
    slug: `${category}/${slug}`
  };
}

// פונקציה לקבלת מאמרים לפי קטגוריה
export async function getPostsByCategory(category: string): Promise<BlogPost[]> {
  const posts = await getAllPosts();
  return posts.filter(post => post.category === categoryMap[category]);
}

// פונקציה לקבלת המאמרים הפופולריים ביותר
export async function getPopularPosts(limit: number = 5): Promise<BlogPost[]> {
  const posts = await getAllPosts();
  return posts.sort((a, b) => b.views - a.views).slice(0, limit);
}

// פונקציה לקבלת המאמרים האחרונים
export async function getRecentPosts(limit: number = 5): Promise<BlogPost[]> {
  const posts = await getAllPosts();
  return posts.slice(0, limit);
}

// פונקציה לחיפוש מאמרים
export async function searchPosts(query: string): Promise<BlogPost[]> {
  const posts = await getAllPosts();
  const searchTerm = query.toLowerCase();
  
  return posts.filter(post => 
    post.title.toLowerCase().includes(searchTerm) ||
    post.description.toLowerCase().includes(searchTerm) ||
    post.content.toLowerCase().includes(searchTerm) ||
    post.tags.some(tag => tag.toLowerCase().includes(searchTerm))
  );
} 