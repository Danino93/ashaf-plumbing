import os
import glob
from PIL import Image, ImageDraw, ImageFont
import math

source_dir = r"C:\Users\danin\Downloads\עבודה\Extracted"
out_dir = r"C:\Users\danin\ashaf-plumbing\scratch"

def resize_with_pad(im, target_size=(300, 300)):
    im.thumbnail(target_size, Image.Resampling.LANCZOS)
    res = Image.new('RGB', target_size, (255, 255, 255))
    offset = ((target_size[0] - im.size[0]) // 2, (target_size[1] - im.size[1]) // 2)
    res.paste(im, offset)
    return res

for cat in os.listdir(source_dir):
    cat_dir = os.path.join(source_dir, cat)
    if not os.path.isdir(cat_dir): continue
    files = []
    for root, d, f in os.walk(cat_dir):
        for name in f:
            if name.lower().endswith(('.jpg', '.jpeg', '.png', '.webp', '.heic')):
                files.append(os.path.join(root, name))
    
    if not files:
        continue
    
    files = files[:30] # Limit to 30 to not overwhelm grid size
    
    num_files = len(files)
    cols = min(num_files, 5)
    rows = math.ceil(num_files / cols)
    
    w, h = 300, 350
    grid = Image.new('RGB', (cols * w, rows * h), (255, 255, 255))
    draw = ImageDraw.Draw(grid)
    
    for i, file_path in enumerate(files):
        try:
            im = Image.open(file_path).convert('RGB')
            im_resized = resize_with_pad(im, (300, 300))
            col = i % cols
            row = i // cols
            grid.paste(im_resized, (col * w, row * h))
            
            text = os.path.basename(file_path)[:40]
            draw.text((col * w + 10, row * h + 310), text, fill="black")
        except Exception as e:
            print(f"Failed {file_path}: {e}")
            
    out_file = os.path.join(out_dir, f"grid_{cat}.jpg")
    try:
        grid.save(out_file)
        print(f"Saved {out_file}")
    except Exception as e:
        print(f"Error saving {out_file}: {e}")
