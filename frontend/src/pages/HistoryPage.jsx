import { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import SectionCard from "../components/SectionCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { api } from "../services/api.js";
import { formatShortDate } from "../utils/formatters.js";

function HistoryPage() {
  const { user } = useAuth();
  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadRecords = async () => {
      setIsLoading(true);
      setError("");

      try {
        const response = await api.getHealthRecords(user.id);
        setRecords(response.data);
      } catch (nextError) {
        setError(nextError.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadRecords();
  }, [user.id]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Riwayat"
        title="Seluruh catatan kesehatan"
        description="Gunakan tabel ini untuk meninjau perubahan kondisi tubuh dari waktu ke waktu secara detail."
      />

      <SectionCard title="Tabel riwayat kesehatan" subtitle="Semua data diurutkan dari yang terbaru ke yang terlama.">
        {error ? <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p> : null}

        {isLoading ? (
          <p className="text-sm text-slate-500">Memuat riwayat kesehatan...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto border-separate border-spacing-y-3">
              <thead>
                <tr className="text-left text-sm text-slate-500">
                  <th className="px-4 py-2 font-medium">Tanggal</th>
                  <th className="px-4 py-2 font-medium">Tekanan darah</th>
                  <th className="px-4 py-2 font-medium">Berat badan</th>
                  <th className="px-4 py-2 font-medium">Detak jantung</th>
                  <th className="px-4 py-2 font-medium">Konsumsi air</th>
                  <th className="px-4 py-2 font-medium">Aktivitas harian</th>
                </tr>
              </thead>
              <tbody>
                {records.map((record) => (
                  <tr key={record.id} className="rounded-3xl bg-slate-50 text-sm text-slate-700">
                    <td className="rounded-l-3xl px-4 py-4">{formatShortDate(record.created_at)}</td>
                    <td className="px-4 py-4">{record.blood_pressure}</td>
                    <td className="px-4 py-4">{record.weight} kg</td>
                    <td className="px-4 py-4">{record.heart_rate} bpm</td>
                    <td className="px-4 py-4">{record.water_intake} liter</td>
                    <td className="rounded-r-3xl px-4 py-4">{record.daily_activity || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </SectionCard>
    </div>
  );
}

export default HistoryPage;
