"use client";

import dynamic from 'next/dynamic'

const MDXArticleClient = dynamic(() => import('@/app/components/MDXArticle'), {
  ssr: false,
  loading: () => (
    <div className="animate-pulse">
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
      <div className="h-4 bg-gray-200 rounded w-5/6"></div>
    </div>
  )
})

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