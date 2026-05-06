const tintColorLight = '#CE2939'; // Hungarian Red accent
const tintColorDark = '#477050'; // Hungarian Green accent

export default {
  light: {
    text: '#1A1A1A',
    background: '#F8F9FA',
    tint: tintColorLight,
    tabIconDefault: '#9CA3AF',
    tabIconSelected: tintColorLight,
    card: '#FFFFFF',
    border: '#E5E7EB',
    success: '#477050',
  },
  dark: {
    text: '#F3F4F6',
    background: '#0D0F12', // Deep premium dark background
    tint: tintColorDark,
    tabIconDefault: '#4B5563',
    tabIconSelected: tintColorDark,
    card: '#1A1D24', // Elevated dark card
    border: '#374151',
    success: '#10B981', // Neon green for success/SRS strikes
  },
};
