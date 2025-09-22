// components/Header.tsx
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaBook, FaUsers, FaInfoCircle, FaLightbulb, FaBars, FaTimes, FaMoneyBill } from 'react-icons/fa';
import { FaProductHunt } from 'react-icons/fa6';
import { useLanguage } from './useLanguage';

// Flag icons for language selection
const TanzaniaFlag = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 640 480"
    width="15"   // upana mdogo
    height="10"  // urefu mdogo
    className="mr-1"
  >
    <path fill="#17b636" d="M0 0h640v480H0z" />
    <path fill="#00a5df" d="M0 480L640 0v480H0z" />
    <path d="M0 480L640 0v106L106 480H0z" fill="#fcd116" />
    <path d="M0 480L640 0v70L70 480H0z" fill="#000" />
  </svg>
);


const UKFlag = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 60 30"
    width="15"    // badilisha ukubwa hapa
    height="10"   // sawia na width
    className="mr-1"
  >
    <clipPath id="t">
      <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/>
    </clipPath>
    <path d="M0,0 v30 h60 v-30 z" fill="#012169"/>
    <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6"/>
    <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="4"/>
    <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10"/>
    <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6"/>
  </svg>
);


// Sehemu ya kuchagua lugha
const LanguageSelector = () => {
  const { language, toggleLanguage, translations } = useLanguage();
  const currentTranslations = translations[language as keyof typeof translations];
  
  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded-md text-sm font-medium transition-colors"
      aria-label={language === 'sw' ? 'Change to English' : 'Badilisha lugha ya Kiswahili'}
    >
      {language === 'sw' ? <TanzaniaFlag /> : <UKFlag />}
      {currentTranslations.languageButton}
    </button>
  );
};

// Header component
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { language, translations } = useLanguage();
  
  const currentTranslations = translations[language as keyof typeof translations];
  const navItems = currentTranslations.navItems;

  // Function to get icon component based on icon name
  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case "🏠": return <FaHome className="mr-1" />;
      case "ℹ️": return <FaInfoCircle className="mr-1" />;
      case "💰": return <FaMoneyBill className="mr-1" />;
      case "📚": return <FaBook className="mr-1" />;
      case "👥": return <FaUsers className="mr-1" />;
      case "📦": return <FaProductHunt className="mr-1" />;
      case "💡": return <FaLightbulb className="mr-1" />;
      default: return <FaHome className="mr-1" />;
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <header className="bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-white text-green-700 rounded-full w-10 h-10 flex items-center justify-center font-bold text-lg">
                FY
              </div>
              <h1 className="text-xl md:text-2xl font-bold">
                <span className="text-white">
                  {language === 'sw' ? 'Furaha Yetu' : 'Our Happiness'}
                </span>
                <span className="text-yellow-300">
                  {language === 'sw' ? ' Sio Pesa' : ' Not Money'}
                </span>
              </h1>
            </Link>

            <div className="flex items-center space-x-4">
              {/* Desktop Navigation */}
              <nav className="hidden md:flex space-x-1">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`px-3 py-2 rounded-md text-sm font-medium flex items-center transition-colors ${
                      location.pathname === item.path
                        ? 'bg-green-800 text-white'
                        : 'text-green-100 hover:bg-green-800 hover:text-white'
                    }`}
                  >
                    {getIconComponent(item.icon)}
                    {item.name}
                  </Link>
                ))}
              </nav>

              {/* Kichagua-Lugha */}
              <div className="hidden md:block">
                <LanguageSelector />
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <div className="mr-2">
                <LanguageSelector />
              </div>
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-green-100 hover:text-white hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                aria-expanded="false"
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              >
                <span className="sr-only">Open main menu</span>
                {isMenuOpen ? (
                  <FaTimes className="block h-6 w-6" />
                ) : (
                  <FaBars className="block h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${isMenuOpen ? 'max-h-96' : 'max-h-0'}`}>
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-green-800">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'bg-green-700 text-white'
                    : 'text-green-100 hover:bg-green-700 hover:text-white'
                }`}
              >
                {getIconComponent(item.icon)}
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;