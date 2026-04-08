import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { data } = await api.post("/auth/login", form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto flex w-full max-w-5xl px-4 py-14 sm:px-6">
      <section className="grid w-full gap-6 md:grid-cols-[1.1fr_1fr]">
        <div className="panel-glass reveal hidden rounded-3xl p-8 md:block">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">
            Welcome Back
          </p>
          <h2 className="mt-3 text-4xl font-black leading-tight text-slate-900">
            Write. Publish. Repeat.
          </h2>
          <p className="mt-3 text-slate-600">
            Access your dashboard and continue building your publishing
            momentum.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="panel-glass reveal w-full space-y-4 rounded-3xl p-6 sm:p-8"
        >
          <h1 className="text-3xl font-black text-slate-900">Welcome back</h1>
          <p className="text-sm text-slate-600">
            Sign in to continue writing and managing posts.
          </p>

          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full rounded-xl border border-indigo-100 bg-white/90 px-3 py-3 outline-none ring-2 ring-transparent transition focus:ring-sky-300"
            required
          />

          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full rounded-xl border border-indigo-100 bg-white/90 px-3 py-3 outline-none ring-2 ring-transparent transition focus:ring-sky-300"
            required
          />

          {error && (
            <p className="text-sm font-semibold text-rose-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-slate-900 to-indigo-800 px-4 py-3 font-bold text-white shadow-lg transition hover:brightness-110 disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Login"}
          </button>

          <p className="text-sm text-slate-600">
            New here?{" "}
            <Link to="/signup" className="font-bold text-teal-700">
              Create an account
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}

export default Login;
