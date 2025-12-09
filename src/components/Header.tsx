import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const location = useLocation();
  
  const menuItems = [
    { label: 'Home', path: '/' },
    { label: 'Blog', path: '/blog' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' }
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
   <header className="bg-white shadow-md sticky top-0 z-10">
      <nav className="container mx-auto p-4 flex justify-between items-center">
        {/* Logo/Site Name */}
        <Link to="/" className="text-2xl font-bold text-indigo-600 hover:text-indigo-700 transition-colors">
          WebTech@
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          {menuItems.map((item) => (
            <Link 
              key={item.label}
              to={item.path}
              className={`transition duration-300 font-medium ${
                isActive(item.path)
                  ? 'text-indigo-600 border-b-2 border-indigo-600'
                  : 'text-gray-600 hover:text-indigo-600'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
        
        {/* Mobile Menu Icon (Placeholder for now) */}
        <button className="md:hidden text-gray-600 hover:text-indigo-600">
          {/* Using a simple text icon for now */}
          <span className="text-xl">☰</span> 
        </button>
      </nav>
    </header>
  );
};

export default Header;