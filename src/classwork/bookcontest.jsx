import { createContext, useState } from "react";

export const BookContext = createContext();

export const BookProvider = ({ children }) => {
  const [books, setBooks] = useState([]);

  const addBook = (book) => {
    if (!book.trim()) return;

    setBooks((prev) => [...prev, book]);
  };

  const deleteBook = (indexToDelete) => {
    setBooks((prev) =>
      prev.filter((_, index) => index !== indexToDelete)
    );
  };

  return (
    <BookContext.Provider
      value={{ books, addBook, deleteBook }}
    >
      {children}
    </BookContext.Provider>
  );
};