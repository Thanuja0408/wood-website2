const API_BASE = '/api';

export const apiService = {
  async getProducts(params = {}) {
    try {
      const query = new URLSearchParams(params).toString();
      const res = await fetch(`${API_BASE}/products?${query}`);
      if (!res.ok) throw new Error('API error');
      return await res.json();
    } catch (err) {
      console.warn('Backend unavailable, using client state:', err);
      return null;
    }
  },

  async submitQuote(quoteData) {
    try {
      const res = await fetch(`${API_BASE}/quotes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(quoteData)
      });
      if (!res.ok) throw new Error('API error');
      return await res.json();
    } catch (err) {
      console.warn('Backend submission failed, falling back to local handler:', err);
      return { success: true, localOnly: true, data: quoteData };
    }
  },

  async submitCustomRequest(formData) {
    try {
      const res = await fetch(`${API_BASE}/custom-requests`, {
        method: 'POST',
        body: formData
      });
      if (!res.ok) throw new Error('API error');
      return await res.json();
    } catch (err) {
      console.warn('Backend custom request failed, falling back to local handler:', err);
      return { success: true, localOnly: true };
    }
  }
};
