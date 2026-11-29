import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Panel from "@/components/Panel";
import BookCard from "@/components/BookCard";
import { useBooks } from "@/context/BooksContext";
import { usePageTitle } from "@/hooks/usePageTitle";
import { STATUS_OPTIONS } from "@/lib/book";

export default function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { books, setStatus, removeBook } = useBooks();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const book = books.find((b) => b.id === id);

  // All hooks run BEFORE the early return below (rules of hooks).
  usePageTitle(book ? book.title : "Book not found");

  if (!book) {
    return (
      <Panel title="Book not found" description="It may have been removed.">
        <Button asChild>
          <Link to="/">Back to shelf</Link>
        </Button>
      </Panel>
    );
  }

  function handleDelete() {
    setConfirmOpen(false);
    navigate("/", { replace: true }); // leave first so we never render a missing book
    removeBook(book.id);
  }

  return (
    <div className="space-y-6">
      <BookCard book={book}>
        {STATUS_OPTIONS.map((s) => (
          <Button
            key={s.value}
            size="sm"
            variant={book.status === s.value ? "default" : "outline"}
            onClick={() => setStatus(book.id, s.value)}
          >
            {s.label}
          </Button>
        ))}
      </BookCard>

      <Panel title="Details">
        <dl className="space-y-2 text-sm">
          <div>
            <dt className="font-medium">Recommended by</dt>
            <dd className="text-muted-foreground">{book.recommendedBy || "Not specified"}</dd>
          </div>
          <div>
            <dt className="font-medium">Notes</dt>
            <dd className="text-muted-foreground">{book.notes || "No notes"}</dd>
          </div>
        </dl>
      </Panel>

      <div className="flex gap-2">
        <Button asChild variant="outline">
          <Link to="/">Back</Link>
        </Button>
        <Button variant="destructive" onClick={() => setConfirmOpen(true)}>
          Delete
        </Button>
      </div>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete “{book.title}”?</DialogTitle>
            <DialogDescription>This removes it from your shelf. It can't be undone.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
