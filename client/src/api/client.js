async function request(path, options = {}) {
  const res = await fetch(path, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(payload.error || `Request failed (${res.status})`);
  }
  return payload;
}

export const api = {
  getTrust: () => request('/api/trust'),
  getStories: (category = 'All') =>
    request(`/api/stories${category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : ''}`),
  submitVolunteer: (data) =>
    request('/api/volunteers', { method: 'POST', body: JSON.stringify(data) }),
  submitReport: (data) =>
    request('/api/reports', { method: 'POST', body: JSON.stringify(data) }),
  submitAdoption: (data) =>
    request('/api/adoptions', { method: 'POST', body: JSON.stringify(data) }),
  submitContact: (data) =>
    request('/api/contact', { method: 'POST', body: JSON.stringify(data) }),
  submitDonationPledge: (data) =>
    request('/api/donations', { method: 'POST', body: JSON.stringify(data) }),
};
