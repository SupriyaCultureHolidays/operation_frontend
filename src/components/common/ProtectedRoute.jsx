import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  // Check if user is authenticated
  const isAuthenticated = () => {
    // Check for authentication in cookies (matching .NET backend)
    const cookies = document.cookie.split(';');
    
    // Look for common authentication cookies
    const hasAuthCookie = cookies.some(cookie => {
      const trimmedCookie = cookie.trim();
      return trimmedCookie.startsWith('AuthToken=') || 
             trimmedCookie.startsWith('.AspNet.ApplicationCookie=') ||
             trimmedCookie.startsWith('UserSession=') ||
             trimmedCookie.startsWith('ASP.NET_SessionId=');
    });
    
    // Also check localStorage as fallback
    const hasLocalAuth = localStorage.getItem('isAuthenticated') === 'true' ||
                        localStorage.getItem('authToken') !== null;
    
    return hasAuthCookie || hasLocalAuth;
  };

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
