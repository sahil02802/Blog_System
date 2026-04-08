import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";

function Navbar({ searchTerm, onSearchChange, theme, onThemeToggle }) {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");

  const handleSearchInput = (event) => {
    onSearchChange(event.target.value);

    if (location.pathname !== "/") {
      navigate("/");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-30 px-3 pt-3 sm:px-5">
      <nav className="panel-glass reveal mx-auto flex w-full max-w-6xl items-center justify-between rounded-2xl px-4 py-3 sm:px-6">
        <Link to="/" className="group flex items-center gap-2 text-slate-900">
          <span className="rounded-lg bg-gradient-to-br from-sky-500 to-teal-500 px-2 py-1 text-sm font-bold text-white shadow-md">
            PL
          </span>
          <span className="text-xl font-black tracking-tight transition group-hover:tracking-normal">
            Postly
          </span>
        </Link>

        <div className="hidden flex-1 px-4 md:block">
          <input
            type="search"
            value={searchTerm}
            onChange={handleSearchInput}
            placeholder="Search posts by title..."
            className="w-full rounded-xl border border-indigo-100 bg-white/80 px-4 py-2 text-sm text-slate-700 outline-none ring-2 ring-transparent transition placeholder:text-slate-400 focus:ring-sky-300"
          />
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onThemeToggle}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-pressed={theme === "dark"}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>

          <NavLink
            to="/"
            className={({ isActive }) =>
              `rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive ? "bg-slate-900 text-white shadow-md" : "text-slate-700 hover:bg-white"}`
            }
          >
            Home
          </NavLink>

          {token ? (
            <>
              <NavLink
                to="/create-post"
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive ? "bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-md" : "text-teal-700 hover:bg-teal-50"}`
                }
              >
                Create
              </NavLink>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive ? "bg-slate-900 text-white shadow-md" : "text-slate-700 hover:bg-white"}`
                }
              >
                Login
              </NavLink>
              <NavLink
                to="/signup"
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive ? "bg-amber-400 text-slate-900 shadow-md" : "text-amber-700 hover:bg-amber-50"}`
                }
              >
                Signup
              </NavLink>
            </>
          )}
        </div>
      </nav>

      <div className="panel-glass mx-auto mt-2 max-w-6xl rounded-2xl border px-4 py-3 md:hidden">
        <div className="mx-auto w-full max-w-5xl">
          <input
            type="search"
            value={searchTerm}
            onChange={handleSearchInput}
            placeholder="Search posts by title..."
            className="w-full rounded-xl border border-indigo-100 bg-white/80 px-4 py-2 text-sm text-slate-700 outline-none ring-2 ring-transparent transition placeholder:text-slate-400 focus:ring-sky-300"
          />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
