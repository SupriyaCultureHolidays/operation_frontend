import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ isOpen, onToggle }) => {
  const location = useLocation();
  const [openMenus, setOpenMenus] = useState({});

  const menuItems = [
    {
      id: 1,
      name: 'Dashboard',
      icon: 'bx bx-home-circle',
      url: '/dashboard'
    },
    {
      id: 2,
      name: 'Operations',
      icon: 'bx bx-briefcase',
      subMenus: [
        { id: 21, name: 'Tour Management', url: '/tours' },
        { id: 22, name: 'Payment Requests', url: '/payments' },
        { id: 23, name: 'Vouchers', url: '/vouchers' }
      ]
    },
    {
      id: 3,
      name: 'Scheduler',
      icon: 'bx bx-calendar',
      url: '/scheduler'
    },
    {
      id: 4,
      name: 'Reports',
      icon: 'bx bx-file',
      subMenus: [
        { id: 41, name: 'Tour Reports', url: '/reports/tours' },
        { id: 42, name: 'Payment Reports', url: '/reports/payments' }
      ]
    },
    {
      id: 5,
      name: 'Staff',
      icon: 'bx bx-user',
      url: '/staff'
    },
    {
      id: 6,
      name: 'Suppliers',
      icon: 'bx bx-store',
      url: '/suppliers'
    },
    {
      id: 7,
      name: 'Inbox',
      icon: 'bx bx-envelope',
      url: '/inbox'
    },
    {
      id: 8,
      name: 'Error Insights',
      icon: 'bx bx-error',
      url: '/errors'
    }
  ];

  useEffect(() => {
    const activeMenu = menuItems.find(menu => 
      menu.subMenus?.some(sub => location.pathname.startsWith(sub.url))
    );
    if (activeMenu) {
      setOpenMenus(prev => ({ ...prev, [activeMenu.id]: true }));
    }
  }, [location.pathname]);

  const toggleMenu = (menuId) => {
    setOpenMenus(prev => ({ ...prev, [menuId]: !prev[menuId] }));
  };

  const isActive = (url) => location.pathname === url || location.pathname.startsWith(url + '/');

  return (
    <>
      <aside 
        className={`fixed top-0 left-0 h-screen w-64 bg-white shadow-lg transition-transform duration-300 z-[1000] overflow-y-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-64'
        } xl:translate-x-0`}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <Link to="/dashboard" className="flex items-center no-underline">
            <img src="/assets/favicon.ico" className="w-8" alt="Logo" />
            <span className="ml-2 text-xl font-bold uppercase">OPERATION</span>
          </Link>
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); onToggle(); }}
            className="xl:hidden text-2xl"
          >
            <i className="bx bx-chevron-left"></i>
          </a>
        </div>

        <ul className="py-2">
          {menuItems.map(menu => (
            <li key={menu.id} className="relative">
              {menu.subMenus ? (
                <>
                  <a 
                    href="#" 
                    onClick={(e) => { e.preventDefault(); toggleMenu(menu.id); }}
                    className="flex items-center px-6 py-3 text-gray-600 hover:bg-gray-50 transition-all cursor-pointer relative"
                  >
                    <i className={`${menu.icon} text-xl mr-3`}></i>
                    <div>{menu.name}</div>
                    <i className={`bx bx-chevron-down ml-auto transition-transform duration-300 ${
                      openMenus[menu.id] ? 'rotate-180' : ''
                    }`}></i>
                  </a>
                  <ul className={`overflow-hidden transition-all duration-300 ${
                    openMenus[menu.id] ? 'max-h-96' : 'max-h-0'
                  }`}>
                    {menu.subMenus.map(subMenu => (
                      <li key={subMenu.id}>
                        <Link 
                          to={subMenu.url} 
                          className={`block pl-14 pr-6 py-3 text-sm transition-all ${
                            isActive(subMenu.url) 
                              ? 'bg-indigo-50 text-indigo-600 font-medium' 
                              : 'text-gray-600 hover:bg-gray-50'
                          }`}
                        >
                          {subMenu.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <Link 
                  to={menu.url} 
                  className={`flex items-center px-6 py-3 transition-all ${
                    isActive(menu.url) 
                      ? 'bg-indigo-50 text-indigo-600 font-medium' 
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <i className={`${menu.icon} text-xl mr-3`}></i>
                  <div>{menu.name}</div>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </aside>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[999] xl:hidden" 
          onClick={onToggle}
        ></div>
      )}
    </>
  );
};

export default Sidebar;
