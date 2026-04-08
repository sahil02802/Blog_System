import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const DRAFT_KEY = "postly-create-draft";

function CreatePost() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", content: "", image: "" });
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [draftNotice, setDraftNotice] = useState("");

  useEffect(() => {
    const rawDraft = localStorage.getItem(DRAFT_KEY);

    if (!rawDraft) {
      return;
    }

    try {
      const parsedDraft = JSON.parse(rawDraft);

      if (parsedDraft?.form) {
        setForm(parsedDraft.form);
        setDraftNotice("Draft restored from previous session.");
      }
    } catch {
      localStorage.removeItem(DRAFT_KEY);
    }
  }, []);

  useEffect(() => {
    const isEmptyDraft =
      !form.title.trim() && !form.content.trim() && !form.image.trim();

    if (isEmptyDraft) {
      localStorage.removeItem(DRAFT_KEY);
      return;
    }

    localStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({
        form,
        savedAt: Date.now(),
      }),
    );
  }, [form]);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0] || null;
    setImageFile(selectedFile);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("content", form.content);

      if (form.image.trim()) {
        formData.append("image", form.image.trim());
      }

      if (imageFile) {
        formData.append("image", imageFile);
      }

      await api.post("/posts", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      localStorage.removeItem(DRAFT_KEY);

      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
      <form
        onSubmit={handleSubmit}
        className="panel-glass reveal-soft space-y-5 rounded-3xl p-6 sm:p-8"
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700">
            Compose
          </p>
          <h1 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
            Create a new post
          </h1>
        </div>

        {draftNotice && (
          <p className="rounded-xl border border-teal-200 bg-teal-50 px-3 py-2 text-sm font-semibold text-teal-700">
            {draftNotice}
          </p>
        )}

        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Post title"
          className="w-full rounded-xl border border-indigo-100 bg-white/90 px-4 py-3 outline-none ring-2 ring-transparent transition focus:ring-teal-300"
          required
        />

        <textarea
          name="content"
          value={form.content}
          onChange={handleChange}
          placeholder="Write your post content"
          rows={8}
          className="w-full rounded-xl border border-indigo-100 bg-white/90 px-4 py-3 outline-none ring-2 ring-transparent transition focus:ring-teal-300"
          required
        />

        <input
          name="image"
          value={form.image}
          onChange={handleChange}
          placeholder="Optional image URL"
          className="w-full rounded-xl border border-indigo-100 bg-white/90 px-4 py-3 outline-none ring-2 ring-transparent transition focus:ring-teal-300"
        />

        <div className="rounded-2xl border border-dashed border-teal-200 bg-teal-50/50 p-4">
          <label
            htmlFor="image-upload"
            className="block text-sm font-semibold text-slate-700"
          >
            Or upload image file
          </label>
          <input
            id="image-upload"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700"
          />
          <p className="text-xs text-slate-500">
            If both URL and file are provided, uploaded file is used.
          </p>
        </div>

        {error && (
          <p className="text-sm font-semibold text-rose-600">{error}</p>
        )}

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 px-6 py-3 font-bold text-white shadow-lg transition hover:brightness-105 disabled:opacity-60"
          >
            {loading ? "Publishing..." : "Publish post"}
          </button>
          <button
            type="button"
            onClick={() => {
              setForm({ title: "", content: "", image: "" });
              setImageFile(null);
              setDraftNotice("");
              localStorage.removeItem(DRAFT_KEY);
            }}
            className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-bold text-slate-700 transition hover:bg-slate-100"
          >
            Clear draft
          </button>
        </div>
      </form>
    </main>
  );
}

export default CreatePost;
