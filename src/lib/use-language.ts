import { useCallback, useEffect, useState } from "react";

import { languageCodes } from "./languages";

const STORAGE_KEY = "sheverse.language";

/** Reads the reader's preferred language after hydration so SSR output stays stable. */
export function useLanguage(): [string, (code: string) => void] {
  const [code, setCode] = useState("en");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && languageCodes.includes(stored)) setCode(stored);
  }, []);

  const update = useCallback((next: string) => {
    setCode(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  return [code, update];
}
