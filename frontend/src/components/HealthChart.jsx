import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatChartTick, formatDateTime } from "../utils/formatters.js";

function HealthChart({ data }) {
  return (
    <div className="h-[320px] w-full">
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 8 }}>
          <CartesianGrid stroke="#dbeafe" strokeDasharray="4 4" />
          <XAxis
            dataKey="created_at"
            stroke="#64748b"
            tickLine={false}
            axisLine={false}
            tickFormatter={formatChartTick}
            minTickGap={24}
          />
          <YAxis stroke="#64748b" tickLine={false} axisLine={false} />
          <Tooltip
            labelFormatter={(label, payload) => {
              const timestamp = payload?.[0]?.payload?.created_at;
              return timestamp ? formatDateTime(timestamp) : label;
            }}
            contentStyle={{
              borderRadius: "16px",
              borderColor: "#dbeafe",
              boxShadow: "0 18px 40px -24px rgba(15, 23, 42, 0.45)",
            }}
          />
          <Legend />
          <Line type="monotone" dataKey="weight" name="Berat (kg)" stroke="#0ea5e9" strokeWidth={3} dot={{ r: 4 }} />
          <Line type="monotone" dataKey="heart_rate" name="Detak (bpm)" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
          <Line type="monotone" dataKey="water_intake" name="Air (liter)" stroke="#6366f1" strokeWidth={3} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default HealthChart;
