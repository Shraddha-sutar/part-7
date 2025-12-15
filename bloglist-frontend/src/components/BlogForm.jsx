import { useCreateBlog } from '../hooks/useBlogs'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUsers } from "../contexts/UsersContext"

const BlogForm = () => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const createBlog = useCreateBlog()
  const navigate = useNavigate()

  const { addBlogToUser } = useUsers()

  const handleSubmit = (e) => {
    e.preventDefault()

    const newBlog = { title, author, url }

    // Add blog in backend (react-query)
    createBlog.mutate(newBlog)

    // Add blog inside user list
    addBlogToUser(author, newBlog)

    navigate('/blogs')
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create New Blog</h2>

      <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <input placeholder="Author" value={author} onChange={e => setAuthor(e.target.value)} />
      <input placeholder="URL" value={url} onChange={e => setUrl(e.target.value)} />

      <button type="submit">Create</button>
    </form>
  )
}

export default BlogForm
