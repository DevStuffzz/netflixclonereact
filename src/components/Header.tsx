import { useState, useEffect } from 'react';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    // In a real app, you'd handle routing here
    console.log(`Navigating to ${tab}`);
  };

  return (
    <header 
      className={`fixed top-0 z-50 w-full px-4 py-4 transition-colors duration-500 ${
        scrolled ? 'bg-black' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo and Navigation */}
        <div className="flex items-center space-x-8">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/2560px-Netflix_2015_logo.svg.png" 
            alt="Netflix" 
            className="h-6 md:h-7"
          />
          <nav className="hidden md:flex space-x-6">
            <button 
              onClick={() => handleTabClick('Home')}
              className={`text-sm transition-colors ${
                activeTab === 'Home' ? 'text-white font-semibold' : 'text-gray-300 hover:text-white'
              }`}
            >
              Home
            </button>
            <button 
              onClick={() => handleTabClick('TV Shows')}
              className={`text-sm transition-colors ${
                activeTab === 'TV Shows' ? 'text-white font-semibold' : 'text-gray-300 hover:text-white'
              }`}
            >
              TV Shows
            </button>
            <button 
              onClick={() => handleTabClick('Movies')}
              className={`text-sm transition-colors ${
                activeTab === 'Movies' ? 'text-white font-semibold' : 'text-gray-300 hover:text-white'
              }`}
            >
              Movies
            </button>
            <button 
              onClick={() => handleTabClick('New & Popular')}
              className={`text-sm transition-colors ${
                activeTab === 'New & Popular' ? 'text-white font-semibold' : 'text-gray-300 hover:text-white'
              }`}
            >
              New & Popular
            </button>
            <button 
              onClick={() => handleTabClick('My List')}
              className={`text-sm transition-colors ${
                activeTab === 'My List' ? 'text-white font-semibold' : 'text-gray-300 hover:text-white'
              }`}
            >
              My List
            </button>
          </nav>
        </div>

        {/* User Actions */}
        <div className="flex items-center space-x-4">
          <div className="hidden md:block">
            <svg 
              className="w-5 h-5 text-white cursor-pointer hover:text-gray-300" 
              fill="currentColor" 
              viewBox="0 0 20 20"
            >
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </div>
          
          <div className="hidden md:block">
            <svg 
              className="w-5 h-5 text-white cursor-pointer hover:text-gray-300" 
              fill="currentColor" 
              viewBox="0 0 20 20"
            >
              <path d="M10 2L13.09 8.26L20 9L15 13.74L16.18 20.02L10 16.77L3.82 20.02L5 13.74L0 9L6.91 8.26L10 2Z" />
            </svg>
          </div>

          <div className="hidden md:block">
            <svg 
              className="w-5 h-5 text-white cursor-pointer hover:text-gray-300" 
              fill="currentColor" 
              viewBox="0 0 20 20"
            >
              <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
              <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
            </svg>
          </div>

          {/* Profile */}
          <div className="relative group">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png" 
              alt="Profile" 
              className="w-8 h-8 rounded cursor-pointer"
            />
            
            {/* Dropdown */}
            <div className="absolute right-0 mt-2 w-48 bg-black bg-opacity-95 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border border-gray-700">
              <div className="py-1">
                <a href="#" className="block px-4 py-2 text-sm text-white hover:bg-gray-800">Account</a>
                <a href="#" className="block px-4 py-2 text-sm text-white hover:bg-gray-800">Help Center</a>
                <hr className="border-gray-700" />
                <a href="#" className="block px-4 py-2 text-sm text-white hover:bg-gray-800">Sign out of Netflix</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;