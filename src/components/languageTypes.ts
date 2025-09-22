// languageTypes.ts
export interface NavItem {
  path: string;
  name: string;
  icon: string;
}

export interface Translation {
  navItems: NavItem[];
  languageButton: string;
}

export interface Translations {
  sw: Translation;
  en: Translation;
}

export interface LanguageContextType {
  language: string;
  toggleLanguage: () => void;
  translations: Translations;
}

export interface LanguageProviderProps {
  children: React.ReactNode;
}