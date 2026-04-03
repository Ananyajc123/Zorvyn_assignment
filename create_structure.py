import os

# Root path
root_path = r"C:\Zorvyn\finance-dashboard"

# Create root directory
os.makedirs(root_path, exist_ok=True)

# List of all subdirectories to create
directories = [
    "src",
    r"src\components",
    r"src\components\Dashboard",
    r"src\components\Charts",
    r"src\components\Portfolio",
    r"src\components\Watchlist",
    r"src\components\Common",
    r"src\context",
    r"src\data",
    r"src\utils",
    r"src\hooks",
    r"src\styles",
    "public"
]

# Create all directories
for directory in directories:
    dir_path = os.path.join(root_path, directory)
    os.makedirs(dir_path, exist_ok=True)
    print(f"✓ Created: {dir_path}")

print("\n✓ All directories created successfully!")
print(f"\nProject root: {root_path}")

# Verify structure
print("\nDirectory structure:")
for root, dirs, files in os.walk(root_path):
    level = root.replace(root_path, '').count(os.sep)
    indent = ' ' * 2 * level
    print(f'{indent}📁 {os.path.basename(root)}/')
    subindent = ' ' * 2 * (level + 1)
    for directory in dirs:
        print(f'{subindent}📁 {directory}/')
