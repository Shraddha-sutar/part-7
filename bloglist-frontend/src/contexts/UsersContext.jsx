// src/contexts/UsersContext.jsx
import { createContext, useContext, useState } from "react";

// Create the context
export const UsersContext = createContext();

// Named export: UsersProvider
export const UsersProvider = ({ children }) => {
  // Initial users data
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Matti Luukkainen",
      blogs: [
        { id: 101, title: "React Patterns", url: "https://reactpatterns.com" },
        { id: 102, title: "Functional Programming", url: "https://fp.com" },
        { id: 103, title: "Deep Dive to Redux", url: "https://redux.com" },
        { id: 104, title: "Frontend Architecture", url: "https://frontend.com" }
      ]
    },
    {
      id: 2,
      name: "Shraddha",
      blogs: [
        { id: 201, title: "JavaScript Basics", url: "https://js.com" },
        { id: 202, title: "React Beginner Guide", url: "https://reactguide.com" },
        { id: 203, title: "Web Dev Notes", url: "https://webdev.com" },
        { id: 204, title: "Daily Coding Diary", url: "https://codingdiary.com" }
      ]
    },
    {
      id: 3,
      name: "Raj Patil",
      blogs: [
        { id: 301, title: "Node.js Basics", url: "https://nodejs.com" },
        { id: 302, title: "Express Routing", url: "https://expressjs.com" },
        { id: 303, title: "MongoDB Intro", url: "https://mongodb.com" },
        { id: 304, title: "Async Await Explained", url: "https://async.com" }
      ]
    },
    {
      id: 4,
      name: "Pooja Deshmukh",
      blogs: [
        { id: 401, title: "HTML Tags Guide", url: "https://html.com" },
        { id: 402, title: "CSS Flexbox", url: "https://cssflex.com" },
        { id: 403, title: "CSS Grid Layout", url: "https://cssgrid.com" },
        { id: 404, title: "JavaScript Basics", url: "https://jsbasics.com" }
      ]
    }
  ]);

  // Add a new user
  const addUser = (user) => {
    setUsers(prev => [...prev, user]);
  };

  // Add a new blog to a user
  const addBlogToUser = (authorName, blog) => {
    setUsers(prev =>
      prev.map(user =>
        user.name === authorName
          ? { ...user, blogs: [...user.blogs, blog] }
          : user
      )
    );
  };

  return (
    <UsersContext.Provider value={{ users, addUser, addBlogToUser }}>
      {children}
    </UsersContext.Provider>
  );
};

// Custom hook
export const useUsers = () => useContext(UsersContext);
