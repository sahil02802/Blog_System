import { Link } from "react-router-dom";

function Footer() {
  const year = new Date().getFullYear();

  const handleFooterNavigate = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 px-3 pb-4 sm:px-5">
      <div className="panel-glass reveal mx-auto grid w-full max-w-6xl gap-6 rounded-2xl p-6 md:grid-cols-[1.3fr_1fr_1fr]">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-gradient-to-br from-sky-500 to-teal-500 px-2 py-1 text-xs font-bold text-white shadow-md">
              PL
            </span>
            <p className="text-lg font-black text-slate-900">Postly</p>
          </div>
          <p className="max-w-md text-sm text-slate-600">
            A modern publishing space for thoughtful stories, clean reading, and
            effortless post management.
          </p>
        </div>

        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-sky-700">
            Navigation
          </p>
          <div className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
            <Link
              to="/"
              onClick={handleFooterNavigate}
              className="transition hover:text-sky-600"
            >
              Home
            </Link>
            <Link
              to="/create-post"
              onClick={handleFooterNavigate}
              className="transition hover:text-sky-600"
            >
              Create Post
            </Link>
            <Link
              to="/login"
              onClick={handleFooterNavigate}
              className="transition hover:text-sky-600"
            >
              Login
            </Link>
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-sky-700">
            Build Stack
          </p>
          <div className="flex flex-wrap gap-2 text-xs font-bold text-slate-700">
            <span className="rounded-lg border border-slate-300 bg-white/80 px-2 py-1">
              React
            </span>
            <span className="rounded-lg border border-slate-300 bg-white/80 px-2 py-1">
              Vite
            </span>
            <span className="rounded-lg border border-slate-300 bg-white/80 px-2 py-1">
              Node.js
            </span>
            <span className="rounded-lg border border-slate-300 bg-white/80 px-2 py-1">
              MongoDB
            </span>
          </div>
        </div>

        <div className="md:col-span-3 mt-2 border-t border-slate-200 pt-4 text-xs font-semibold text-slate-500">
          © {year} Postly. Crafted with clarity and performance.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
