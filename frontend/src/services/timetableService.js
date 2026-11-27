const API = 'http://localhost:8080/api/timetables';

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  if (!response.ok) {
    let message = 'Something went wrong.';
    try { const data = await response.json(); message = data.message || message; } catch {}
    throw new Error(message);
  }
  if (response.status === 204) return null;
  return response.json();
}
export const getAllTimetables = () => request(API);
export const getStats = () => request(`${API}/stats`);
export const addTimetable = (data) => request(API, { method: 'POST', body: JSON.stringify(data) });
export const updateTimetable = (id, data) => request(`${API}/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const deleteTimetable = (id) => request(`${API}/${id}`, { method: 'DELETE' });
