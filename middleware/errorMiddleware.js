const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

const errorHandler = (err, req, res, next) => {
  if (err.name === "MulterError") {
    res.status(400);
    err.message = "Image upload failed: file is too large or invalid";
  }

  if (err.message === "Only image files are allowed") {
    res.status(400);
  }

  if (err.message === "Cloudinary is not configured for file upload") {
    res.status(500);
  }

  if (err.code === 11000) {
    res.status(409);
    err.message = "Email is already registered";
  }

  if (err.name === "ValidationError") {
    res.status(400);
    err.message = Object.values(err.errors)
      .map((item) => item.message)
      .join(", ");
  }

  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Server Error",
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};

export { notFound, errorHandler };
