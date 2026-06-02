const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
}

export const api = {
  login(payload) {
    return request("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
  getDashboard(userId, period) {
    return request(`/dashboard?userId=${userId}&period=${period}`);
  },
  getHealthRecords(userId) {
    return request(`/health-records?userId=${userId}`);
  },
  createHealthRecord(payload) {
    return request("/health-records", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
};
