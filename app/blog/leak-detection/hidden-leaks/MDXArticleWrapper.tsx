"use client";

// רינדור בצד השרת: גוגל מקבל את גוף המאמר ב-HTML הראשוני
import MDXArticleClient from '@/app/components/MDXArticle'

interface MDXArticleWrapperProps {
  source: any
  frontmatter: any
  navigation: any
}

export default function MDXArticleWrapper({ source, frontmatter, navigation }: MDXArticleWrapperProps) {
  return (
    <MDXArticleClient 
      source={source} 
      frontmatter={frontmatter}
      navigation={navigation}
    />
  )
} 