import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";
import SectionCard from "../components/SectionCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { api } from "../services/api.js";

const initialForm = {
  blood_pressure: "",
  weight: "",
  heart_rate: "",
  water_intake: "",
  daily_activity: "",
};

function AddRecordPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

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
      await api.createHealthRecord({
        user_id: user.id,
        blood_pressure: form.blood_pressure,
        weight: Number(form.weight),
        heart_rate: Number(form.heart_rate),
        water_intake: Number(form.water_intake),
        daily_activity: form.daily_activity,
      });
      navigate("/dashboard");
    } catch (nextError) {
      setError(nextError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Tambah Data"
        title="Catat kondisi kesehatan hari ini"
        description="Lengkapi semua indikator utama agar dashboard dan grafik tetap merefleksikan kondisi terbaru Anda."
      />

      <SectionCard title="Form kesehatan" subtitle="Semua data tersimpan ke PostgreSQL melalui REST API Express.">
        <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Tekanan darah</span>
            <input
              type="text"
              name="blood_pressure"
              value={form.blood_pressure}
              onChange={handleChange}
              placeholder="120/80"
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Berat badan (kg)</span>
            <input
              type="number"
              step="0.01"
              name="weight"
              value={form.weight}
              onChange={handleChange}
              placeholder="65.40"
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Detak jantung (bpm)</span>
            <input
              type="number"
              name="heart_rate"
              value={form.heart_rate}
              onChange={handleChange}
              placeholder="72"
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Konsumsi air (liter)</span>
            <input
              type="number"
              step="0.01"
              name="water_intake"
              value={form.water_intake}
              onChange={handleChange}
              placeholder="2.50"
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
            />
          </label>

          <label className="block md:col-span-2">
            <span className="mb-2 block text-sm font-medium text-slate-700">Aktivitas harian</span>
            <textarea
              name="daily_activity"
              value={form.daily_activity}
              onChange={handleChange}
              rows="4"
              placeholder="Jogging 30 menit"
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
            />
          </label>

          {error ? <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700 md:col-span-2">{error}</p> : null}

          <div className="md:col-span-2 flex flex-col gap-3 sm:flex-row">
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-2xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Menyimpan..." : "Simpan Data"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              Kembali
            </button>
          </div>
        </form>
      </SectionCard>
    </div>
  );
}

export default AddRecordPage;
