import os
import re
from pathlib import Path

blog_dir = Path(r"C:\Users\danin\ashaf-plumbing\app\blog")
count = 0

dynamic_pattern = re.compile(r"import dynamic from 'next/dynamic'\s*const MDXArticle = dynamic\(\(\) => import\('@/app/components/MDXArticle'\), \{[^\}]+\}\)", re.DOTALL)

for file in blog_dir.rglob("page.tsx"):
    content = file.read_text('utf-8')
    if "next/dynamic" in content:
        new_content = dynamic_pattern.sub("import MDXArticle from '@/app/components/MDXArticle'\n", content)
        if new_content != content:
            file.write_text(new_content, 'utf-8')
            count += 1
            print(f"Fixed {file}")

print(f"Total fixed: {count}")
