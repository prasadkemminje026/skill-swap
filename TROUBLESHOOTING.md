# Troubleshooting Guide

## Issue: `npm : The term 'npm' is not recognized`

This error indicates that **Node.js** is not installed or not added to your system's PATH. You cannot run this project without it.

### Solution

1.  **Download Node.js**
    - Go to [nodejs.org](https://nodejs.org/) and download the "LTS" (Long Term Support) version.
    - Run the installer. Ensure the option "Add to PATH" is checked during installation.

2.  **Restart**
    - Completely close your VS Code or Terminal window and open it again to refresh the environment variables.

3.  **Verify**
    - Run `node -v` (should show v18.x or higher)
    - Run `npm -v` (should show v9.x or higher)

### Installing Dependencies
Once verified, run the following commands in the respective directories:
```bash
# Backend
cd server
npm install
npm run dev

# Frontend
cd client
npm install
npm run dev
```
