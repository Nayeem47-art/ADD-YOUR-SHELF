import { NavLink, Outlet } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { useBooks } from "@/context/BooksContext";

// Active link gets a brass underline; inactive links keep a transparent one so nothing shifts.
const linkClass = ({ isActive }) =>
  `border-b-2 px-1 py-1 text-sm font-medium transition-colors ${
    isActive
      ? "border-primary text-foreground"
      : "border-transparent text-muted-foreground hover:text-foreground"
  }`;

export default function Layout() {
  const { books } = useBooks();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b">
        <nav className="mx-auto flex max-w-4xl items-center gap-6 px-4 py-4">
          <span className="font-display text-2xl font-bold tracking-tight text-primary">
            Shelfie
          </span>
          {/* `end` stops "/" from staying highlighted on every route */}
          <NavLink to="/" end className={linkClass}>
            Shelf
          </NavLink>
          <NavLink to="/add" className={linkClass}>
            Add book
          </NavLink>
          <Badge variant="outline" className="ml-auto">
            {books.length} {books.length === 1 ? "book" : "books"}
          </Badge>
        </nav>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-10">
        <Outlet />
      </main>
    </div>
  );
}
