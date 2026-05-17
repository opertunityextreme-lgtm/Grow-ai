export const colors = {
  primary: '#F27D26', // Warm orange from recipe
  bg: '#050505',      // Dark black from recipe
  card: '#151619',    // Technical gray
  accent: '#00FF00',  // Neon green for coherence
  muted: '#8E9299',
  gold: '#D4AF37',   // For ancestral bloodline
};

export const getCoherenceColor = (coherence: number) => {
  if (coherence > 80) return colors.accent;
  if (coherence > 50) return '#FFD700'; // Yellow
  return '#FF4444'; // Red
};
