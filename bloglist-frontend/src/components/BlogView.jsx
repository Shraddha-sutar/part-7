import React from "react";
import { useParams } from "react-router-dom";
import { useUsers } from "../contexts/UsersContext";

const BlogView = () => {
  const { id } = useParams();
  const { users } = useUsers();

  let blog;
  let author;

  for (const user of users) {
    const found = user.blogs.find(b => b.id === Number(id));
    if (found) {
      blog = found;
      author = user.name;
      break;
    }
  }

  if (!blog) return <div>Blog not found</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{blog.title}</h1>

      <p><strong>URL:</strong> <a href={blog.url} target="_blank">{blog.url}</a></p>
      <p><strong>Added by:</strong> {author}</p>
      <p><strong>Likes:</strong> {blog.likes || 0}</p>

      <h3>Comments</h3>
      <ul>
        {blog.comments?.length
          ? blog.comments.map((c, i) => <li key={i}>{c}</li>)
          : <li>No comments yet</li>
        }
      </ul>
    </div>
  );
};

export default BlogView;
