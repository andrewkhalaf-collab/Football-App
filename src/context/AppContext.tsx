'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { THEMES, FONTS, L, Language, Theme, Locale } from '@/constants';

interface ThemeContextType {
  theme: Theme;
  themeId: string;
  setThemeId: (id: string) => void;
  fontId: string | null;
  setFontId: (id: string | null) => void;
}

interface LangContextType {
  lang: Language;
  t: Locale;
  toggleLang: () => void;
  isRtl: boolean;
}

const ThemeCtx = createContext<ThemeContextType | null>(null);
const LangCtx = createContext<LangContextType | null>(null);

export const useTheme = () => {
  const ctx = useContext(ThemeCtx);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
};

export const useLang = () => {
  const ctx = useContext(LangCtx);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
};

export function AppProviders({ children }: { children: ReactNode }) {
  const [themeId, setThemeId] = useState("london");
  const [fontId, setFontId] = useState<string | null>(null);
  const [lang, setLang] = useState<Language>("en");

  const theme = THEMES[themeId as keyof typeof THEMES] || THEMES.london;
  const t = L[lang];
  const isRtl = lang === "ar";
  const activeFont = fontId ? FONTS.find(f => f.id === fontId) || theme : theme;

  const toggleLang = () => setLang(l => l === "en" ? "ar" : "en");

  useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty("--bg", theme.bg);
    r.style.setProperty("--primary", theme.primary);
    r.style.setProperty("--fd", `'${activeFont.df}', sans-serif`);
    r.style.setProperty("--fb", `'${activeFont.bf}', sans-serif`);
    document.documentElement.setAttribute("dir", isRtl ? "rtl" : "ltr");
  }, [theme, activeFont, isRtl]);

  return (
    <ThemeCtx.Provider value={{ theme, themeId, setThemeId, fontId, setFontId }}>
      <LangCtx.Provider value={{ lang, t, toggleLang, isRtl }}>
        {children}
      </LangCtx.Provider>
    </ThemeCtx.Provider>
  );
}
