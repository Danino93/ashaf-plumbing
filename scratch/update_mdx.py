import os
import re
import glob

MDX_DIR = "C:/Users/danin/ashaf-plumbing/app/blog"

CAT_TO_GRID = {
    "leak-detection": "/images/grids/grid_איתור נזילות מכשירים.jpg",
    "plumbing": "/images/grids/grid_אינסטלציה.jpg",
    "housekeeping": "/images/grids/grid_סתימות.jpg",
    "tips": "/images/grids/grid_תיקון התקנת דודים.jpg",
    "renovations": "/images/grids/grid_שיפוץ חדר מקלחת.jpg"
}

CAT_TO_REAL_WORK = {
    "leak-detection": "איתור נזילות מכשירים/איתור נזילות מכשירים",
    "plumbing": "אינסטלציה/אינסטלציה",
    "housekeeping": "סתימות/סתימות",
    "tips": "תיקון התקנת דודים/תיקון התקנת דודים",
    "renovations": "שיפוץ חדר מקלחת/שיפוץ חדר מקלחת"
}

REAL_WORK_DIR = "C:/Users/danin/ashaf-plumbing/public/images/real-work"

def get_real_images(cat):
    try:
        path = os.path.join(REAL_WORK_DIR, CAT_TO_REAL_WORK[cat])
        files = os.listdir(path)
        valid_files = [f for f in files if f.endswith(('.jpg', '.jpeg', '.png', '.heic'))]
        return [f"/images/real-work/{CAT_TO_REAL_WORK[cat]}/{f}" for f in valid_files[:4]]
    except Exception as e:
        print(f"Error fetching images for {cat}: {e}")
        return []

def update_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Get category
    cat_match = re.search(r'category:\s*"([^"]+)"', content)
    if not cat_match:
        return
    cat = cat_match.group(1)
    
    grid_img = CAT_TO_GRID.get(cat, "/images/grids/grid_אינסטלציה.jpg")
    
    # Replace frontmatter image
    content = re.sub(r'image:\s*"[^"]+"', f'image: "{grid_img}"', content)
    
    # Fetch real images
    real_images = get_real_images(cat)
    if len(real_images) >= 4:
        # We will try to find the <Gallery> array and replace the srcs
        # Find all src: "..." inside Gallery
        # A simple replacement for the first 4 gallery srcs
        
        gallery_match = re.search(r'<Gallery[\s\S]*?/>', content)
        if gallery_match:
            g_content = gallery_match.group(0)
            srcs = re.findall(r'src:\s*"[^"]+"', g_content)
            
            for i, old_src in enumerate(srcs[:4]):
                g_content = g_content.replace(old_src, f'src: "{real_images[i]}"')
            
            content = content.replace(gallery_match.group(0), g_content)
            
    # Quick markdown replacements for readability
    content = re.sub(r'^(\d+)\.\s+([^\n]+)', r'- **\2**', content, flags=re.MULTILINE)

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Updated: {filepath}")

mdx_files = glob.glob(f"{MDX_DIR}/**/*.mdx", recursive=True)
for file in mdx_files:
    update_file(file)
print("Finished bulk update!")
