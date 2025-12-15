import { useState } from "react";

import { useUsers } from "../contexts/UsersContext";

const AddUserForm = () => {
  const { addUser } = useUsers();
  const [name, setName] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();

    const newUser = {
      id: Date.now(),
      name,
      blogs: []
    };

    addUser(newUser);
    setName("");
  };

  return (
    <form onSubmit={handleAdd} style={{ marginTop: "20px" }}>
      <input
        type="text"
        value={name}
        placeholder="Enter user name"
        onChange={(e) => setName(e.target.value)}
        style={{ padding: "5px" }}
      />
      <button type="submit" style={{ marginLeft: "10px" }}>
        Add User
      </button>
    </form>
  );
};

export default AddUserForm;
