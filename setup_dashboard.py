#!/usr/bin/env python3
"""
Finance Dashboard Project Setup Script
Automatically creates the complete project structure and initializes files
"""

import os
import sys
import json

def main():
    base_path = r"C:\Zorvyn\finance-dashboard"
    
    print("="*70)
    print(" FINANCE DASHBOARD - PROJECT STRUCTURE SETUP")
    print("="*70)
    print()
    
    # Step 1: Create all directories
    print("STEP 1: Creating Directory Structure...")
    print("-" * 70)
    
    directories = [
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
    
    try:
        for dir_name in directories:
            dir_path = os.path.join(base_path, dir_name)
            if not os.path.exists(dir_path):
                os.makedirs(dir_path, exist_ok=True)
            
            if dir_name:
                display_name = dir_name.replace('\\', '/')
                print(f"  ✓ {display_name}")
            else:
                print(f"  ✓ Root directory created")
    except Exception as e:
        print(f"  ✗ Error creating directories: {e}")
        return False
    
    print()
    print("✓ All directories created successfully!")
    print()
    
    # Step 2: Display structure
    print("STEP 2: Verifying Directory Structure...")
    print("-" * 70)
    print()
    print_tree(base_path)
    
    print()
    print("="*70)
    print("✓ PROJECT STRUCTURE SETUP COMPLETE!")
    print("="*70)
    print()
    print("Next Steps:")
    print("  1. Navigate to: C:\\Zorvyn\\finance-dashboard")
    print("  2. Run: npm install")
    print("  3. Create configuration files (package.json, vite.config.js, etc.)")
    print("  4. Add source files to src/ directories")
    print()
    
    return True

def print_tree(directory, prefix="", is_last=True):
    """Print directory tree structure"""
    contents = []
    try:
        contents = sorted(os.listdir(directory))
    except PermissionError:
        return
    
    # Filter out certain files
    contents = [item for item in contents if item not in ['.', '..', '__pycache__']]
    
    for i, item in enumerate(contents):
        path = os.path.join(directory, item)
        is_last_item = (i == len(contents) - 1)
        
        current_prefix = "└── " if is_last_item else "├── "
        print(f"{prefix}{current_prefix}{item}/")
        
        if os.path.isdir(path):
            next_prefix = prefix + ("    " if is_last_item else "│   ")
            print_tree(path, next_prefix, is_last_item)

if __name__ == "__main__":
    try:
        success = main()
        sys.exit(0 if success else 1)
    except Exception as e:
        print(f"\n✗ SETUP FAILED: {e}")
        import traceback
        traceback.print_exc()
        sys.exit(1)
