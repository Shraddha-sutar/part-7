// src/contexts/BlogsContext.jsx
import { createContext, useContext, useState } from "react";

const BlogsContext = createContext();

export const BlogsProvider = ({ children }) => {
  const [blogs, setBlogs] = useState([
    { id: 1, title: "React Patterns", author: "Matti Luukkainen", url: "https://reactpatterns.com", likes: 5, comments: ["Great!", "Loved it"] },
    { id: 2, title: "JavaScript Basics", author: "Shraddha", url: "https://js.com", likes: 3, comments: ["Very helpful"] },
    { id: 3, title: "Web Dev Notes", author: "Alice", url: "https://webdev.com", likes: 7, comments: [] },
    { id: 4, title: "Daily Coding Diary", author: "Bob", url: "https://codingdiary.com", likes: 2, comments: ["Interesting"] }
  ]);

  const addBlog = (blog) => setBlogs(prev => [...prev, blog]);

  return (
    <BlogsContext.Provider value={{ blogs, addBlog }}>
      {children}
    </BlogsContext.Provider>
  );
};

export const useBlogs = () => useContext(BlogsContext);
