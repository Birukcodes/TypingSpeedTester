import { useState } from 'react';

/**
 * useState wrapper that persists to localStorage.
 * @param {string} key          localStorage key
 * @param {*}      initialValue fallback when key is absent
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const v = value instanceof Function ? value(storedValue) : value;
      setStoredValue(v);
      window.localStorage.setItem(key, JSON.stringify(v));
    } catch (err) {
      console.warn('[useLocalStorage] could not persist:', err);
    }
  };

  return [storedValue, setValue];
}
