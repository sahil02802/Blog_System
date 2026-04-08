import mongoose from "mongoose";
import Post from "../models/Post.js";
import asyncHandler from "../middleware/asyncHandler.js";
import { cloudinary, isCloudinaryConfigured } from "../config/cloudinary.js";

const uploadImageToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "blog-posts",
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          reject(error);
          return;
        }

        resolve(result.secure_url);
      },
    );

    uploadStream.end(fileBuffer);
  });
};

const resolveImageUrl = async (req) => {
  const bodyImage =
    typeof req.body.image === "string" ? req.body.image.trim() : "";

  if (!req.file) {
    return bodyImage;
  }

  if (!isCloudinaryConfigured()) {
    throw new Error("Cloudinary is not configured for file upload");
  }

  return uploadImageToCloudinary(req.file.buffer);
};

const createPost = asyncHandler(async (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    res.status(400);
    throw new Error("Title and content are required");
  }

  const imageUrl = await resolveImageUrl(req);

  const post = await Post.create({
    title: title.trim(),
    content: content.trim(),
    image: imageUrl,
    author: req.user._id,
  });

  const populatedPost = await Post.findById(post._id).populate(
    "author",
    "name email",
  );

  res.status(201).json({
    success: true,
    data: populatedPost,
  });
});

const getPosts = asyncHandler(async (req, res) => {
  const { search } = req.query;
  const filter = {};

  if (search) {
    filter.title = { $regex: search, $options: "i" };
  }

  const posts = await Post.find(filter)
    .populate("author", "name email")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: posts.length,
    data: posts,
  });
});

const getPostById = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.status(400);
    throw new Error("Invalid post id");
  }

  const post = await Post.findById(req.params.id).populate(
    "author",
    "name email",
  );

  if (!post) {
    res.status(404);
    throw new Error("Post not found");
  }

  res.status(200).json({
    success: true,
    data: post,
  });
});

const updatePost = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.status(400);
    throw new Error("Invalid post id");
  }

  const post = await Post.findById(req.params.id);

  if (!post) {
    res.status(404);
    throw new Error("Post not found");
  }

  if (post.author.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Not authorized to update this post");
  }

  const { title, content } = req.body;

  if (title !== undefined) {
    post.title = title.trim();
  }

  if (content !== undefined) {
    post.content = content.trim();
  }

  if (req.file || req.body.image !== undefined) {
    post.image = await resolveImageUrl(req);
  }

  const updatedPost = await post.save();
  const populatedPost = await Post.findById(updatedPost._id).populate(
    "author",
    "name email",
  );

  res.status(200).json({
    success: true,
    data: populatedPost,
  });
});

const deletePost = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.status(400);
    throw new Error("Invalid post id");
  }

  const post = await Post.findById(req.params.id);

  if (!post) {
    res.status(404);
    throw new Error("Post not found");
  }

  if (post.author.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Not authorized to delete this post");
  }

  await Post.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: "Post deleted successfully",
  });
});

export { createPost, getPosts, getPostById, updatePost, deletePost };
