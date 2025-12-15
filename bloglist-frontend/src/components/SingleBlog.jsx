import { useParams } from "react-router-dom"
import { useBlogs } from "../contexts/BlogsContext"

const SingleBlog = () => {
  const { id } = useParams()
  const { blogs } = useBlogs()

  // Find blog by id
  const blog = blogs.find(b => String(b.id) === id)

  if (!blog) {
    return <div>Blog not found</div>
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>{blog.title}</h2>

      <p>
        <strong>Author:</strong> {blog.author || "Unknown"}
      </p>

      <p>
        <strong>URL:</strong> 
        <a href={blog.url} target="_blank" rel="noreferrer">
          {blog.url}
        </a>
      </p>

      <p>
        <strong>Likes:</strong> {blog.likes || 0}
      </p>

      {/* Individual blog page ready */}
    </div>
  )
}

export default SingleBlog
