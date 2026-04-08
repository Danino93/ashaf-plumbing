import os
from pathlib import Path

blog_dir = Path(r"C:\Users\danin\ashaf-plumbing\app\blog")
count = 0
for file in blog_dir.rglob("page.tsx"):
    try:
        content = file.read_text('utf-8')
        if '"use client"' in content or "'use client'" in content:
            # Replace exactly the client declaration with empty
            content = content.replace('"use client";\n', '').replace("'use client';\n", '')
            content = content.replace('"use client"\n', '').replace("'use client'\n", '')
            content = content.replace('"use client";', '').replace("'use client';", '')
            file.write_text(content, 'utf-8')
            count += 1
    except Exception as e:
        print(f"Failed on {file}: {e}")

print(f"Removed use client from {count} files.")
