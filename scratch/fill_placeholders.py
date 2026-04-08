import os
import re
import shutil
import random
from pathlib import Path

# Paths
base_dir = Path(r"C:\Users\danin\ashaf-plumbing")
app_dir = base_dir / "app"
public_images_dir = base_dir / "public" / "images"
real_work_dir = public_images_dir / "real-work"

best_images = {
    "sealing": [],
    "plumbing": [],
    "heater": [],
    "blockage": [],
    "renovation": [],
    "leak": []
}

# Auto scan with rglob to handle nested folders
for cat, folder in [("leak", "איתור נזילות מכשירים"), ("sealing", "איטום"), 
                   ("plumbing", "אינסטלציה"), ("heater", "תיקון התקנת דודים"), 
                   ("blockage", "סתימות"), ("renovation", "שיפוץ חדר מקלחת"), ("renovation", "צבע ושיפוצים")]:
    folder_path = real_work_dir / folder
    if folder_path.exists():
        for file in folder_path.rglob("*.*"):
            if file.suffix.lower() in [".jpg", ".jpeg", ".png", ".webp", ".heic"]:
                # save absolute path
                best_images[cat].append(file)

public_images_dir.mkdir(parents=True, exist_ok=True)

image_pattern = re.compile(r'(?:src|url|image|before|after|content):\s*["\'](/images/[^"\']+\.(?:jpg|jpeg|png|webp))["\']')
all_placeholders = set()

# Scan Next.js files
for file in app_dir.rglob("*.tsx"):
    try:
        content = file.read_text('utf-8')
        all_placeholders.update(image_pattern.findall(content))
    except Exception as e:
        pass

# Also grab from TS/JS files
for file in app_dir.rglob("*.ts"):
    try:
        content = file.read_text('utf-8')
        all_placeholders.update(image_pattern.findall(content))
    except Exception as e:
        pass

print(f"Found {len(all_placeholders)} unique image paths in code.")

def categorize_path(path):
    p = path.lower()
    if any(k in p for k in ['solar', 'heater', 'thermostat', 'flange']):
        return "heater"
    if any(k in p for k in ['leak', 'camera', 'optic', 'thermal', 'hidden']):
        return "leak"
    if any(k in p for k in ['blockage', 'drain', 'root', 'sewege', 'sewage']):
        return "blockage"
    if any(k in p for k in ['seal', 'roof', 'bathroom-leak']):
        return "sealing"
    if any(k in p for k in ['renovation', 'shower', 'paint', 'tiles']):
        return "renovation"
    return "plumbing"

copied_count = 0
for placeholder in all_placeholders:
    if placeholder.startswith("/images/real-work/"):
        continue
        
    cat = categorize_path(placeholder)
    pool = best_images.get(cat, best_images["plumbing"])
    if not pool:
        pool = best_images["plumbing"]
        
    if not pool:
        continue # if completely empty, skip

    src_file = random.choice(pool[:5]) if len(pool) >= 5 else random.choice(pool)
    
    target_rel = placeholder.replace("/images/", "", 1)
    target_file = public_images_dir / target_rel
    
    if src_file.exists():
        target_file.parent.mkdir(parents=True, exist_ok=True)
        try:
            shutil.copy2(src_file, target_file)
            copied_count += 1
        except:
            pass

print(f"Successfully populated {copied_count} placeholder files with real images.")
