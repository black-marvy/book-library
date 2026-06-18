import React, { createContext } from "react";
import Grandchild from "./Grandchild";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const student = { name: "Ebuka", path: "web developent" };
  const teacher = { name: "Samuel", path: "Backend" };
  return (
    <UserContext.Provider value={{ student, teacher }}>
      {children}
    </UserContext.Provider>
  );
};
export default UserContext;
