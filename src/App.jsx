import React from "react";
import Grandchild from "./Grandchild";
import Child from "./Child";
import UserContext from "./Usercontext";
import { UserProvider } from "./Usercontext";
import Book from "./classwork/book";
import { BookProvider } from "./classwork/bookcontest";

const App = () => {
  return (
    <div>
    <UserProvider>
      <Child />
    </UserProvider>
    <BookProvider>
        <Book />
    </BookProvider>
    </div>
  );
};

export default App;
