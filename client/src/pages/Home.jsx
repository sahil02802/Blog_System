import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import PostCard from "../components/PostCard";

function Home({ searchTerm, onSearchChange }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("all");

  const currentUser = JSON.parse(localStorage.getItem("user") || "null");
  const currentUserId = currentUser?.id;

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm.trim());
    }, 350);

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  useEffect(() => {
    const fetchPosts = async () => {
      if (loading) {
        setLoading(true);
      } else {
        setIsSearching(true);
      }

      setError("");

      try {
        const { data } = await api.get("/posts", {
          params: debouncedSearchTerm ? { search: debouncedSearchTerm } : {},
        });

        setPosts(data.data || []);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load posts");
      } finally {
        setLoading(false);
        setIsSearching(false);
      }
    };

    fetchPosts();
  }, [debouncedSearchTerm]);

  const visiblePosts =
    viewMode === "mine" && currentUserId
      ? posts.filter((post) => {
          const authorId = post.author?._id || post.author;
          return authorId === currentUserId;
        })
      : posts;

  const uniqueAuthors = new Set(
    posts.map((post) => post.author?._id || post.author).filter(Boolean),
  ).size;

  const latestPostDate = posts[0]?.createdAt
    ? new Date(posts[0].createdAt).toLocaleDateString()
    : "-";

  const handleExploreAll = () => {
    setViewMode("all");

    if (typeof onSearchChange === "function") {
      onSearchChange("");
    }

    const postsSection = document.getElementById("posts-feed");

    if (postsSection) {
      postsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
      <section className="panel-glass reveal-soft relative mb-8 overflow-hidden rounded-3xl p-8 sm:p-10">
        <div className="pointer-events-none absolute -right-12 -top-10 h-40 w-40 rounded-full bg-gradient-to-br from-sky-300/70 to-cyan-200/20 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 left-20 h-36 w-36 rounded-full bg-gradient-to-br from-amber-200/70 to-orange-100/20 blur-2xl" />

        <div className="grid items-end gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-700">
              Editorial Feed
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-black leading-tight text-slate-900 sm:text-5xl">
              Fresh ideas, clear writing,
              <span className="bg-gradient-to-r from-sky-500 to-teal-500 bg-clip-text text-transparent">
                {" "}
                real perspective
              </span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
              Browse thoughtful posts, discover creators, and publish your next
              story in seconds.
            </p>
          </div>

          <div className="space-y-3">
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                Feed Snapshot
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-700">
                {posts.length} posts • {uniqueAuthors} authors • Updated{" "}
                {latestPostDate}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                to="/create-post"
                className="rounded-xl bg-gradient-to-r from-sky-500 to-teal-500 px-4 py-2.5 text-sm font-bold text-white shadow transition hover:brightness-105"
              >
                Write a Post
              </Link>
              <button
                type="button"
                onClick={handleExploreAll}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
              >
                Explore All
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="posts-feed">
        {debouncedSearchTerm && (
          <p className="reveal mb-4 text-sm font-semibold text-slate-600">
            Searching for: "{debouncedSearchTerm}"
          </p>
        )}

        {currentUserId && !loading && !error && (
          <div className="reveal mb-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setViewMode("all")}
              className={`rounded-xl px-4 py-2 text-sm font-bold transition ${viewMode === "all" ? "bg-slate-900 text-white shadow" : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"}`}
            >
              All Posts ({posts.length})
            </button>
            <button
              type="button"
              onClick={() => setViewMode("mine")}
              className={`rounded-xl px-4 py-2 text-sm font-bold transition ${viewMode === "mine" ? "bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow" : "border border-teal-200 bg-white text-teal-700 hover:bg-teal-50"}`}
            >
              My Posts (
              {
                posts.filter(
                  (post) => (post.author?._id || post.author) === currentUserId,
                ).length
              }
              )
            </button>
          </div>
        )}

        {loading && <p className="reveal text-slate-600">Loading posts...</p>}
        {isSearching && !loading && (
          <p className="reveal mb-4 text-sm text-slate-500">
            Updating results...
          </p>
        )}
        {error && <p className="reveal font-semibold text-rose-600">{error}</p>}

        {!loading && !error && (
          <>
            {visiblePosts.length === 0 ? (
              <div className="panel-glass reveal rounded-2xl p-8 text-center text-slate-600">
                {viewMode === "mine"
                  ? "You have not published any posts yet."
                  : "No posts found for this search."}
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {visiblePosts.map((post, index) => (
                  <PostCard key={post._id} post={post} index={index} />
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}

export default Home;
