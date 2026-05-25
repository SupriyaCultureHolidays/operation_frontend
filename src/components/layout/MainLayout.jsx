import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex flex-1 relative">
        <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} />
        
        <div className="flex-1 ml-0 xl:ml-64 transition-all duration-300">
          <Navbar onMenuToggle={toggleSidebar} />
          
          <div className="flex flex-col min-h-[calc(100vh-70px)]">
            <div className="container mx-auto flex-grow py-6 px-4">
              <Outlet />
            </div>

            <footer className="mt-auto py-5 bg-gray-50">
              <div className="container mx-auto px-4 flex flex-wrap justify-between">
                <div>
                  © {new Date().getFullYear()}, CULTURE HOLIDAYS
                </div>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
