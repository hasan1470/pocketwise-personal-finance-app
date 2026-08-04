export const palette = {
  background: '#F5F5F0',
  surface: '#FFFFFF',
  ink: '#17231D',
  muted: '#7D8982',
  line: '#E4E7E3',
  green: '#173F32',
  mint: '#C8F169',
  orange: '#FF8A55',
  blue: '#62A8F5',
  violet: '#A78BFA',
  red: '#F46D6D',
  yellow: '#F7C85B',
};

export const categoryMeta: Record<string, { icon: string; color: string }> = {
  Food: { icon: 'restaurant-outline', color: palette.orange },
  Transport: { icon: 'car-outline', color: palette.blue },
  Shopping: { icon: 'bag-handle-outline', color: palette.violet },
  Bills: { icon: 'receipt-outline', color: palette.yellow },
  Health: { icon: 'medical-outline', color: palette.red },
  Entertainment: { icon: 'game-controller-outline', color: '#56C5B8' },
  Salary: { icon: 'briefcase-outline', color: palette.mint },
  Freelance: { icon: 'laptop-outline', color: palette.blue },
  Other: { icon: 'grid-outline', color: '#A6B0AA' },
};
