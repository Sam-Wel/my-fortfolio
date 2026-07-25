import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "dictionary_recent_searches";
const MAX_RECENT = 5;

function readStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function useRecentSearches() {
  const [recentSearches, setRecentSearches] = useState(readStored);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(recentSearches));
    } catch {
      // localStorage can be unavailable (private browsing, quota) -- recent
      // searches just won't persist across reloads in that case.
    }
  }, [recentSearches]);

  const addRecentSearch = useCallback((query, language, languageLabel) => {
    if (!query?.trim()) return;
    setRecentSearches((prev) => {
      const entry = { query, language, languageLabel };
      const withoutDupe = prev.filter(
        (item) => !(item.query === query && item.language === language)
      );
      return [entry, ...withoutDupe].slice(0, MAX_RECENT);
    });
  }, []);

  return { recentSearches, addRecentSearch };
}
