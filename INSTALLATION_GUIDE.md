# 🚀 Installation Guide

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** (optional) - [Download](https://git-scm.com/)
- **Code Editor** - VS Code recommended

## Step-by-Step Installation

### Step 1: Verify Node.js Installation

Open terminal/command prompt and run:

```bash
node --version
```

You should see something like: `v18.17.0` or higher

```bash
npm --version
```

You should see something like: `9.6.7` or higher

### Step 2: Navigate to Project Directory

```bash
cd d:\chops\operation_frontend
```

### Step 3: Install Dependencies

This will install all required packages (~200MB):

```bash
npm install
```

**Expected output:**
```
added 250 packages, and audited 251 packages in 45s

85 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
```

**Installation time:** 1-3 minutes depending on internet speed

### Step 4: Verify Installation

Check if all packages are installed:

```bash
npm list --depth=0
```

You should see:
```
operation-frontend@1.0.0
├── @tanstack/react-query@5.17.19
├── @tanstack/react-query-devtools@5.17.19
├── axios@1.6.5
├── react@18.2.0
├── react-dom@18.2.0
├── react-hook-form@7.49.3
├── react-router-dom@6.21.3
├── zustand@4.5.0
└── ... (dev dependencies)
```

### Step 5: Configure Environment

The `.env` file is already created. Verify it contains:

```env
VITE_API_BASE_URL=http://localhost:5000
VITE_APP_NAME=CHOPS Operations
VITE_APP_VERSION=1.0.0
VITE_ENABLE_DEVTOOLS=true
```

**Important:** Change `http://localhost:5000` to your backend URL if different.

### Step 6: Start Development Server

```bash
npm run dev
```

**Expected output:**
```
  VITE v5.0.11  ready in 523 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

### Step 7: Open in Browser

Open your browser and navigate to:

```
http://localhost:3000
```

You should see the **Login Page**!

### Step 8: Test Login

1. Enter your backend credentials
2. Click "Login"
3. You should be redirected to the Dashboard

**If login fails:**
- Check backend is running
- Check `.env` has correct API URL
- Check browser console for errors

## 🎉 Installation Complete!

Your development environment is ready. You can now start building features!

## Common Issues & Solutions

### Issue 1: Port 3000 Already in Use

**Error:**
```
Port 3000 is in use, trying another one...
```

**Solution:**
Change port in `vite.config.js`:
```javascript
server: {
  port: 3001, // or any available port
}
```

### Issue 2: npm install Fails

**Error:**
```
npm ERR! code ECONNREFUSED
```

**Solution:**
1. Check internet connection
2. Clear npm cache: `npm cache clean --force`
3. Try again: `npm install`

### Issue 3: Module Not Found

**Error:**
```
Cannot find module '@tanstack/react-query'
```

**Solution:**
```bash
rm -rf node_modules
rm package-lock.json
npm install
```

### Issue 4: API Calls Failing

**Error in browser console:**
```
Network Error
```

**Solution:**
1. Verify backend is running
2. Check `.env` file has correct URL
3. Check CORS settings on backend
4. Check browser Network tab for details

### Issue 5: Blank Page

**Solution:**
1. Open browser console (F12)
2. Check for JavaScript errors
3. Clear browser cache
4. Hard refresh (Ctrl+Shift+R)

## Verification Checklist

After installation, verify:

- [ ] Node.js installed (v18+)
- [ ] npm installed
- [ ] Dependencies installed (`node_modules` folder exists)
- [ ] `.env` file configured
- [ ] Dev server starts without errors
- [ ] Login page loads in browser
- [ ] Can login with backend credentials
- [ ] Dashboard loads after login
- [ ] No console errors

## Next Steps

1. **Read Documentation**
   - `README.md` - Complete documentation
   - `QUICKSTART.md` - Quick start guide
   - `PROJECT_STRUCTURE.md` - Structure details
   - `TODO.md` - Development tasks

2. **Start Development**
   - Check `TODO.md` for tasks
   - Start with layout components
   - Build common components
   - Implement features one by one

3. **Learn the Stack**
   - [React Query Docs](https://tanstack.com/query/latest)
   - [React Router Docs](https://reactrouter.com/)
   - [Vite Docs](https://vitejs.dev/)

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint

# Install new package
npm install package-name

# Update dependencies
npm update
```

## IDE Setup (VS Code)

### Recommended Extensions

1. **ES7+ React/Redux/React-Native snippets**
2. **ESLint**
3. **Prettier - Code formatter**
4. **Auto Rename Tag**
5. **Path Intellisense**
6. **GitLens**

### VS Code Settings

Create `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  }
}
```

## Project Structure Overview

```
operation_frontend/
├── src/
│   ├── api/              # API services ✅
│   ├── features/         # Feature modules ✅
│   ├── components/       # Reusable components ⏳
│   ├── hooks/            # Custom hooks ⏳
│   ├── utils/            # Utilities ✅
│   └── config/           # Configuration ✅
├── public/               # Static assets
├── .env                  # Environment variables ✅
├── package.json          # Dependencies ✅
└── vite.config.js        # Build config ✅
```

## Support

If you encounter any issues:

1. Check this guide
2. Check `README.md`
3. Check browser console
4. Check terminal output
5. Contact development team

## Success Indicators

You'll know installation is successful when:

✅ No errors during `npm install`  
✅ Dev server starts successfully  
✅ Login page loads in browser  
✅ Can login with credentials  
✅ Dashboard loads after login  
✅ React Query DevTools visible (bottom-right)  
✅ No console errors  

## Ready to Code!

Your environment is set up and ready for development. Happy coding! 🚀

---

**Installation Date:** [Current Date]  
**Node Version:** [Your Version]  
**npm Version:** [Your Version]  
**Project Version:** 1.0.0
