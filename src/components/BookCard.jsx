import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { STATUS_COLORS, STATUS_LABELS } from "@/lib/book";

// Reusable: `book` arrives via props, action buttons arrive via children.
// The coloured spine on the left makes each card look like a book.
export default function BookCard({ book, children }) {
  const color = STATUS_COLORS[book.status];

  return (
    <Card className="relative gap-3 overflow-hidden bg-secondary py-5 pl-3">
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-2.5"
        style={{ backgroundColor: color }}
      />
      <CardHeader className="gap-1">
        <CardTitle className="font-display text-lg font-bold leading-snug">{book.title}</CardTitle>
        <CardDescription>by {book.author}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <div className="flex items-center gap-2 text-muted-foreground">
          <span
            aria-hidden="true"
            className="size-2 rounded-full"
            style={{ backgroundColor: color }}
          />
          <span className="text-foreground">{STATUS_LABELS[book.status]}</span>
          <span>· {book.pages} pages</span>
        </div>
        {book.rating && (
          <p className="tracking-widest text-primary" aria-label={`Rated ${book.rating} out of 5`}>
            {"★".repeat(book.rating)}
            {"☆".repeat(5 - book.rating)}
          </p>
        )}
      </CardContent>
      {children && <CardFooter className="gap-2">{children}</CardFooter>}
    </Card>
  );
}
