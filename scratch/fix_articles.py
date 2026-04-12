import os
import re
import glob

MDX_DIR = "C:/Users/danin/ashaf-plumbing/app/blog"

CAT_TO_REAL_WORK = {
    "leak-detection": "איתור נזילות מכשירים/איתור נזילות מכשירים",
    "plumbing": "אינסטלציה/אינסטלציה",
    "housekeeping": "סתימות/סתימות",
    "tips": "תיקון התקנת דודים/תיקון התקנת דודים",
    "renovations": "שיפוץ חדר מקלחת/שיפוץ חדר מקלחת"
}

REAL_WORK_DIR = "C:/Users/danin/ashaf-plumbing/public/images/real-work"

# Load all available images per category
cat_images = {}
for cat, folder in CAT_TO_REAL_WORK.items():
    try:
        path = os.path.join(REAL_WORK_DIR, folder)
        files = os.listdir(path)
        valid_files = [f for f in files if f.endswith(('.jpg', '.jpeg', '.png', '.heic'))]
        # Store full web paths
        cat_images[cat] = [f"/images/real-work/{folder}/{f}" for f in valid_files]
    except Exception as e:
        print(f"Error reading images for {cat}: {e}")
        cat_images[cat] = []

import random

# Track used images so we don't repeat them
used_images = set()

def get_unique_image(cat):
    images = cat_images.get(cat, [])
    available = [img for img in images if img not in used_images]
    if not available:
        # If we ran out of unique images, just pick a random one
        if images:
            return random.choice(images)
        return "/images/grids/grid_אינסטלציה.jpg"
    
    selected = random.choice(available)
    used_images.add(selected)
    return selected

def fix_and_update(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Determine category
    cat_match = re.search(r'category:\s*"([^"]+)"', content)
    if not cat_match:
        return
    cat = cat_match.group(1)
    
    # 1. FIX TAGS: 
    # If we find `tags: "['tag1', 'tag2']"`, replace with `tags: ['tag1', 'tag2']`
    content = re.sub(r'tags:\s*"(\[.*?\])"', r'tags: \1', content)
    
    # Also if it's already an array but has double quotes inside the string, yaml can be tricky.
    # Gray-matter parses literal arrays perfectly as long as they aren't enclosed in double quotes. 
    # Let's ensure it's not a string wrapper.
    
    # 2. FIX IMAGE to a UNIQUE one for EACH article!
    # Let's replace whatever image is there with a unique one.
    unique_img = get_unique_image(cat)
    content = re.sub(r'image:\s*"[^"]+"', f'image: "{unique_img}"', content)

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
        
    print(f"Updated {os.path.basename(filepath)} with unique image: {unique_img.split('/')[-1]}")

mdx_files = glob.glob(f"{MDX_DIR}/**/*.mdx", recursive=True)
for file in mdx_files:
    fix_and_update(file)

print("All files fixed and unique thumbnails distributed!")
