# CHOPS Operations Frontend

Modern React frontend for CHOPS Operations Management System.

## 🚀 Tech Stack

- **React 18** - UI Library
- **Vite** - Build Tool
- **TanStack Query (React Query)** - Server State Management
- **Axios** - HTTP Client
- **React Router** - Routing
- **Zustand** - Client State Management (minimal)

## 📁 Project Structure

```
operation_frontend/
├── public/                    # Static assets
├── src/
│   ├── api/                   # API layer
│   │   ├── client.js         # Axios instance
│   │   ├── endpoints.js      # API endpoints
│   │   └── services/         # API services
│   ├── assets/               # Images, fonts, styles
│   ├── components/           # Reusable components
│   │   ├── common/          # Generic components
│   │   ├── layout/          # Layout components
│   │   ├── forms/           # Form components
│   │   └── charts/          # Chart components
│   ├── features/            # Feature modules
│   │   ├── auth/           # Authentication
│   │   ├── dashboard/      # Dashboard
│   │   ├── tours/          # Tours management
│   │   ├── scheduler/      # AI Scheduler
│   │   ├── payments/       # Payments
│   │   ├── vouchers/       # Vouchers
│   │   ├── suppliers/      # Suppliers
│   │   ├── inbox/          # Inbox
│   │   ├── errors/         # Error tracking
│   │   ├── reports/        # Reports
│   │   └── staff/          # Staff management
│   ├── hooks/              # Custom hooks
│   ├── store/              # State management
│   ├── routes/             # Routing config
│   ├── utils/              # Utility functions
│   ├── config/             # Configuration
│   ├── App.jsx             # Root component
│   └── main.jsx            # Entry point
├── .env                     # Environment variables
├── vite.config.js          # Vite configuration
├── jsconfig.json           # Path aliases
└── package.json            # Dependencies
```

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and update values:

```env
VITE_API_BASE_URL=http://localhost:5000
VITE_APP_NAME=CHOPS Operations
VITE_ENABLE_DEVTOOLS=true
```

### 3. Start Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### 4. Build for Production

```bash
npm run build
```

### 5. Preview Production Build

```bash
npm run preview
```

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔌 API Integration

### API Client

The API client is configured in `src/api/client.js` with:
- Automatic credential handling
- Request/response interceptors
- Error handling
- Base URL configuration

### API Services

All API calls are organized in `src/api/services/`:

```javascript
import { authService } from '@api/services';

// Login
const result = await authService.login(username, password, rememberMe);
```

### Available Services

- `authService` - Authentication
- `toursService` - Tours management
- `schedulerService` - AI Scheduler
- More services to be added...

## 🎣 React Query Hooks

Example usage:

```javascript
import { useQuery, useMutation } from '@tanstack/react-query';
import { schedulerService } from '@api/services';

// Fetch data
const { data, isLoading, error } = useQuery({
  queryKey: ['scheduler', 'status'],
  queryFn: schedulerService.getStatus,
  refetchInterval: 30000, // Auto-refresh every 30s
});

// Mutate data
const mutation = useMutation({
  mutationFn: schedulerService.runNow,
  onSuccess: () => {
    // Handle success
  },
});
```

## 🗂️ Path Aliases

Use path aliases for cleaner imports:

```javascript
import { Button } from '@components/common';
import { useTours } from '@features/tours/hooks';
import { toursService } from '@api/services';
import { formatDate } from '@utils/formatters';
```

## 🎨 Styling

Currently using inline styles. You can add:
- CSS Modules
- Styled Components
- Tailwind CSS
- Material-UI
- Ant Design

## 🔐 Authentication

Login flow:
1. User enters credentials
2. API call to `/Account/ProcessBackendLogin`
3. Backend returns success + redirect URL
4. Frontend redirects to appropriate dashboard

## 📱 Features

### Implemented
- ✅ Project structure
- ✅ API client with interceptors
- ✅ React Query setup
- ✅ Routing
- ✅ Login page
- ✅ Dashboard page
- ✅ Scheduler dashboard with real-time updates

### To Be Implemented
- ⏳ Tours management
- ⏳ Payments module
- ⏳ Vouchers module
- ⏳ Suppliers module
- ⏳ Inbox system
- ⏳ Error tracking
- ⏳ Reports
- ⏳ Staff management

## 🚧 Development Guidelines

### Adding a New Feature

1. Create feature folder structure:
```
src/features/my-feature/
├── components/
├── hooks/
├── pages/
└── index.js
```

2. Create API service:
```javascript
// src/api/services/my-feature.service.js
export const myFeatureService = {
  getData: () => apiClient.get('/MyFeature/GetData'),
  saveData: (data) => apiClient.post('/MyFeature/Save', data),
};
```

3. Create React Query hook:
```javascript
// src/features/my-feature/hooks/useMyFeature.js
export const useMyFeatureData = () => {
  return useQuery({
    queryKey: ['my-feature', 'data'],
    queryFn: myFeatureService.getData,
  });
};
```

4. Create page component:
```javascript
// src/features/my-feature/pages/MyFeaturePage.jsx
import { useMyFeatureData } from '../hooks/useMyFeature';

function MyFeaturePage() {
  const { data, isLoading } = useMyFeatureData();
  // ... component code
}
```

5. Add route in `App.jsx`

## 🐛 Debugging

### React Query DevTools

Enabled in development mode. Access at bottom-right corner of the screen.

### API Debugging

Check browser Network tab or use the interceptors in `src/api/client.js`

## 📝 Notes

- Backend API runs on `http://localhost:5000`
- Frontend dev server runs on `http://localhost:3000`
- API calls are proxied through Vite dev server
- Session is managed via cookies (withCredentials: true)

## 🤝 Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request

## 📄 License

Private - Culture Holidays India Pvt. Ltd.

## 👥 Team

- Frontend Developer: [Your Name]
- Backend: ASP.NET MVC
- Database: SQL Server

## 🆘 Support

For issues or questions, contact the development team.
