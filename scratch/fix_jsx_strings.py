import glob
import re

mdx_files = glob.glob("C:/Users/danin/ashaf-plumbing/app/blog/**/*.mdx", recursive=True)

for file in mdx_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()

    # We want to fix strings wrapped like:
    # src: "/images/... 
    # ..."
    # This means literal newlines inside " " strings.
    # A simple way: find all substrings between `"` and `"`. If they contain `\n`, remove `\n`.
    
    # Actually, a better approach for JS object literal syntax errors:
    # Just look for `\n` surrounded by anything inside quotes.
    # Since doing regex for this is tricky, let's step through double quotes.
    
    parts = content.split('"')
    # Every odd index is inside a double quote (assuming balanced quotes).
    for i in range(1, len(parts), 2):
        # If there's a newline AND it's inside quotes, it's invalid JS string.
        if '\n' in parts[i]:
            parts[i] = parts[i].replace('\n', '')
            
    content_fixed = '"'.join(parts)
    
    if content != content_fixed:
        with open(file, 'w', encoding='utf-8') as f:
            f.write(content_fixed)
        print(f"Fixed newlines inside quotes in {file}")

