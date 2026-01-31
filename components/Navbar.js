import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="font-bold text-xl text-indigo-600">Restaurant</span>
            </Link>
            <div className="hidden sm:ml-6 sm:flex space-x-4 items-center">
              <Link to="/" className="text-gray-500 hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium">Home</Link>
              <Link to="/menu" className="text-gray-500 hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium">Menu</Link>
              <Link to="/about" className="text-gray-500 hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium">About Us</Link>
              <Link to="/contact" className="text-gray-500 hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium">Contact</Link>
            </div>
          </div>
          <div className="-mr-2 flex items-center sm:hidden">
            <button onClick={toggleMenu} type="button" className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500" aria-expanded="false">
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="sm:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link to="/" className="text-gray-500 hover:bg-gray-100 block px-3 py-2 rounded-md text-base font-medium">Home</Link>
            <Link to="/menu" className="text-gray-500 hover:bg-gray-100 block px-3 py-2 rounded-md text-base font-medium">Menu</Link>
            <Link to="/about" className="text-gray-500 hover:bg-gray-100 block px-3 py-2 rounded-md text-base font-medium">About Us</Link>
            <Link to="/contact" className="text-gray-500 hover:bg-gray-100 block px-3 py-2 rounded-md text-base font-medium">Contact</Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;