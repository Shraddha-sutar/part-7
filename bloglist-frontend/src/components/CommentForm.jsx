import { useState } from 'react'
import { useAddComment } from '../hooks/useBlogs'

const CommentForm = ({ blogId }) => {
  const [comment, setComment] = useState('')
  const addCommentMutation = useAddComment()

  const handleSubmit = (e) => {
    e.preventDefault()
    addCommentMutation.mutate({ id: blogId, comment })
    setComment('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Write comment"
      />
      <button type="submit">Add Comment</button>
    </form>
  )
}

export default CommentForm
