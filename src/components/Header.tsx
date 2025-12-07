import React from 'react';

const Header: React.FC = () => { // Explicitly define type
  const menuItems: string[] = ['Home', 'Blog', 'About', 'Contact']; // Explicitly type the array

  return (
   <header className="bg-white shadow-md sticky top-0 z-10">
      <nav className="container mx-auto p-4 flex justify-between items-center">
        {/* Logo/Site Name */}
        <h1 className="text-2xl font-bold text-indigo-600">WebTech@</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          {menuItems.map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-gray-600 hover:text-indigo-600 transition duration-300 font-medium"
            >
              {item}
            </a>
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