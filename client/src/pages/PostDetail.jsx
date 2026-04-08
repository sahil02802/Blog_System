import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [actionLoading, setActionLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    content: "",
    image: "",
  });

  const currentUser = JSON.parse(localStorage.getItem("user") || "null");
  const token = localStorage.getItem("token");
  const authorId = post?.author?._id || post?.author;
  const isAuthor = Boolean(
    currentUser && authorId && currentUser.id === authorId,
  );

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const { data } = await api.get(`/posts/${id}`);
        setPost(data.data);
        setEditForm({
          title: data.data.title || "",
          content: data.data.content || "",
          image: data.data.image || "",
        });
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load post");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  if (loading) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-10 text-slate-600 sm:px-6">
        Loading post...
      </main>
    );
  }

  if (error) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-10 font-semibold text-rose-600 sm:px-6">
        {error}
      </main>
    );
  }

  if (!post) {
    return null;
  }

  const handleEditChange = (event) => {
    setEditForm((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const handleEditFileChange = (event) => {
    const selectedFile = event.target.files?.[0] || null;
    setImageFile(selectedFile);
  };

  const handleUpdatePost = async (event) => {
    event.preventDefault();

    if (!token) {
      navigate("/login");
      return;
    }

    setActionError("");
    setActionLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", editForm.title);
      formData.append("content", editForm.content);
      formData.append("image", editForm.image);

      if (imageFile) {
        formData.append("image", imageFile);
      }

      const { data } = await api.put(`/posts/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setPost(data.data);
      setIsEditing(false);
      setImageFile(null);
    } catch (err) {
      setActionError(err.response?.data?.message || "Failed to update post");
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeletePost = async () => {
    if (!token) {
      navigate("/login");
      return;
    }

    const confirmed = window.confirm("Delete this post permanently?");

    if (!confirmed) {
      return;
    }

    setActionError("");
    setActionLoading(true);

    try {
      await api.delete(`/posts/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      navigate("/");
    } catch (err) {
      setActionError(err.response?.data?.message || "Failed to delete post");
      setActionLoading(false);
    }
  };

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
      <article className="panel-glass reveal-soft overflow-hidden rounded-3xl">
        <img
          src={
            post.image ||
            "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1600&q=80"
          }
          alt={post.title}
          className="h-72 w-full object-cover sm:h-[28rem]"
        />

        <div className="space-y-4 p-6 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
            {new Date(post.createdAt).toLocaleDateString()}
          </p>
          <p className="text-sm font-semibold text-slate-700">
            By {post.author?.name || "Unknown author"}
          </p>
          <h1 className="text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
            {post.title}
          </h1>
          <p className="whitespace-pre-line text-base leading-8 text-slate-700">
            {post.content}
          </p>

          {isAuthor && (
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsEditing((prev) => !prev);
                  setActionError("");
                }}
                className="rounded-xl bg-gradient-to-r from-slate-900 to-indigo-800 px-4 py-2 text-sm font-bold text-white"
              >
                {isEditing ? "Cancel Edit" : "Edit Post"}
              </button>
              <button
                type="button"
                onClick={handleDeletePost}
                disabled={actionLoading}
                className="rounded-xl bg-gradient-to-r from-rose-500 to-red-500 px-4 py-2 text-sm font-bold text-white disabled:opacity-60"
              >
                {actionLoading ? "Working..." : "Delete Post"}
              </button>
            </div>
          )}

          {actionError && (
            <p className="text-sm font-semibold text-rose-600">{actionError}</p>
          )}

          {isEditing && isAuthor && (
            <form
              onSubmit={handleUpdatePost}
              className="reveal space-y-4 rounded-2xl border border-slate-200 bg-white/75 p-5"
            >
              <h2 className="text-xl font-black text-slate-900">Edit post</h2>

              <input
                name="title"
                value={editForm.title}
                onChange={handleEditChange}
                className="w-full rounded-xl border border-indigo-100 bg-white px-4 py-3 outline-none ring-2 ring-transparent transition focus:ring-teal-300"
                required
              />

              <textarea
                name="content"
                rows={7}
                value={editForm.content}
                onChange={handleEditChange}
                className="w-full rounded-xl border border-indigo-100 bg-white px-4 py-3 outline-none ring-2 ring-transparent transition focus:ring-teal-300"
                required
              />

              <input
                name="image"
                value={editForm.image}
                onChange={handleEditChange}
                placeholder="Optional image URL"
                className="w-full rounded-xl border border-indigo-100 bg-white px-4 py-3 outline-none ring-2 ring-transparent transition focus:ring-teal-300"
              />

              <input
                type="file"
                accept="image/*"
                onChange={handleEditFileChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700"
              />

              <p className="text-xs text-slate-500">
                Uploading a file overrides the image URL for this update.
              </p>

              <button
                type="submit"
                disabled={actionLoading}
                className="rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 px-4 py-2 text-sm font-bold text-white shadow-lg disabled:opacity-60"
              >
                {actionLoading ? "Saving..." : "Save Changes"}
              </button>
            </form>
          )}
        </div>
      </article>
    </main>
  );
}

export default PostDetail;
