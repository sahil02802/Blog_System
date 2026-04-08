import Blog from "../models/Blog.js";
import asyncHandler from "../middleware/asyncHandler.js";

const getBlogs = asyncHandler(async (req, res) => {
  const blogs = await Blog.find().sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: blogs.length,
    data: blogs,
  });
});

const getBlogById = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);

  if (!blog) {
    res.status(404);
    throw new Error("Blog post not found");
  }

  res.status(200).json({
    success: true,
    data: blog,
  });
});

const createBlog = asyncHandler(async (req, res) => {
  const { title, content, author } = req.body;

  const blog = await Blog.create({ title, content, author });

  res.status(201).json({
    success: true,
    data: blog,
  });
});

const updateBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!blog) {
    res.status(404);
    throw new Error("Blog post not found");
  }

  res.status(200).json({
    success: true,
    data: blog,
  });
});

const deleteBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findByIdAndDelete(req.params.id);

  if (!blog) {
    res.status(404);
    throw new Error("Blog post not found");
  }

  res.status(200).json({
    success: true,
    message: "Blog post deleted successfully",
  });
});

export { getBlogs, getBlogById, createBlog, updateBlog, deleteBlog };
