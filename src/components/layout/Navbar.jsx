import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ onMenuToggle }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear authentication
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('authToken');
    
    // Clear all cookies
    document.cookie.split(';').forEach(cookie => {
      const name = cookie.split('=')[0].trim();
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    });
    
    // Redirect to login
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-[999] bg-white shadow-md px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="xl:hidden">
          <a className="text-2xl" href="#" onClick={(e) => { e.preventDefault(); onMenuToggle(); }}>
            <i className="bx bx-menu"></i>
          </a>
        </div>

        <div className="flex items-center ml-auto gap-4">
          <div className="relative">
            <a 
              className="relative cursor-pointer" 
              href="#" 
              onClick={(e) => { e.preventDefault(); setShowNotifications(!showNotifications); }}
            >
              <i className="bx bx-bell text-2xl"></i>
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </a>
            {showNotifications && (
              <ul className="absolute right-0 mt-2 w-64 bg-white border border-gray-100 rounded-lg shadow-lg">
                <li className="border-b border-gray-200">
                  <div className="flex items-center justify-between p-3">
                    <h6 className="font-semibold mb-0">Notifications</h6>
                    <span className="px-2 py-1 text-xs font-medium bg-indigo-100 text-indigo-600 rounded">0 New</span>
                  </div>
                </li>
                <li className="p-3 text-center text-gray-500">No notifications</li>
              </ul>
            )}
          </div>

          <div className="relative">
            <a 
              className="cursor-pointer" 
              href="#" 
              onClick={(e) => { e.preventDefault(); setShowProfile(!showProfile); }}
            >
              <div className="relative w-10 h-10">
                <img src="/assets/avatars/1.png" alt="Avatar" className="w-10 h-10 rounded-full" />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
              </div>
            </a>
            {showProfile && (
              <ul className="absolute right-0 mt-2 w-60 bg-white border border-gray-100 rounded-lg shadow-lg">
                <li>
                  <a className="block p-3 hover:bg-gray-50" href="#">
                    <div className="flex gap-3">
                      <div className="relative w-10 h-10">
                        <img src="/assets/avatars/1.png" alt="Avatar" className="w-10 h-10 rounded-full" />
                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                      </div>
                      <div>
                        <span className="font-semibold block">User Name</span>
                        <small className="text-gray-500">Admin</small>
                      </div>
                    </div>
                  </a>
                </li>
                <li><div className="h-px bg-gray-200 my-2"></div></li>
                <li>
                  <a className="flex items-center px-5 py-2 hover:bg-gray-50 text-gray-700" href="#">
                    <i className="bx bx-user mr-2"></i>
                    <span>My Profile</span>
                  </a>
                </li>
                <li>
                  <a className="flex items-center px-5 py-2 hover:bg-gray-50 text-gray-700" href="#">
                    <i className="bx bx-cog mr-2"></i>
                    <span>Settings</span>
                  </a>
                </li>
                <li><div className="h-px bg-gray-200 my-2"></div></li>
                <li>
                  <a className="flex items-center px-5 py-2 hover:bg-gray-50 text-gray-700" href="#" onClick={(e) => { e.preventDefault(); handleLogout(); }}>
                    <i className="bx bx-power-off mr-2"></i>
                    <span>Log Out</span>
                  </a>
                </li>
              </ul>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
