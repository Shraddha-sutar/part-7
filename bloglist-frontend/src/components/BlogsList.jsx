import React from "react";
import { useBlogs } from "../contexts/BlogsContext";
import { Link } from "react-router-dom";

const BlogsList = () => {
  const { blogs } = useBlogs() || { blogs: [] };  // <- safe fallback

  return (
    <div style={{ padding: "20px" }}>
      <h1>Blogs</h1>
      {blogs.map(blog => (
        <div key={blog.id}>
          <h2>
            <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
          </h2>
          <p>Likes: {blog.likes} | Added by: {blog.author}</p>
          {blog.comments && blog.comments.length > 0 && (
            <ul>
              {blog.comments.map((c, i) => <li key={i}>{c}</li>)}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
};

export default BlogsList;
