import os
import json

# Base directory
base_dir = r"C:\Zorvyn\finance-dashboard"

# Create directories
dirs = [
    "",
    "src",
    "src/components",
    "src/components/Dashboard",
    "src/components/Charts",
    "src/components/Portfolio",
    "src/components/Watchlist",
    "src/components/Common",
    "src/context",
    "src/data",
    "src/utils",
    "src/hooks",
    "src/styles",
    "public"
]

for dir_path in dirs:
    full_path = os.path.join(base_dir, dir_path)
    os.makedirs(full_path, exist_ok=True)
    print(f"Created: {full_path}")

print("Directory structure created successfully!")
