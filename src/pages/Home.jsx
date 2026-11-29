import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Panel from "@/components/Panel";
import BookCard from "@/components/BookCard";
import { useBooks } from "@/context/BooksContext";
import { usePageTitle } from "@/hooks/usePageTitle";
import { STATUS_OPTIONS } from "@/lib/book";

export default function Home() {
  usePageTitle("My shelf");
  const { books } = useBooks();

  // Recomputed only when `books` changes.
  const groups = useMemo(
    () =>
      STATUS_OPTIONS.map((s) => ({
        ...s,
        items: books.filter((b) => b.status === s.value),
      })),
    [books]
  );

  if (books.length === 0) {
    return (
      <Panel title="Your shelf is empty" description="Add a book to get started.">
        <Button asChild>
          <Link to="/add">Add your first book</Link>
        </Button>
      </Panel>
    );
  }

  return (
    <div className="space-y-6">
      {groups.map((group) => (
        <Panel key={group.value} title={`${group.label} (${group.items.length})`}>
          {group.items.length === 0 ? (
            <p className="text-sm text-muted-foreground">Nothing here yet.</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {group.items.map((book) => (
                // Stable unique key: the id, never the array index
                <BookCard key={book.id} book={book}>
                  <Button asChild size="sm" variant="outline">
                    <Link to={`/book/${book.id}`}>Details</Link>
                  </Button>
                </BookCard>
              ))}
            </div>
          )}
          {/* The wooden plank the books sit on */}
          <div
            aria-hidden="true"
            className="mt-5 h-2.5 rounded-sm bg-gradient-to-b from-[#7a5632] to-[#4a3220]"
          />
        </Panel>
      ))}
    </div>
  );
}
