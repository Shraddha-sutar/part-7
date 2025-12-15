// src/App.jsx
import React from 'react'
import { Routes, Route } from 'react-router-dom'
import UsersList from './components/UsersList'
import UserView from './components/UserView'
import BlogsList from './components/BlogsList'
import SingleUser from "./components/SingleUser"
import NavBar from "./components/NavBar"
import LoginForm from './components/LoginForm'
import BlogView from './components/BlogView'
import BlogForm from './components/BlogForm'
import { UsersProvider } from "./contexts/UsersContext"
import SingleBlog from "./components/SingleBlog"

const App = () => {
  return (
    <>
      <NavBar />
      <Routes>
        {/*<Route path="/" element={<BlogsList />} />
         <Route path="/blogs" element={<BlogsList />} />   */}
      
        <Route path="/create" element={<BlogForm />} />

        <Route path="/users" element={<UsersList />} />

        {/* Single User Page */}
        <Route path="/users" element={<UserView />} />
        <Route path="/users/:id" element={<SingleUser />} />
        {/* Single Blog Page */}
        <Route path="/users/:id" element={<SingleBlog />} />
        <Route path="/blogs/:id" element={<BlogView />} />
      
        <Route path="/" element={<LoginForm />} />
      </Routes>
    </>
  )
}

export default App
