import React, { useEffect, useState } from 'react';
import { SearchIcon, UserIcon, ShoppingCartIcon, MenuIcon, XIcon, RocketIcon } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
const Header = () => {
  const [cartCount] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  return <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-md' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 bg-yellow-500 dark:bg-yellow-400 rounded-full animate-pulse opacity-50"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <RocketIcon className="text-yellow-900 dark:text-yellow-100" size={24} />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-yellow-600 to-yellow-400 dark:from-yellow-400 dark:to-yellow-300 bg-clip-text text-transparent">
              MTN Nigeria
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-400 hidden sm:block">
              Everywhere You Go
            </p>
          </div>
        </div>
        <nav className="hidden md:flex space-x-6">
          <a href="#" className="text-slate-700 dark:text-slate-300 hover:text-yellow-600 dark:hover:text-yellow-400 font-medium transition-colors">
            Home
          </a>
          <a href="#" className="text-slate-700 dark:text-slate-300 hover:text-yellow-600 dark:hover:text-yellow-400 font-medium transition-colors">
            Data Plans
          </a>
          <a href="#" className="text-slate-700 dark:text-slate-300 hover:text-yellow-600 dark:hover:text-yellow-400 font-medium transition-colors">
            Airtime
          </a>
          <a href="#" className="text-slate-700 dark:text-slate-300 hover:text-yellow-600 dark:hover:text-yellow-400 font-medium transition-colors">
            Support
          </a>
        </nav>
        <div className="flex items-center space-x-3">
          <ThemeToggle />
          <button className="p-2 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-yellow-200 dark:hover:bg-yellow-700 transition-colors" onClick={() => setSearchOpen(!searchOpen)}>
            <SearchIcon size={20} />
          </button>
          <button className="p-2 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-yellow-200 dark:hover:bg-yellow-700 transition-colors">
            <UserIcon size={20} />
          </button>
          <button className="p-2 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-yellow-200 dark:hover:bg-yellow-700 transition-colors relative">
            <ShoppingCartIcon size={20} />
            {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-yellow-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {cartCount}
              </span>}
          </button>
          <button className="md:hidden p-2 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <XIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>
      {/* Search overlay */}
      {searchOpen && <div className="absolute top-full left-0 right-0 bg-white dark:bg-slate-800 shadow-lg p-4 animate-fade-in">
          <div className="container mx-auto">
            <div className="relative">
              <input type="text" placeholder="Search for data plans..." className="w-full p-3 pl-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-yellow-500" autoFocus />
              <SearchIcon size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200" onClick={() => setSearchOpen(false)}>
                <XIcon size={20} />
              </button>
            </div>
          </div>
        </div>}
      {/* Mobile menu */}
      {mobileMenuOpen && <div className="md:hidden bg-white dark:bg-slate-800 shadow-lg animate-fade-in">
          <div className="container mx-auto px-4 py-3 flex flex-col space-y-2">
            <a href="#" className="text-slate-700 dark:text-slate-300 hover:text-yellow-600 dark:hover:text-yellow-400 font-medium py-2 border-b border-slate-100 dark:border-slate-700">
              Home
            </a>
            <a href="#" className="text-slate-700 dark:text-slate-300 hover:text-yellow-600 dark:hover:text-yellow-400 font-medium py-2 border-b border-slate-100 dark:border-slate-700">
              Data Plans
            </a>
            <a href="#" className="text-slate-700 dark:text-slate-300 hover:text-yellow-600 dark:hover:text-yellow-400 font-medium py-2 border-b border-slate-100 dark:border-slate-700">
              Airtime
            </a>
            <a href="#" className="text-slate-700 dark:text-slate-300 hover:text-yellow-600 dark:hover:text-yellow-400 font-medium py-2">
              Support
            </a>
          </div>
        </div>}
    </header>;
};
export default Header;