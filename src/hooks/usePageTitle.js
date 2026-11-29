import { useEffect } from "react";

export function usePageTitle(title) {
  useEffect(() => {
    const previous = document.title;
    document.title = `${title} · Shelfie`;
    // Cleanup restores the old title when the page unmounts or the title changes.
    return () => {
      document.title = previous;
    };
  }, [title]);
}
