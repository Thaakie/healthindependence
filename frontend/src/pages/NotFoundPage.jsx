import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="glass-card max-w-lg p-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">404</p>
        <h1 className="mt-4 text-3xl font-semibold text-slate-900">Halaman tidak ditemukan</h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          Rute yang Anda buka tidak tersedia. Kembali ke dashboard untuk melanjutkan pemantauan kesehatan.
        </p>
        <Link
          to="/dashboard"
          className="mt-8 inline-flex rounded-2xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
        >
          Kembali ke Dashboard
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
