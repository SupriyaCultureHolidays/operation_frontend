# 🚀 Quick Start Guide

## Step 1: Install Node.js

Make sure you have Node.js installed (v18 or higher):
```bash
node --version
```

If not installed, download from: https://nodejs.org/

## Step 2: Install Dependencies

```bash
cd operation_frontend
npm install
```

This will install:
- React 18
- TanStack Query (React Query)
- Axios
- React Router
- Zustand
- And all other dependencies

## Step 3: Configure Backend URL

Edit `.env` file:
```env
VITE_API_BASE_URL=http://localhost:5000
```

Change `http://localhost:5000` to your backend URL if different.

## Step 4: Start Development Server

```bash
npm run dev
```

You should see:
```
  VITE v5.0.11  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

## Step 5: Open Browser

Navigate to: `http://localhost:3000`

You should see the login page!

## Step 6: Test Login

Use your backend credentials to login.

## 🎉 You're Ready!

The project is now running. Start building features!

## Next Steps

### 1. Add a New Page

Create a new page in `src/features/[feature-name]/pages/`

### 2. Add API Service

Create service in `src/api/services/[feature-name].service.js`

### 3. Create React Query Hook

Create hook in `src/features/[feature-name]/hooks/`

### 4. Add Route

Add route in `src/App.jsx`

## Common Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Troubleshooting

### Port 3000 already in use?

Change port in `vite.config.js`:
```javascript
server: {
  port: 3001, // Change to any available port
}
```

### API calls failing?

1. Check backend is running
2. Check `.env` has correct API URL
3. Check browser console for errors
4. Check Network tab in DevTools

### Module not found errors?

```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

## 📚 Learn More

- [React Query Docs](https://tanstack.com/query/latest)
- [React Router Docs](https://reactrouter.com/)
- [Vite Docs](https://vitejs.dev/)

## 🆘 Need Help?

Contact the development team or check README.md for detailed documentation.
