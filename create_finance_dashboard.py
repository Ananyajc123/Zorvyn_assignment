import os
import sys

def create_project_structure():
    """Create the complete finance dashboard project structure."""
    
    base_dir = r"C:\Zorvyn\finance-dashboard"
    
    # Create root directory if it doesn't exist
    if not os.path.exists(base_dir):
        os.makedirs(base_dir, exist_ok=True)
        print(f"Created root directory: {base_dir}")
    
    # Define all directories to create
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
    created = []
    for directory in directories:
        dir_path = os.path.join(base_dir, directory)
        os.makedirs(dir_path, exist_ok=True)
        created.append(dir_path)
        print(f"✓ {directory}")
    
    print(f"\n✓✓✓ Project structure created successfully! ✓✓✓")
    print(f"\nRoot: {base_dir}")
    print(f"Total directories created: {len(created)}")
    
    # Verify structure
    print("\n" + "="*60)
    print("DIRECTORY STRUCTURE:")
    print("="*60)
    for root, dirs, files in os.walk(base_dir):
        level = root.replace(base_dir, '').count(os.sep)
        indent = '  ' * level
        folder_name = os.path.basename(root)
        if level == 0:
            print(f"finance-dashboard/")
        else:
            print(f"{indent}├── {folder_name}/")
        
        for i, directory in enumerate(sorted(dirs)):
            is_last = (i == len(dirs) - 1)
            prefix = "└── " if is_last else "├── "
            print(f"{indent}│   {prefix}{directory}/")
    
    return True

if __name__ == "__main__":
    try:
        create_project_structure()
        sys.exit(0)
    except Exception as e:
        print(f"ERROR: {e}")
        sys.exit(1)
