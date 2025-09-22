// components/LanguageContext.tsx
import { createContext } from 'react';
import type { LanguageContextType } from './languageTypes';

// Toa LanguageContext kwa matumizi nje
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export default LanguageContext;