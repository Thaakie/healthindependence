import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import HealthChart from "../components/HealthChart.jsx";
import PageHeader from "../components/PageHeader.jsx";
import SectionCard from "../components/SectionCard.jsx";
import SummaryCard from "../components/SummaryCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { api } from "../services/api.js";
import { formatDateTime, formatMetric } from "../utils/formatters.js";

function DashboardPage() {
  const { user } = useAuth();
  const [period, setPeriod] = useState("daily");
  const [dashboard, setDashboard] = useState({ latest: null, chartData: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      setIsLoading(true);
      setError("");

      try {
        const response = await api.getDashboard(user.id, period);
        setDashboard(response.data);
      } catch (nextError) {
        setError(nextError.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadDashboard();
  }, [period, user.id]);

  const latest = dashboard.latest;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Dashboard"
        title="Ringkasan kesehatan terbaru"
        description="Pantau indikator utama tubuh, baca tren pergerakan harian atau mingguan, lalu tambahkan catatan baru ketika diperlukan."
        action={
          <Link
            to="/records/new"
            className="rounded-2xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            Tambah Data
          </Link>
        }
      />

      {error ? <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p> : null}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <SummaryCard
          title="Berat Badan"
          value={formatMetric(latest?.weight, "kg")}
          hint={latest ? `Diperbarui ${formatDateTime(latest.created_at)}` : "Belum ada data"}
          accent="bg-sky-500"
        />
        <SummaryCard
          title="Tekanan Darah"
          value={latest?.blood_pressure || "-"}
          hint="Pantau kestabilan tekanan darah"
          accent="bg-rose-500"
        />
        <SummaryCard
          title="Detak Jantung"
          value={formatMetric(latest?.heart_rate, "bpm")}
          hint="Baca denyut terbaru"
          accent="bg-emerald-500"
        />
        <SummaryCard
          title="Konsumsi Air"
          value={formatMetric(latest?.water_intake, "liter")}
          hint="Pantau hidrasi harian"
          accent="bg-indigo-500"
        />
        <SummaryCard
          title="Aktivitas"
          value={latest?.daily_activity || "-"}
          hint="Catatan aktivitas terakhir"
          accent="bg-amber-500"
        />
      </div>

      <SectionCard
        title="Grafik monitoring"
        subtitle="Berat badan, detak jantung, dan konsumsi air dalam satu tampilan."
        action={
          <div className="inline-flex rounded-2xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setPeriod("daily")}
              className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${
                period === "daily" ? "bg-white text-sky-700 shadow-sm" : "text-slate-500"
              }`}
            >
              Harian
            </button>
            <button
              type="button"
              onClick={() => setPeriod("weekly")}
              className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${
                period === "weekly" ? "bg-white text-sky-700 shadow-sm" : "text-slate-500"
              }`}
            >
              Mingguan
            </button>
          </div>
        }
      >
        {isLoading ? (
          <p className="text-sm text-slate-500">Memuat grafik kesehatan...</p>
        ) : (
          <HealthChart data={dashboard.chartData} />
        )}
      </SectionCard>

      <SectionCard
        title="Akses cepat"
        subtitle="Lanjutkan pencatatan atau lihat seluruh histori kesehatan."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Link
            to="/records/new"
            className="rounded-3xl border border-sky-100 bg-sky-50 p-5 transition hover:border-sky-200 hover:bg-sky-100"
          >
            <p className="text-base font-semibold text-sky-900">Tambah catatan kesehatan</p>
            <p className="mt-2 text-sm text-sky-700">Input tekanan darah, berat, detak jantung, air, dan aktivitas.</p>
          </Link>
          <Link
            to="/history"
            className="rounded-3xl border border-slate-200 bg-slate-50 p-5 transition hover:border-slate-300 hover:bg-white"
          >
            <p className="text-base font-semibold text-slate-900">Buka riwayat lengkap</p>
            <p className="mt-2 text-sm text-slate-600">Tinjau semua data yang pernah dicatat dalam tabel terurut.</p>
          </Link>
        </div>
      </SectionCard>
    </div>
  );
}

export default DashboardPage;
