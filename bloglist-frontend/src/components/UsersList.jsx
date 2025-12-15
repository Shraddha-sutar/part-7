import React from "react";
import { useUsers } from "../contexts/UsersContext";
import AddUserForm from "./AddUserForm";
import { Link } from "react-router-dom";

const UsersList = () => {
  const { users } = useUsers();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Users</h1>

      <AddUserForm />

      <table style={{ borderCollapse: "collapse", width: "50%", marginTop: "20px" }}>
        <thead>
          <tr style={{ borderBottom: "2px solid black" }}>
            <th>Name</th>
            <th>Blogs</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id} style={{ borderBottom: "1px solid #ccc" }}>
              <td>
                <Link to={`/users/${u.id}`}>{u.name}</Link>
              </td>
              <td>{u.blogs.length}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsersList;
