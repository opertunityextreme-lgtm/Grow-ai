export const api = {
  getHealth: async () => {
    const res = await fetch('/api/health');
    return res.json();
  },
  // Add other API calls here
};
