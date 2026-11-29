import { Routes, Route } from "react-router-dom";
import { BooksProvider } from "@/context/BooksProvider";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import AddBook from "@/pages/AddBook";
import BookDetail from "@/pages/BookDetail";
import NotFound from "@/pages/NotFound";

export default function App() {
  return (
    <BooksProvider>
      <Routes>
        {/* Layout renders the shared header; child routes appear in its <Outlet /> */}
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="add" element={<AddBook />} />
          <Route path="book/:id" element={<BookDetail />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BooksProvider>
  );
}
