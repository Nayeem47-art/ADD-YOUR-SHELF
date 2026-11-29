import { createContext, useContext } from "react";

export const BooksContext = createContext(null);

export function useBooks() {
  const ctx = useContext(BooksContext);
  if (!ctx) throw new Error("useBooks must be used inside <BooksProvider>");
  return ctx;
}
