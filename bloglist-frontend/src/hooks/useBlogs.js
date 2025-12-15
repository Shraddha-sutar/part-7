import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import blogsService from '../services/blogs'

// GET Blogs
export const useBlogs = () => {
  return useQuery({
    queryKey: ['blogs'],
    queryFn: blogsService.getAll
  })
}

// CREATE Blog
export const useCreateBlog = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: blogsService.create,
    onSuccess: () => queryClient.invalidateQueries(['blogs'])
  })
}

// LIKE Blog
export const useLikeBlog = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ blog }) =>
      blogsService.update(blog.id, { ...blog, likes: blog.likes + 1 }),
    onSuccess: () => queryClient.invalidateQueries(['blogs'])
  })
}

// DELETE Blog
export const useDeleteBlog = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: blogsService.remove,
    onSuccess: () => queryClient.invalidateQueries(['blogs'])
  })
}

// ADD COMMENT  ✅ THIS MUST EXIST
export const useAddComment = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, comment }) =>
      blogsService.addComment(id, comment),
    onSuccess: () => queryClient.invalidateQueries(['blogs'])
  })
}
