import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MenuItem {
  id: number;
  title: string;
  submenu?: { id: number; title: string }[];
}

const menuItems: MenuItem[] = [
  { 
    id: 1, 
    title: "Accueil"
  },
  { 
    id: 2, 
    title: "Événements", 
    submenu: [
      { id: 21, title: "Tous les événements" },
      { id: 22, title: "Gastronomie" },
      { id: 23, title: "Technologie" },
      { id: 24, title: "Business" },
      { id: 25, title: "Arts" }
    ]
  },
  { 
    id: 3, 
    title: "Boutique", 
    submenu: [
      { id: 31, title: "Nouveautés" },
      { id: 32, title: "Produits populaires" },
      { id: 33, title: "Promotions" }
    ]
  },
  { id: 4, title: "À propos" },
  { id: 5, title: "Contact" }
];

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<number | null>(null);
  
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
  
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  
  const toggleSubmenu = (id: number) => {
    setActiveSubmenu(activeSubmenu === id ? null : id);
  };

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white shadow-lg py-2' 
          : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center"
        >
          <div className="text-2xl md:text-3xl font-bold text-red-600">
            Event<span className="text-blue-600">Shop</span>
          </div>
        </motion.div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {menuItems.map((item) => (
            <div key={item.id} className="relative group">
              <motion.button
                className={`px-2 py-1 font-medium ${isScrolled ? 'text-gray-800' : 'text-white'} hover:text-red-500 transition-colors duration-200 flex items-center`}
                whileHover={{ scale: 1.05 }}
                onMouseEnter={() => item.submenu && setActiveSubmenu(item.id)}
                onMouseLeave={() => item.submenu && setActiveSubmenu(null)}
              >
                {item.title}
                {item.submenu && (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </motion.button>
              
              {item.submenu && (
                <AnimatePresence>
                  {activeSubmenu === item.id && (
                    <motion.div
                      className="absolute left-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 overflow-hidden z-50"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      onMouseEnter={() => setActiveSubmenu(item.id)}
                      onMouseLeave={() => setActiveSubmenu(null)}
                    >
                      <div className="py-1">
                        {item.submenu.map((subItem) => (
                          <a
                            key={subItem.id}
                            href="#"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-red-500 transition-colors"
                          >
                            {subItem.title}
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2 rounded-full transition-colors duration-200"
          >
            S'inscrire
          </motion.button>
        </nav>
        
        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={toggleMobileMenu}
            className="outline-none"
            aria-label="Menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${isScrolled ? 'text-gray-800' : 'text-white'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </div>
      
      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden bg-white shadow-xl"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-4 py-3">
              {menuItems.map((item) => (
                <div key={item.id} className="py-2">
                  {item.submenu ? (
                    <>
                      <button
                        onClick={() => toggleSubmenu(item.id)}
                        className="w-full flex justify-between items-center text-gray-800 font-medium"
                      >
                        {item.title}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className={`h-4 w-4 transition-transform duration-300 ${
                            activeSubmenu === item.id ? 'transform rotate-180' : ''
                          }`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      
                      <AnimatePresence>
                        {activeSubmenu === item.id && (
                          <motion.div
                            className="pl-4 mt-2 space-y-2"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            {item.submenu.map((subItem) => (
                              <a
                                key={subItem.id}
                                href="#"
                                className="block py-2 text-gray-600 hover:text-red-500 transition-colors"
                              >
                                {subItem.title}
                              </a>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <a href="#" className="block text-gray-800 font-medium hover:text-red-500 transition-colors">
                      {item.title}
                    </a>
                  )}
                </div>
              ))}
              <div className="mt-4">
                <button className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-full transition-colors duration-200">
                  S'inscrire
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
