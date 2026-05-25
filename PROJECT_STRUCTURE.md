# 📁 Project Structure Documentation

## Overview

This document explains the folder structure and organization of the CHOPS Operations Frontend project.

## Root Level

```
operation_frontend/
├── public/              # Static assets served directly
├── src/                 # Source code
├── .env                 # Environment variables
├── .env.example         # Example environment file
├── .gitignore          # Git ignore rules
├── .eslintrc.cjs       # ESLint configuration
├── index.html          # HTML entry point
├── jsconfig.json       # JavaScript configuration (path aliases)
├── package.json        # Dependencies and scripts
├── vite.config.js      # Vite build configuration
├── README.md           # Main documentation
├── QUICKSTART.md       # Quick start guide
└── PROJECT_STRUCTURE.md # This file
```

## Source Code Structure (`src/`)

### 1. API Layer (`src/api/`)

Handles all backend communication.

```
api/
├── client.js           # Axios instance with interceptors
├── endpoints.js        # API endpoint constants
└── services/           # API service functions
    ├── auth.service.js
    ├── tours.service.js
    ├── scheduler.service.js
    └── index.js        # Export all services
```

**Purpose:**
- Centralized API configuration
- Consistent error handling
- Easy to mock for testing
- Type-safe endpoint definitions

**Example:**
```javascript
import { toursService } from '@api/services';
const tours = await toursService.getWorkingTours(params);
```

### 2. Assets (`src/assets/`)

Static resources used in the application.

```
assets/
├── images/             # Images, logos, icons
├── icons/              # SVG icons
├── fonts/              # Custom fonts
└── styles/             # Global CSS files
    ├── global.css
    └── variables.css
```

### 3. Components (`src/components/`)

Reusable UI components.

```
components/
├── common/             # Generic reusable components
│   ├── Button/
│   ├── Input/
│   ├── Modal/
│   ├── Table/
│   ├── Card/
│   ├── Spinner/
│   └── ...
├── layout/             # Layout components
│   ├── Header/
│   ├── Sidebar/
│   ├── Footer/
│   └── MainLayout/
├── forms/              # Form-specific components
│   ├── FormInput.jsx
│   ├── FormSelect.jsx
│   └── ...
└── charts/             # Chart components
    ├── BarChart.jsx
    ├── PieChart.jsx
    └── ...
```

**Guidelines:**
- Each component in its own folder
- Include component file, styles, and tests
- Export from index.js
- Keep components small and focused

### 4. Features (`src/features/`)

Feature-based modules (domain-driven design).

```
features/
├── auth/               # Authentication feature
│   ├── components/     # Feature-specific components
│   ├── hooks/          # Feature-specific hooks
│   ├── pages/          # Feature pages
│   └── index.js        # Feature exports
├── dashboard/
├── tours/
├── scheduler/
├── payments/
├── vouchers/
├── suppliers/
├── inbox/
├── errors/
├── reports/
└── staff/
```

**Each feature follows the same structure:**

```
feature-name/
├── components/         # Components used only in this feature
│   ├── FeatureList.jsx
│   ├── FeatureForm.jsx
│   └── FeatureCard.jsx
├── hooks/              # React Query hooks for this feature
│   └── useFeature.js
├── pages/              # Page components
│   ├── FeatureListPage.jsx
│   └── FeatureDetailsPage.jsx
└── index.js            # Export public API
```

**Example Feature: Tours**

```
tours/
├── components/
│   ├── TourList/
│   │   ├── TourList.jsx
│   │   ├── TourListFilters.jsx
│   │   └── TourListTable.jsx
│   ├── TourDetails/
│   │   ├── TourDetailsHeader.jsx
│   │   ├── GuestList.jsx
│   │   ├── HotelDetails.jsx
│   │   └── FlightDetails.jsx
│   └── TourForms/
│       ├── AddHotelForm.jsx
│       └── AddFlightForm.jsx
├── hooks/
│   ├── useTours.js
│   ├── useTourDetails.js
│   └── useHotels.js
├── pages/
│   ├── WorkingToursPage.jsx
│   ├── TourDetailsPage.jsx
│   └── CheckListPage.jsx
└── index.js
```

### 5. Hooks (`src/hooks/`)

Global custom React hooks.

```
hooks/
├── useAuth.js          # Authentication hook
├── useDebounce.js      # Debounce hook
├── useLocalStorage.js  # LocalStorage hook
├── usePermissions.js   # Permissions hook
└── index.js            # Export all hooks
```

**When to use:**
- Reusable logic across features
- Not feature-specific
- Can be used anywhere in the app

### 6. Store (`src/store/`)

Client-side state management (Zustand).

```
store/
├── slices/
│   ├── uiSlice.js      # UI state (sidebar, modals)
│   └── authSlice.js    # Auth state (if needed)
├── index.js            # Store configuration
└── provider.jsx        # Store provider
```

