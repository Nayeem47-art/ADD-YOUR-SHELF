import Panel from "@/components/Panel";
import BookForm from "@/components/BookForm";
import { useBooks } from "@/context/BooksContext";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function AddBook() {
  usePageTitle("Add a book");
  const { addBook } = useBooks();

  return (
    <Panel title="Add a book" description="Track something you want to read, are reading, or finished.">
      <BookForm onAdd={addBook} />
    </Panel>
  );
}
