import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { api } from "../services/api.js";

function LoginPage() {
  const [form, setForm] = useState({ email: "user@mail.com", password: "password" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleChange = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await api.login(form);
      login(response.user);
      navigate(location.state?.from?.pathname || "/dashboard", { replace: true });
    } catch (nextError) {
      setError(nextError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-8">
      <div className="grid w-full max-w-5xl gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="glass-card overflow-hidden p-8 lg:p-10">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">Welcome Back</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight text-slate-900">
              Kelola kesehatan harian dengan dashboard yang jernih dan praktis.
            </h1>
            <p className="mt-5 text-base leading-7 text-slate-500">
              Catat tekanan darah, berat badan, detak jantung, konsumsi air, dan aktivitas harian dalam satu alur
              sederhana.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl bg-sky-50 p-4">
              <p className="text-sm font-semibold text-sky-900">Summary Cards</p>
              <p className="mt-2 text-sm text-sky-700">Lihat status terbaru dengan cepat.</p>
            </div>
            <div className="rounded-3xl bg-emerald-50 p-4">
              <p className="text-sm font-semibold text-emerald-900">Monitoring Charts</p>
              <p className="mt-2 text-sm text-emerald-700">Bandingkan tren harian dan mingguan.</p>
            </div>
            <div className="rounded-3xl bg-indigo-50 p-4">
              <p className="text-sm font-semibold text-indigo-900">History Table</p>
              <p className="mt-2 text-sm text-indigo-700">Simpan semua catatan untuk evaluasi.</p>
            </div>
          </div>
        </section>

        <section className="glass-card p-8 lg:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">Login</p>
          <h2 className="mt-3 text-2xl font-semibold text-slate-900">Masuk ke akun Anda</h2>
          <p className="mt-2 text-sm text-slate-500">
            Gunakan akun dummy: <span className="font-semibold">user@mail.com</span> /{" "}
            <span className="font-semibold">password</span>
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">Email</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                placeholder="user@mail.com"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">Password</span>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                placeholder="password"
              />
            </label>

            {error ? <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p> : null}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-2xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Memproses..." : "Login"}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}

export default LoginPage;
