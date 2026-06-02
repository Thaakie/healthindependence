import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const navItems = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/records/new", label: "Tambah Data" },
  { to: "/history", label: "Riwayat" },
];

function AppShell() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <header className="glass-card flex flex-col gap-5 p-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">Health Independence</p>
            <h1 className="mt-2 text-2xl font-semibold text-slate-900">Personal Health Monitoring System</h1>
            <p className="mt-2 text-sm text-slate-500">
              Pantau kesehatan harian secara mandiri dengan dashboard yang ringkas dan mudah dibaca.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="rounded-2xl bg-sky-50 px-4 py-3 text-sm text-sky-900">
              <p className="font-semibold">{user?.name}</p>
              <p className="text-sky-700">{user?.email}</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700"
            >
              Logout
            </button>
          </div>
        </header>

        <nav className="flex flex-wrap gap-3">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? "bg-sky-600 text-white shadow-lg shadow-sky-200"
                    : "glass-card text-slate-600 hover:text-sky-700"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AppShell;
