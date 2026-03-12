import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
  \tcontainer: {
  \t\tcenter: true,
  \t\tpadding: '2rem',
  \t\tscreens: {
  \t\t\t'2xl': '1400px'
  \t\t}
  \t},
  \textend: {
  \t\tcolors: {
  \t\t\tborder: 'hsl(var(--border))',
  \t\t\tinput: 'hsl(var(--input))',
  \t\t\tring: 'hsl(var(--ring))',
  \t\t\tbackground: 'hsl(var(--background))',
  \t\t\tforeground: 'hsl(var(--foreground))',
  \t\t\tprimary: {
  \t\t\t\tDEFAULT: 'hsl(var(--primary))',
  \t\t\t\tforeground: 'hsl(var(--primary-foreground))'
  \t\t\t},
  \t\t\tsecondary: {
  \t\t\t\tDEFAULT: 'hsl(var(--secondary))',
  \t\t\t\tforeground: 'hsl(var(--secondary-foreground))'
  \t\t\t},
  \t\t\tdestructive: {
  \t\t\t\tDEFAULT: 'hsl(var(--destructive))',
  \t\t\t\tforeground: 'hsl(var(--destructive-foreground))'
  \t\t\t},
  \t\t\tmuted: {
  \t\t\t\tDEFAULT: 'hsl(var(--muted))',
  \t\t\t\tforeground: 'hsl(var(--muted-foreground))'
  \t\t\t},
  \t\t\taccent: {
  \t\t\t\tDEFAULT: 'hsl(var(--accent))',
  \t\t\t\tforeground: 'hsl(var(--accent-foreground))'
  \t\t\t},
  \t\t\tpopover: {
  \t\t\t\tDEFAULT: 'hsl(var(--popover))',
  \t\t\t\tforeground: 'hsl(var(--popover-foreground))'
  \t\t\t},
  \t\t\tcard: {
  \t\t\t\tDEFAULT: 'hsl(var(--card))',
  \t\t\t\tforeground: 'hsl(var(--card-foreground))'
  \t\t\t},
  \t\t\tsidebar: {
  \t\t\t\tDEFAULT: 'hsl(var(--sidebar-background))',
  \t\t\t\tforeground: 'hsl(var(--sidebar-foreground))',
  \t\t\t\tprimary: 'hsl(var(--sidebar-primary))',
  \t\t\t\t'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
  \t\t\t\taccent: 'hsl(var(--sidebar-accent))',
  \t\t\t\t'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
  \t\t\t\tborder: 'hsl(var(--sidebar-border))',
  \t\t\t\tring: 'hsl(var(--sidebar-ring))'
  \t\t\t},
  \t\t\tgrammar: {
  \t\t\t\tDEFAULT: 'hsl(var(--grammar-error))',
  \t\t\t\thover: 'hsl(var(--grammar-error-hover))',
  \t\t\t\tforeground: 'hsl(var(--grammar-error-foreground))'
  \t\t\t},
  \t\t\tvocab: {
  \t\t\t\tDEFAULT: 'hsl(var(--vocab-error))',
  \t\t\t\thover: 'hsl(var(--vocab-error-hover))',
  \t\t\t\tforeground: 'hsl(var(--vocab-error-foreground))'
  \t\t\t},
  \t\t\ttutor: {
  \t\t\t\tDEFAULT: 'hsl(var(--tutor-highlight))',
  \t\t\t\thover: 'hsl(var(--tutor-highlight-hover))',
  \t\t\t\tforeground: 'hsl(var(--tutor-highlight-foreground))'
  \t\t\t}
  \t\t},
  \t\tborderRadius: {
  \t\t\tlg: 'var(--radius)',
  \t\t\tmd: 'calc(var(--radius) - 2px)',
  \t\t\tsm: 'calc(var(--radius) - 4px)'
  \t\t},
  \t\tkeyframes: {
  \t\t\t'accordion-down': {
  \t\t\t\tfrom: {
  \t\t\t\t\theight: '0'
  \t\t\t\t},
  \t\t\t\tto: {
  \t\t\t\t\theight: 'var(--radix-accordion-content-height)'
  \t\t\t\t}
  \t\t\t},
  \t\t\t'accordion-up': {
  \t\t\t\tfrom: {
  \t\t\t\t\theight: 'var(--radix-accordion-content-height)'
  \t\t\t\t},
  \t\t\t\tto: {
