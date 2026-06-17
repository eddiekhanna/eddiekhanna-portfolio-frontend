import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const SimpleNavigation = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Thoughts', path: '/thoughts' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-1/2 right-8 z-50 transform -translate-y-1/2">
      <div className="flex flex-col space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`text-sm font-medium transition-colors ${
              isActive(item.path)
                ? 'text-[#228B22]'
                : 'text-gray-600 hover:text-[#228B22]'
            }`}
          >
            {item.name}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default SimpleNavigation;