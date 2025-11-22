# Installation Guide

This guide provides detailed installation instructions for the Social Network Analysis application across different operating systems.

## Table of Contents

- [System Requirements](#system-requirements)
- [Windows Installation](#windows-installation)
- [macOS Installation](#macos-installation)
- [Linux Installation](#linux-installation)
- [Docker Installation](#docker-installation)
- [Troubleshooting](#troubleshooting)

## System Requirements

### Minimum Requirements
- **CPU:** Dual-core processor (2 GHz or higher)
- **RAM:** 4 GB
- **Storage:** 500 MB free space
- **OS:** Windows 10+, macOS 10.15+, or Linux (Ubuntu 20.04+)

### Recommended Requirements
- **CPU:** Quad-core processor (3 GHz or higher)
- **RAM:** 8 GB or more
- **Storage:** 1 GB free space
- **OS:** Latest stable version

### Software Prerequisites
- **Python:** 3.12 or higher
- **Node.js:** 18.x or higher
- **npm:** 9.x or higher
- **Git:** Latest version

---

## Windows Installation

### Step 1: Install Python

1. Download Python from [python.org](https://www.python.org/downloads/)
2. Run the installer
3. **Important:** Check "Add Python to PATH"
4. Click "Install Now"
5. Verify installation:
```cmd
python --version
```

### Step 2: Install Node.js

1. Download Node.js from [nodejs.org](https://nodejs.org/)
2. Run the installer (choose LTS version)
3. Follow the installation wizard
4. Verify installation:
```cmd
node --version
npm --version
```

### Step 3: Clone the Repository

```cmd
git clone https://github.com/yourusername/social-network-analysis.git
cd social-network-analysis
```

### Step 4: Backend Setup

```cmd
cd backend
python -m pip install --upgrade pip
pip install -r requirements.txt
```

### Step 5: Frontend Setup

```cmd
cd ..\frontend
npm install
```

### Step 6: Run the Application

**Terminal 1 (Backend):**
```cmd
cd backend
python -m uvicorn main:app --reload
```

**Terminal 2 (Frontend):**
```cmd
cd frontend
npm run dev
```

**Access:** http://localhost:5173

---

## macOS Installation

### Step 1: Install Homebrew (if not installed)

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

### Step 2: Install Python

```bash
brew install python@3.12
python3 --version
```

### Step 3: Install Node.js

```bash
brew install node@18
node --version
npm --version
```

### Step 4: Clone the Repository

```bash
git clone https://github.com/yourusername/social-network-analysis.git
cd social-network-analysis
```

### Step 5: Backend Setup

```bash
cd backend
python3 -m pip install --upgrade pip
pip3 install -r requirements.txt
```

### Step 6: Frontend Setup

```bash
cd ../frontend
npm install
```

### Step 7: Run the Application

**Terminal 1 (Backend):**
```bash
cd backend
python3 -m uvicorn main:app --reload
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

**Access:** http://localhost:5173

---

## Linux Installation

### Ubuntu/Debian

#### Step 1: Update System

```bash
sudo apt update
sudo apt upgrade -y
```

#### Step 2: Install Python

```bash
sudo apt install python3.12 python3-pip python3-venv -y
python3 --version
```

#### Step 3: Install Node.js

```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install nodejs -y
node --version
npm --version
```

#### Step 4: Clone the Repository

```bash
git clone https://github.com/yourusername/social-network-analysis.git
cd social-network-analysis
```

#### Step 5: Backend Setup (with Virtual Environment)

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
```

#### Step 6: Frontend Setup

```bash
cd ../frontend
npm install
```

#### Step 7: Run the Application

**Terminal 1 (Backend):**
```bash
cd backend
source venv/bin/activate
uvicorn main:app --reload
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

**Access:** http://localhost:5173

### Fedora/RHEL/CentOS

```bash
# Install Python
sudo dnf install python3.12 python3-pip -y

# Install Node.js
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo dnf install nodejs -y

# Follow steps 4-7 from Ubuntu instructions
```

---

## Docker Installation

### Prerequisites
- Docker Desktop (Windows/macOS) or Docker Engine (Linux)
- Docker Compose

### Step 1: Create Docker Configuration

**Create `docker-compose.yml` in project root:**

```yaml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    volumes:
      - ./backend:/app
    environment:
      - PYTHONUNBUFFERED=1
    command: uvicorn main:app --host 0.0.0.0 --port 8000 --reload

  frontend:
    build: ./frontend
    ports:
      - "5173:5173"
    volumes:
      - ./frontend:/app
      - /app/node_modules
    environment:
      - VITE_API_URL=http://localhost:8000
    command: npm run dev -- --host
```

**Create `backend/Dockerfile`:**

```dockerfile
FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

**Create `frontend/Dockerfile`:**

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host"]
```

### Step 2: Run with Docker Compose

```bash
docker-compose up --build
```

**Access:** http://localhost:5173

### Step 3: Stop the Application

```bash
docker-compose down
```

---

## Troubleshooting

### Common Issues

#### Issue: "Python not found"
**Solution:**
- Windows: Reinstall Python and check "Add to PATH"
- macOS/Linux: Use `python3` instead of `python`

#### Issue: "pip: command not found"
**Solution:**
```bash
# Windows
python -m ensurepip --upgrade

# macOS/Linux
sudo apt install python3-pip
```

#### Issue: "npm ERR! EACCES: permission denied"
**Solution:**
```bash
# Linux/macOS
sudo chown -R $USER:$GROUP ~/.npm
sudo chown -R $USER:$GROUP ~/.config
```

#### Issue: Port 8000 or 5173 already in use
**Solution:**
```bash
# Find and kill process using the port
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:8000 | xargs kill -9
```

#### Issue: "Module not found" errors
**Solution:**
```bash
# Backend
cd backend
pip install -r requirements.txt --force-reinstall

# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install
```

#### Issue: CORS errors in browser
**Solution:**
- Ensure backend is running on port 8000
- Check `vite.config.js` proxy configuration
- Clear browser cache

### Getting Help

If you encounter issues not covered here:

1. Check the [FAQ](FAQ.md)
2. Search [GitHub Issues](https://github.com/yourusername/social-network-analysis/issues)
3. Create a new issue with:
   - Operating system and version
   - Python and Node.js versions
   - Error messages
   - Steps to reproduce

---

## Next Steps

After successful installation:

1. Read the [User Guide](USER_GUIDE.md)
2. Explore the [API Documentation](API.md)
3. Try the example datasets
4. Review [Development Guide](CONTRIBUTING.md) if you want to contribute

---

**Installation complete! 🎉**
