import subprocess
import sys
import os

def run_command(command, cwd=None):
    print(f"Running: {command} in {cwd or '.'}")
    try:
        # Use shell=True to handle command parsing
        subprocess.check_call(command, shell=True, cwd=cwd)
    except subprocess.CalledProcessError as e:
        print(f"Error running command: {e}")
        sys.exit(1)

def main():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    backend_dir = os.path.join(base_dir, 'backend')
    frontend_dir = os.path.join(base_dir, 'frontend')

    print("=== Setting up Backend ===")
    # Detect python command
    python_cmd = "python3"
    try:
        subprocess.check_call("python3 --version", shell=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    except:
        python_cmd = "python"

    print(f"Using System Python: {python_cmd}")

    # Create virtual environment
    venv_dir = os.path.join(base_dir, "venv")
    if not os.path.exists(venv_dir):
        print("Creating virtual environment...")
        try:
            subprocess.check_call(f"{python_cmd} -m venv venv", shell=True, cwd=base_dir)
        except subprocess.CalledProcessError:
            # Fallback for some debian systems without python3-venv
            print("Error creating venv. Trying to install python3-venv or ignoring...")
            # If venv fails, we might be stuck, but let's try to continue or fail
            # For now, let's assume it works or user has it.
            # If it fails, we might need to use --break-system-packages with pip later if venv didn't create.
            pass

    # Determine venv python path
    if sys.platform == "win32":
        venv_python = os.path.join(venv_dir, "Scripts", "python.exe")
        venv_pip = os.path.join(venv_dir, "Scripts", "pip.exe")
    else:
        venv_python = os.path.join(venv_dir, "bin", "python")
        venv_pip = os.path.join(venv_dir, "bin", "pip")

    # Check if venv is valid (must have pip)
    if os.path.exists(venv_python) and os.path.exists(venv_pip):
        print(f"Using Virtualenv Python: {venv_python}")
        target_python = venv_python
        target_pip = venv_pip
    else:
        print("Virtualenv creation failed (likely missing python3-venv). Falling back to system python.")
        target_python = python_cmd
        # We need to use the module invocation for pip to be safe
        target_pip = f"{python_cmd} -m pip"
        
    print(f"Using Pip command base: {target_pip}")

    # Helper to try install
    def try_install(args):
        # Try with --break-system-packages first if on Linux
        if sys.platform != "win32":
            cmd = f"{target_pip} {args} --break-system-packages"
            print(f"Attempting: {cmd}")
            try:
                subprocess.check_call(cmd, shell=True, cwd=backend_dir)
                return
            except subprocess.CalledProcessError:
                print("Failed with --break-system-packages. Retrying without it...")
        
        # Fallback or default
        cmd = f"{target_pip} {args}"
        print(f"Attempting: {cmd}")
        run_command(cmd, cwd=backend_dir)

    # Install dependencies
    try_install("install -r requirements.txt")
    try_install("install pytest httpx")
    
    print("\n=== Running Backend Tests ===")
    run_command(f"{target_python} -m pytest", cwd=backend_dir)

    print("\n=== Setting up Frontend ===")
    # Check for npm
    try:
        subprocess.check_call("npm --version", shell=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    except:
        print("Error: npm is not installed. Please install Node.js and npm.")
        sys.exit(1)

    run_command("npm install", cwd=frontend_dir)
    # Downgrade jsdom/vitest to support Node 18
    run_command("npm install -D vitest@^1.0.0 jsdom@^22.1.0 @testing-library/react @testing-library/jest-dom @testing-library/user-event", cwd=frontend_dir)

    print("\n=== Running Frontend Tests ===")
    run_command("npm test -- --run", cwd=frontend_dir)

    print("\n=== ALL TESTS PASSED SUCCESSFULLY ===")

if __name__ == "__main__":
    main()
