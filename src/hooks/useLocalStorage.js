import { useEffect, useState } from "react";

export function useLocalStorage(key, initialValue) {
  // Lazy initializer: localStorage is read once, not on every render.
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue; // corrupted JSON or storage blocked
    }
  });

  // Effect 1: save whenever the value changes.
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage full or unavailable: the app still works in memory */
    }
  }, [key, value]);

  // Effect 2: keep other open tabs in sync. The cleanup prevents leaked listeners.
  useEffect(() => {
    function onStorage(e) {
      if (e.key === key && e.newValue !== null) {
        try {
          setValue(JSON.parse(e.newValue));
        } catch {
          /* ignore bad data */
        }
      }
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [key]);

  return [value, setValue];
}
