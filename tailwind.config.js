/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#73103E',
        secondary: '#110273',
        accent: '#5246A6',
        muted: '#F2F2F2',
        background: '#FFFFFF',
        foreground: '#1A1A1A',
        border: '#E5E7EB',
        input: '#F9FAFB',
        ring: '#5246A6',
        destructive: '#ef4444',
        card: '#FFFFFF',
        popover: '#FFFFFF',
        'primary-foreground': '#FFFFFF',
        'secondary-foreground': '#FFFFFF',
        'accent-foreground': '#FFFFFF',
        'muted-foreground': '#6B7280',
        'card-foreground': '#1A1A1A',
        'popover-foreground': '#1A1A1A',
        'destructive-foreground': '#FFFFFF',
      },
      borderRadius: {
        'buttons': '0.5rem',
        'cards': '1rem',
      },
      boxShadow: {
        'cards': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      },
    },
  },
  plugins: [],
}
