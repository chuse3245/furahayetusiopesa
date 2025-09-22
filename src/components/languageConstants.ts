// languageConstants.ts
import type { Translations } from './languageTypes';

export const headerTranslations: Translations = {
  sw: {
    navItems: [
      { path: "/", name: "Nyumbani", icon: "🏠" },
      { path: "/about", name: "Kuhusu Sisi", icon: "ℹ️" },
      { path: "/articles", name: "Mchango", icon: "💰" },
      { path: "/videos", name: "Rasilimali", icon: "📚" },
      { path: "/community", name: "Jumuiya", icon: "👥" },
      { path: "/blog", name: "Bidhaa", icon: "📦" },
      { path: "/contact", name: "Uhamasisho", icon: "💡" },
    ],
    languageButton: "English"
  },
  en: {
    navItems: [
      { path: "/", name: "Home", icon: "🏠" },
      { path: "/about", name: "About Us", icon: "ℹ️" },
      { path: "/articles", name: "Contribute", icon: "💰" },
      { path: "/videos", name: "Resources", icon: "📚" },
      { path: "/community", name: "Community", icon: "👥" },
      { path: "/blog", name: "Products", icon: "📦" },
      { path: "/contact", name: "Inspiration", icon: "💡" },
    ],
    languageButton: "Kiswahili"
  }
};