// components/LanguageProvider.tsx
import { useEffect, useState } from 'react';
import LanguageContext from './LanguageContext';
import type { LanguageContextType, LanguageProviderProps } from './languageTypes';
import { headerTranslations } from './languageConstants';

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  const [language, setLanguage] = useState<string>('sw');
  
  useEffect(() => {
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
  }, []);
  
  const toggleLanguage = () => {
    const newLanguage = language === 'sw' ? 'en' : 'sw';
    setLanguage(newLanguage);
    localStorage.setItem('language', newLanguage);
  };
  
  const value: LanguageContextType = {
    language,
    toggleLanguage,
    translations: headerTranslations
  };
  
  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};