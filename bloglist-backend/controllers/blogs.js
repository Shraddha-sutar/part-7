const blogsRouter = require('express').Router()
const Blog = require('../models/blog')
const User = require('../models/user')
const userExtractor = require('../utils/middleware').userExtractor

// -----------------------------
// GET ALL BLOGS
// -----------------------------
blogsRouter.get('/', async (req, res) => {
  const blogs = await Blog.find({}).populate('user', { username: 1, name: 1 })
  res.json(blogs)
})

// -----------------------------
// CREATE NEW BLOG
// -----------------------------
blogsRouter.post('/', userExtractor, async (req, res) => {
  const user = await User.findById(req.user.id)

  const blog = new Blog({
    title: req.body.title,
    author: req.body.author,
    url: req.body.url,
    likes: req.body.likes || 0,
    user: user._id
  })

  const savedBlog = await blog.save()

  user.blogs = user.blogs.concat(savedBlog._id)
  await user.save()

  const populated = await savedBlog.populate('user', { username: 1, name: 1 })

  res.status(201).json(populated)
})

// -----------------------------
// UPDATE BLOG (LIKES + DETAILS)
// -----------------------------
blogsRouter.put('/:id', async (req, res) => {
  const updated = await Blog.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  ).populate('user', { username: 1, name: 1 })

  res.json(updated)
})

// -----------------------------
// DELETE BLOG
// -----------------------------
blogsRouter.delete('/:id', userExtractor, async (req, res) => {
  const blog = await Blog.findById(req.params.id)
  if (!blog) return res.status(404).end()

  if (blog.user.toString() !== req.user.id.toString()) {
    return res.status(401).json({ error: 'only creator can delete blog' })
  }

  await Blog.findByIdAndRemove(req.params.id)

  const user = await User.findById(req.user.id)
  user.blogs = user.blogs.filter(b => b.toString() !== req.params.id)
  await user.save()

  res.status(204).end()
})

// -----------------------------
// ADD COMMENTS
// -----------------------------
blogsRouter.post('/:id/comments', async (req, res) => {
  const { comment } = req.body

  const blog = await Blog.findById(req.params.id)
  if (!blog) return res.status(404).end()

  blog.comments = blog.comments.concat(comment)
  const saved = await blog.save()

  res.status(201).json(saved)
})

module.exports = blogsRouter
