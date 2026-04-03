import os
import subprocess
import sys

# Create directory structure
base = r"C:\Zorvyn\finance-dashboard"
dirs = [
    "",
    "public",
    "src",
    "src/components",
    "src/components/Dashboard",
    "src/components/Transactions",
    "src/components/Insights",
    "src/components/Layout",
    "src/components/Common",
    "src/context",
    "src/data",
    "src/utils"
]

print("Creating directory structure...")
for d in dirs:
    path = os.path.join(base, d) if d else base
    os.makedirs(path, exist_ok=True)
    print(f"Created: {path}")
    
print("\nDirectory structure created successfully!")
print(f"\nProject location: {base}")
sys.exit(0)
