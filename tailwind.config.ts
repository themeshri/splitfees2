import type { Config } from "tailwindcss"

const config = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
    extend: {
      colors: {
        // Use RGB values for better color manipulation
        'bg-primary': 'rgb(var(--bg-primary))',
        'bg-secondary': 'rgb(var(--bg-secondary))',
        'bg-elevated': 'rgb(var(--bg-elevated))',
        'bg-surface': 'rgb(var(--bg-surface))',
        
        'accent-primary': 'rgb(var(--accent-primary))',
        'accent-secondary': 'rgb(var(--accent-secondary))',
        'accent-warning': 'rgb(var(--accent-warning))',
        'accent-danger': 'rgb(var(--accent-danger))',
        
        'text-primary': 'rgb(var(--text-primary))',
        'text-secondary': 'rgb(var(--text-secondary))',
        'text-tertiary': 'rgb(var(--text-tertiary))',
        
        'border': 'rgb(var(--border-default))',
        'border-active': 'rgb(var(--border-active))',
        
        'color-profit': 'rgb(var(--color-profit))',
        'color-loss': 'rgb(var(--color-loss))',
        'color-neutral': 'rgb(var(--color-neutral))',
        
        // Legacy mappings for compatibility
        'foreground': 'rgb(var(--text-primary))',
        'background': 'rgb(var(--bg-primary))',
        'card': 'rgb(var(--bg-secondary))',
        'muted-foreground': 'rgb(var(--text-secondary))',
      },
      fontFamily: {
        sans: ['Cabinet Grotesk', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'Courier New', 'monospace'],
      },
      fontSize: {
        // Extreme contrast typography scale
        'display': ['64px', { lineHeight: '1.1', letterSpacing: '-0.03em', fontWeight: '800' }],
        'headline': ['48px', { lineHeight: '1.15', letterSpacing: '-0.025em', fontWeight: '700' }],
        'title': ['32px', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '700' }],
        'subtitle': ['24px', { lineHeight: '1.3', letterSpacing: '-0.015em', fontWeight: '600' }],
        'body': ['15px', { lineHeight: '1.6' }],
        'small': ['13px', { lineHeight: '1.5' }],
        'tiny': ['11px', { lineHeight: '1.4', letterSpacing: '0.02em' }],
      },
      spacing: {
        // Intentional spacing scale
        '0.5': '2px',
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '6': '24px',
        '8': '32px',
        '12': '48px',
        '16': '64px',
        '24': '96px',
      },
      borderRadius: {
        'none': '0',
        'sm': '2px',
        'md': '4px',
        'lg': '6px',
      },
    },
  },
  plugins: [],
} satisfies Config

export default config