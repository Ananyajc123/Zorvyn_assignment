import subprocess
import sys

try:
    # Try to run the batch file
    result = subprocess.run(
        ['cmd.exe', '/c', r'C:\Zorvyn\create_dirs_finance.bat'],
        capture_output=True,
        text=True,
        timeout=30
    )
    print(result.stdout)
    if result.stderr:
        print("STDERR:", result.stderr)
    print("Return code:", result.returncode)
except Exception as e:
    print(f"Error: {e}")
    sys.exit(1)
