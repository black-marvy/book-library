import React, { useContext } from "react";
import UserContext from "./Usercontext";
import { UserProvider } from "./Usercontext";

const Grandchild = () => {
  const { student, teacher } = useContext(UserContext);
  return (
    <div>
      <h1>{student.name}</h1>
      <h2>{teacher.path}</h2>
    </div>
  );
};

export default Grandchild;
