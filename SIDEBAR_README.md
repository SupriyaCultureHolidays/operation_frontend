# Sidebar Menu Implementation

## Overview
This implementation creates a sidebar menu with submenu functionality based on the .NET project's UI design.

## Components Created

### 1. **Sidebar.jsx** (`src/components/layout/Sidebar.jsx`)
- Main sidebar component with menu and submenu structure
- Supports nested submenus
- Active state highlighting
- Collapsible menu items
- Responsive design

### 2. **Navbar.jsx** (`src/components/layout/Navbar.jsx`)
- Top navigation bar
- Notifications dropdown
- User profile dropdown
- Mobile menu toggle

### 3. **MainLayout.jsx** (`src/components/layout/MainLayout.jsx`)
- Combines Sidebar and Navbar
- Wraps page content with layout
- Handles sidebar toggle state

### 4. **layout.css** (`src/components/layout/layout.css`)
- Styles matching the .NET project UI
- Responsive breakpoints
- Smooth transitions and animations

## Menu Structure

The sidebar includes the following menu items:

```javascript
- Dashboard (single link)
- Operations (with submenu)
  - Tour Management
  - Payment Requests
  - Vouchers
- Scheduler (single link)
- Reports (with submenu)
  - Tour Reports
  - Payment Reports
- Staff (single link)
- Suppliers (single link)
- Inbox (single link)
- Error Insights (single link)
```

## Customization

### Adding New Menu Items

Edit `src/components/layout/Sidebar.jsx` and add to the `menuItems` array:

```javascript
{
  id: 9,
  name: 'New Menu',
  icon: 'bx bx-icon-name',
  url: '/new-menu'  // For single link
}
```

### Adding Submenu Items

```javascript
{
  id: 9,
  name: 'New Menu',
  icon: 'bx bx-icon-name',
  subMenus: [
    { id: 91, name: 'Submenu 1', url: '/submenu-1' },
    { id: 92, name: 'Submenu 2', url: '/submenu-2' }
  ]
}
```

## Icons

The sidebar uses Boxicons. Available icons:
- `bx bx-home-circle` - Home/Dashboard
- `bx bx-briefcase` - Operations/Business
- `bx bx-calendar` - Calendar/Scheduler
- `bx bx-file` - Files/Reports
- `bx bx-user` - User/Staff
- `bx bx-store` - Store/Suppliers
- `bx bx-envelope` - Email/Inbox
- `bx bx-error` - Error/Warning

Find more icons at: https://boxicons.com/

## Responsive Behavior

- **Desktop (≥1200px)**: Sidebar always visible
- **Mobile (<1200px)**: Sidebar hidden by default, toggle with hamburger menu
- Overlay appears on mobile when sidebar is open

## Features

✅ Active menu highlighting
✅ Submenu expand/collapse
✅ Smooth animations
✅ Mobile responsive
✅ Matches .NET project UI
✅ React Router integration
✅ Clean, minimal code

## Usage

The layout is automatically applied to all routes wrapped in `<MainLayout />` in `App.jsx`:

```javascript
<Route element={<MainLayout />}>
  <Route path="/dashboard" element={<DashboardPage />} />
  {/* Other routes */}
</Route>
```

## Next Steps

1. Add authentication logic to show/hide menu items based on user role
2. Integrate with backend API to fetch dynamic menu items
3. Add notification count badges
4. Implement search functionality
5. Add user profile data from authentication context
