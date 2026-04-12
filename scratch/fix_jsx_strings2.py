import glob
import re
import os

mdx_files = glob.glob("C:/Users/danin/ashaf-plumbing/app/blog/**/*.mdx", recursive=True)

for file in mdx_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
        
    old_content = content
    
    # Let's fix line breaks right after common folder names
    content = re.sub(r'(איתור נזילות)\s*\n\s*(מכשירים)', r'\1 \2', content)
    content = re.sub(r'(שיפוץ חדר)\s*\n\s*(מקלחת)', r'\1 \2', content)
    content = re.sub(r'(תיקון התקנת)\s*\n\s*(דודים)', r'\1 \2', content)
    
    # General cleanup for src and alt props that might be broken by newlines
    # Find all src: "..." blocks and remove newlines
    # src: "any characters including newlines"
    def fix_quotes(match):
        return match.group(0).replace('\n', '').replace('\r', '')
        
    content = re.sub(r'src:\s*"[^"]+"', fix_quotes, content)
    content = re.sub(r'alt:\s*"[^"]+"', fix_quotes, content)
    content = re.sub(r'name:\s*"[^"]+"', fix_quotes, content)
    content = re.sub(r'description:\s*"[^"]+"', fix_quotes, content)
    content = re.sub(r'price:\s*"[^"]+"', fix_quotes, content)

    if old_content != content:
        with open(file, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Fixed {os.path.basename(file)}")

print("Done fixing JSX strings!")
