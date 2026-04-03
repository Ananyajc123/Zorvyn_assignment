import subprocess
import sys

try:
    # Run the batch file
    result = subprocess.run([r'C:\Zorvyn\setup-project.bat'], shell=True, capture_output=True, text=True)
    print(result.stdout)
    if result.stderr:
        print("STDERR:", result.stderr)
    print("Exit code:", result.returncode)
    
    # Verify the directories were created
    import os
    root = r'C:\Zorvyn\finance-dashboard'
    if os.path.exists(root):
        print(f"\n✓ Root directory exists: {root}")
        print("\nDirectories created:")
        for root_dir, dirs, files in os.walk(root):
            level = root_dir.replace(root, '').count(os.sep)
            indent = ' ' * 2 * level
            print(f'{indent}📁 {os.path.basename(root_dir)}/')
            
except Exception as e:
    print(f"Error: {e}")
    sys.exit(1)
