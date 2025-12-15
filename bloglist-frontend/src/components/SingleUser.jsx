import React from "react";
import { useParams, Link } from "react-router-dom";
import { useUsers } from "../contexts/UsersContext";

const SingleUser = () => {
  const { id } = useParams();
  const { users } = useUsers();

  const user = users.find(u => u.id === Number(id));

  if (!user) return <div>User not found</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{user.name}</h1>

      <h2>Blogs</h2>
      <ul>
        {user.blogs.map(blog => (
          <li key={blog.id}>
            <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SingleUser;
