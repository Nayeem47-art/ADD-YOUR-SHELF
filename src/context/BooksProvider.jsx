import { useCallback, useMemo } from "react";
import { BooksContext } from "./BooksContext";
import { useLocalStorage } from "@/hooks/useLocalStorage";

export function BooksProvider({ children }) {
  const [books, setBooks] = useLocalStorage("shelfie:books", []);

  // Functional updates (prev => ...) always see the latest state, which avoids stale closures.
  // Each update returns a NEW array/object; we never mutate state in place.
  const addBook = useCallback(
    (data) => {
      const book = { id: crypto.randomUUID(), addedAt: Date.now(), ...data };
      setBooks((prev) => [book, ...prev]);
      return book;
    },
    [setBooks]
  );

  const setStatus = useCallback(
    (id, status) => {
      setBooks((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
    },
    [setBooks]
  );

  const removeBook = useCallback(
    (id) => setBooks((prev) => prev.filter((b) => b.id !== id)),
    [setBooks]
  );

  // Memoized so consumers only re-render when something they use actually changes.
  const value = useMemo(
    () => ({ books, addBook, setStatus, removeBook }),
    [books, addBook, setStatus, removeBook]
  );

  return <BooksContext.Provider value={value}>{children}</BooksContext.Provider>;
}
