import React, { useState, useContext } from "react";
import { BookContext } from "./bookcontest";

const Book = () => {
  const [book, setBook] = useState("");

  const { books, addBook, deleteBook } =
    useContext(BookContext);

  const Library = (e) => {
    e.preventDefault();

    addBook(book);
    setBook("");
  };

  return (
    <div>
      <h2>Book Library</h2>

      <form onSubmit={Library}>
        <input
          type="text"
          placeholder="Enter book"
          value={book}
          onChange={(e) => setBook(e.target.value)}
        />

        <button type="submit">Add</button>
      </form>

      <ul>
        {books.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => deleteBook(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Book;