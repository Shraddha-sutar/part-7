import { useParams } from "react-router-dom";
import { useUsers } from "../contexts/UsersContext";

const UserView = () => {
  const { id } = useParams();
  const { users } = useUsers();

  const user = users.find(u => u.id === Number(id));

  if (!user) return <h2>User not found</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{user.name}</h1>

      <h2 style={{ marginTop: "20px" }}>Blogs</h2>
      <ul>
        {user.blogs.map(blog => (
          <li key={blog.id} style={{ marginBottom: "8px" }}>
            <strong>{blog.title}</strong>  
            <br />
            <a href={blog.url} target="_blank" rel="noopener noreferrer">
              {blog.url}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserView;
