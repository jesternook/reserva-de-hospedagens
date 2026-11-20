// Sistema de Design e Cores extraído fielmente de DESIGN.md
export const THEME = {
  colors: {
    primary: '#1E3A8A', // Azul profundo institucional
    primaryHover: '#1D4ED8',
    primaryLight: '#EFF6FF',
    secondary: '#0D9488', // Turquesa acento
    secondaryHover: '#0F766E',
    background: '#F8FAFC', // Fundo neutro suave
    surface: '#FFFFFF',
    surfaceHover: '#F1F5F9',
    border: '#E2E8F0',
    borderFocus: '#3B82F6',
    textMain: '#0F172A',
    textMuted: '#64748B',
    textSubtle: '#94A3B8',
    
    // Estados Semânticos
    success: '#16A34A', // Publicado
    successBg: '#DCFCE7',
    warning: '#D97706', // Pausado
    warningBg: '#FEF3C7',
    danger: '#DC2626', // Excluído / Erro
    dangerBg: '#FEE2E2',
  },
  typography: {
    family: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    title: { fontSize: 20, fontWeight: '700', lineHeight: 26 },
    subtitle: { fontSize: 16, fontWeight: '600', lineHeight: 22 },
    body: { fontSize: 14, fontWeight: '400', lineHeight: 20 },
    caption: { fontSize: 12, fontWeight: '500', lineHeight: 16 },
    price: { fontSize: 16, fontWeight: '700' },
  },
  borderRadius: {
    sm: 6,
    md: 8,
    lg: 12,
    xl: 16,
    full: 9999,
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
};
