"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type Lang = "en" | "zh";
type Theme = "light" | "dark";

type AppCtx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
  sound: boolean;
  setSound: (b: boolean) => void;
  reducedMotion: boolean;
};

const Ctx = createContext<AppCtx | null>(null);

const LS = {
  lang: "thl.lang",
  theme: "thl.theme",
  sound: "thl.sound",
} as const;

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  const stored = localStorage.getItem(LS.theme);
  if (stored === "light" || stored === "dark") return stored;
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  // candlelight bias: lean dark by default after sunset
  const hour = new Date().getHours();
  const isEvening = hour >= 18 || hour < 7;
  return prefersDark || isEvening ? "dark" : "light";
}

function getInitialLang(): Lang {
  if (typeof window === "undefined") return "en";
  const stored = localStorage.getItem(LS.lang);
  if (stored === "en" || stored === "zh") return stored;
  const nav = navigator.language.toLowerCase();
  return nav.startsWith("zh") ? "zh" : "en";
}

export function Providers({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [theme, setThemeState] = useState<Theme>("dark");
  const [sound, setSoundState] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setLangState(getInitialLang());
    setThemeState(getInitialTheme());
    const s = localStorage.getItem(LS.sound);
    setSoundState(s === "1");
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener?.("change", onChange);
    setHydrated(true);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    localStorage.setItem(LS.theme, theme);
    localStorage.setItem(LS.lang, lang);
    localStorage.setItem(LS.sound, sound ? "1" : "0");
  }, [theme, lang, sound, hydrated]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const setTheme = useCallback((t: Theme) => setThemeState(t), []);
  const toggleTheme = useCallback(
    () => setThemeState((t) => (t === "dark" ? "light" : "dark")),
    []
  );
  const setSound = useCallback((b: boolean) => setSoundState(b), []);

  const value = useMemo<AppCtx>(
    () => ({
      lang,
      setLang,
      theme,
      setTheme,
      toggleTheme,
      sound,
      setSound,
      reducedMotion,
    }),
    [lang, setLang, theme, setTheme, toggleTheme, sound, setSound, reducedMotion]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used within Providers");
  return ctx;
}

export function t<T extends { en: string; zh: string }>(obj: T, lang: Lang): string {
  return lang === "zh" ? obj.zh : obj.en;
}