**Note:** Most state is managed by React Query. Use store only for:
- UI state (sidebar open/closed)
- User preferences
- Client-only state

### 7. Routes (`src/routes/`)

Routing configuration.

```
routes/
├── index.jsx           # Main routes configuration
├── ProtectedRoute.jsx  # Auth guard component
├── PublicRoute.jsx     # Public route wrapper
└── routes.config.js    # Route constants
```

### 8. Utils (`src/utils/`)

Utility functions and helpers.

```
utils/
├── constants.js        # App constants
├── helpers.js          # Helper functions
├── validators.js       # Form validators
├── formatters.js       # Date, currency formatters
├── storage.js          # LocalStorage helpers
└── index.js            # Export all utils
```

### 9. Config (`src/config/`)

Configuration files.

```
config/
├── api.config.js       # API configuration
├── app.config.js       # App configuration
├── theme.config.js     # Theme configuration
└── index.js            # Export all configs
```

## File Naming Conventions

### Components
- PascalCase: `TourList.jsx`, `UserProfile.jsx`
- Folder per component: `TourList/TourList.jsx`

### Hooks
- camelCase with 'use' prefix: `useTours.js`, `useAuth.js`

### Services
- camelCase with '.service' suffix: `tours.service.js`

### Utils
- camelCase: `helpers.js`, `formatters.js`

### Constants
- UPPER_SNAKE_CASE: `API_ENDPOINTS`, `USER_ROLES`

## Import Aliases

Use path aliases for cleaner imports:

```javascript
// ❌ Bad
import { Button } from '../../../components/common/Button';

// ✅ Good
import { Button } from '@components/common';
```

**Available aliases:**
- `@/` → `src/`
- `@components/` → `src/components/`
- `@features/` → `src/features/`
- `@api/` → `src/api/`
- `@hooks/` → `src/hooks/`
- `@utils/` → `src/utils/`
- `@config/` → `src/config/`
- `@store/` → `src/store/`
- `@assets/` → `src/assets/`

## Best Practices

### 1. Feature Organization
- Keep related code together
- Each feature is self-contained
- Easy to find and modify

### 2. Component Structure
```
ComponentName/
├── ComponentName.jsx       # Component logic
├── ComponentName.module.css # Component styles
├── ComponentName.test.jsx  # Component tests
└── index.js                # Export
```

### 3. API Services
- One service per domain
- Group related endpoints
- Return promises
- Handle errors consistently

### 4. React Query Hooks
- One hook per query/mutation
- Use descriptive query keys
- Handle loading and error states
- Invalidate related queries on mutations

### 5. State Management
- Server state → React Query
- UI state → Zustand
- Form state → React Hook Form
- URL state → React Router

## Adding New Features

### Step 1: Create Feature Folder
```bash
mkdir -p src/features/my-feature/{components,hooks,pages}
```

### Step 2: Create API Service
```javascript
// src/api/services/my-feature.service.js
export const myFeatureService = {
  getList: () => apiClient.get('/MyFeature/GetList'),
  getById: (id) => apiClient.get(`/MyFeature/Get/${id}`),
  create: (data) => apiClient.post('/MyFeature/Create', data),
  update: (id, data) => apiClient.put(`/MyFeature/Update/${id}`, data),
  delete: (id) => apiClient.delete(`/MyFeature/Delete/${id}`),
};
```

### Step 3: Create React Query Hooks
```javascript
// src/features/my-feature/hooks/useMyFeature.js
export const useMyFeatureList = () => {
  return useQuery({
    queryKey: ['my-feature', 'list'],
    queryFn: myFeatureService.getList,
  });
};

export const useCreateMyFeature = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: myFeatureService.create,
    onSuccess: () => {
      queryClient.invalidateQueries(['my-feature']);
    },
  });
};
```

### Step 4: Create Page Component
```javascript
// src/features/my-feature/pages/MyFeaturePage.jsx
import { useMyFeatureList } from '../hooks/useMyFeature';

function MyFeaturePage() {
  const { data, isLoading } = useMyFeatureList();
  
  if (isLoading) return <div>Loading...</div>;
  
  return (
    <div>
      <h1>My Feature</h1>
      {/* Render data */}
    </div>
  );
}

export default MyFeaturePage;
```

### Step 5: Add Route
```javascript
// src/App.jsx
import MyFeaturePage from '@features/my-feature/pages/MyFeaturePage';

<Route path="/my-feature" element={<MyFeaturePage />} />
```

## Summary

This structure provides:
- ✅ Clear separation of concerns
- ✅ Easy to navigate and find code
- ✅ Scalable for large applications
- ✅ Consistent patterns across features
- ✅ Easy to test and maintain
- ✅ Team-friendly for parallel development

## Questions?

Refer to README.md or contact the development team.
