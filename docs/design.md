# 🎨 Design System — Spin Wheel Application

> Design system ini berdasarkan tema **"Light Green"** dari [tweakcn.com](https://tweakcn.com/r/themes/cmlhfpjhw000004l4f4ax3m7z) (shadcn registry).

---

## 1. Color Palette

Menggunakan format **OKLCH** untuk konsistensi dan perceptual uniformity.

### Light Mode

| Token | OKLCH Value | Preview | Penggunaan |
|-------|-------------|---------|------------|
| `--background` | `oklch(0.9892 0.0054 117.9205)` | 🟢 Hijau muda sangat terang | Background utama halaman |
| `--foreground` | `oklch(0.2077 0.0398 265.7549)` | 🔵 Biru gelap | Teks utama |
| `--primary` | `oklch(0.8871 0.2122 128.5041)` | 🟢 Hijau terang vivid | Tombol utama, aksen, link |
| `--primary-foreground` | `oklch(0 0 0)` | ⚫ Hitam | Teks di atas primary |
| `--secondary` | `oklch(0.3717 0.0392 257.2870)` | 🔵 Biru-abu gelap | Tombol sekunder |
| `--secondary-foreground` | `oklch(0.9842 0.0034 247.8575)` | ⚪ Putih keabu-abuan | Teks di atas secondary |
| `--muted` | `oklch(0.9683 0.0069 247.8956)` | 🔘 Abu-abu sangat terang | Background disabled/muted |
| `--muted-foreground` | `oklch(0.5544 0.0407 257.4166)` | 🔘 Abu-abu medium | Teks placeholder/muted |
| `--accent` | `oklch(0.9819 0.0181 155.8263)` | 🟢 Hijau mint sangat terang | Hover state, highlight |
| `--accent-foreground` | `oklch(0.4479 0.1083 151.3277)` | 🟢 Hijau gelap | Teks di atas accent |
| `--destructive` | `oklch(0.6368 0.2078 25.3313)` | 🔴 Merah | Tombol hapus, error |
| `--destructive-foreground` | `oklch(1.0000 0 0)` | ⚪ Putih | Teks di atas destructive |
| `--card` | `oklch(1.0000 0 0)` | ⚪ Putih | Background card/panel |
| `--card-foreground` | `oklch(0.2077 0.0398 265.7549)` | 🔵 Biru gelap | Teks di card |
| `--border` | `oklch(0.9288 0.0126 255.5078)` | 🔘 Abu-abu terang | Border elemen |
| `--input` | `oklch(0.9288 0.0126 255.5078)` | 🔘 Abu-abu terang | Border input field |
| `--ring` | `oklch(0.8871 0.2122 128.5041)` | 🟢 Hijau terang | Focus ring |

### Dark Mode

| Token | OKLCH Value | Preview | Penggunaan |
|-------|-------------|---------|------------|
| `--background` | `oklch(0.1288 0.0406 264.6952)` | 🔵 Biru sangat gelap | Background utama |
| `--foreground` | `oklch(0.9842 0.0034 247.8575)` | ⚪ Putih keabu-abuan | Teks utama |
| `--primary` | `oklch(0.8871 0.2122 128.5041)` | 🟢 Hijau terang (sama) | Tombol utama |
| `--card` | `oklch(0.2077 0.0398 265.7549)` | 🔵 Biru gelap | Background card |
| `--muted` | `oklch(0.2795 0.0368 260.0310)` | 🔵 Biru-abu gelap | Background muted |
| `--accent` | `oklch(0.3925 0.0896 152.5353)` | 🟢 Hijau gelap | Hover state |
| `--border` | `oklch(0.2795 0.0368 260.0310)` | 🔵 Biru-abu gelap | Border elemen |

### Chart Colors (untuk Wheel Segments)

| Token | OKLCH Value | Penggunaan |
|-------|-------------|------------|
| `--chart-1` | `oklch(0.8871 0.2122 128.5041)` | Hijau terang |
| `--chart-2` | `oklch(0.3717 0.0392 257.2870)` | Biru-abu gelap |
| `--chart-3` | `oklch(0.7227 0.1920 149.5793)` | Hijau medium |
| `--chart-4` | `oklch(0.5544 0.0407 257.4166)` | Abu-biru |
| `--chart-5` | `oklch(0.7107 0.0351 256.7878)` | Abu-biru terang |

---

## 2. Typography

### Font Families
```css
--font-sans: 'Inter', system-ui, sans-serif;    /* UI utama */
--font-mono: 'JetBrains Mono', monospace;        /* Code, angka */
--font-serif: 'Georgia', serif;                  /* Dekoratif (jarang) */
```

### Font Loading (Google Fonts)
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

### Type Scale

| Level | Size | Weight | Line Height | Penggunaan |
|-------|------|--------|-------------|------------|
| Display | 48px | 700 (Bold) | 1.1 | Judul halaman, angka besar |
| H1 | 32px | 700 | 1.2 | Section title |
| H2 | 24px | 600 | 1.3 | Sub-section title |
| H3 | 20px | 600 | 1.4 | Card title |
| Body | 16px | 400 | 1.5 | Teks paragraf |
| Small | 14px | 400 | 1.4 | Label, caption |
| Tiny | 12px | 500 | 1.3 | Badge, hint text |

### Letter Spacing
```css
--tracking-normal: -0.01em;    /* Default (sedikit tighter) */
--tracking-tight: -0.035em;    /* Judul */
--tracking-wide: 0.015em;      /* Uppercase labels */
```

---

## 3. Spacing & Layout

### Spacing Scale
Base spacing: `0.25rem` (4px)

| Token | Value | Pixel | Penggunaan |
|-------|-------|-------|------------|
| `--space-1` | 0.25rem | 4px | Padding icon kecil |
| `--space-2` | 0.5rem | 8px | Gap antar elemen kecil |
| `--space-3` | 0.75rem | 12px | Padding input field |
| `--space-4` | 1rem | 16px | Padding card, gap antar section |
| `--space-5` | 1.25rem | 20px | Padding container kecil |
| `--space-6` | 1.5rem | 24px | Padding container medium |
| `--space-8` | 2rem | 32px | Padding section besar |
| `--space-10` | 2.5rem | 40px | Margin antar section |
| `--space-12` | 3rem | 48px | Padding halaman |

### Border Radius
```css
--radius: 1rem;        /* 16px - default untuk card, button */
--radius-sm: 0.5rem;   /* 8px - untuk input, badge */
--radius-lg: 1.5rem;   /* 24px - untuk modal, large card */
--radius-full: 9999px; /* Pill shape - untuk toggle, tag */
```

### Layout Grid
```css
/* Main layout: Sidebar + Content */
.app-layout {
  display: grid;
  grid-template-columns: 320px 1fr;
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
  gap: var(--space-4);
}

/* Responsive: sidebar di atas pada mobile */
@media (max-width: 768px) {
  .app-layout {
    grid-template-columns: 1fr;
  }
}
```

---

## 4. Shadows

### Light Mode Shadows
```css
--shadow-sm: 0px 8px 20px 0px hsl(0 0% 0% / 0.05), 0px 1px 2px -1px hsl(0 0% 0% / 0.05);
--shadow: 0px 8px 20px 0px hsl(0 0% 0% / 0.05), 0px 1px 2px -1px hsl(0 0% 0% / 0.05);
--shadow-md: 0px 8px 20px 0px hsl(0 0% 0% / 0.05), 0px 2px 4px -1px hsl(0 0% 0% / 0.05);
--shadow-lg: 0px 8px 20px 0px hsl(0 0% 0% / 0.05), 0px 4px 6px -1px hsl(0 0% 0% / 0.05);
--shadow-xl: 0px 8px 20px 0px hsl(0 0% 0% / 0.05), 0px 8px 10px -1px hsl(0 0% 0% / 0.05);
```

### Dark Mode Shadows
```css
--shadow-sm: 0px 10px 25px 0px hsl(0 0% 0% / 0.40), 0px 1px 2px -1px hsl(0 0% 0% / 0.40);
--shadow-lg: 0px 10px 25px 0px hsl(0 0% 0% / 0.40), 0px 4px 6px -1px hsl(0 0% 0% / 0.40);
```

---

## 5. Component Design Specs

### 5.1 Button Variants

```css
/* Primary Button */
.btn-primary {
  background: var(--primary);
  color: var(--primary-foreground);
  padding: var(--space-3) var(--space-6);
  border-radius: var(--radius);
  font-weight: 600;
  font-size: 14px;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: var(--shadow-sm);
}
.btn-primary:hover {
  filter: brightness(1.1);
  box-shadow: var(--shadow-md);
  transform: translateY(-1px);
}

/* Secondary Button */
.btn-secondary {
  background: var(--secondary);
  color: var(--secondary-foreground);
  /* ... same padding/radius */
}

/* Destructive Button */
.btn-destructive {
  background: var(--destructive);
  color: var(--destructive-foreground);
}

/* Ghost Button */
.btn-ghost {
  background: transparent;
  color: var(--foreground);
  border: 1px solid var(--border);
}
.btn-ghost:hover {
  background: var(--accent);
  color: var(--accent-foreground);
}
```

### 5.2 Input Field
```css
.input {
  width: 100%;
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--input);
  border-radius: var(--radius-sm);
  background: var(--card);
  color: var(--card-foreground);
  font-family: var(--font-sans);
  font-size: 14px;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.input:focus {
  outline: none;
  border-color: var(--ring);
  box-shadow: 0 0 0 3px oklch(0.8871 0.2122 128.5041 / 0.2);
}
.input::placeholder {
  color: var(--muted-foreground);
}
```

### 5.3 Card
```css
.card {
  background: var(--card);
  color: var(--card-foreground);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: var(--space-6);
  box-shadow: var(--shadow);
}
```

### 5.4 Modal / Dialog
```css
.modal-overlay {
  position: fixed;
  inset: 0;
  background: oklch(0 0 0 / 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
  animation: fadeIn 0.2s ease;
}

.modal-content {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: var(--space-8);
  max-width: 480px;
  width: 90%;
  box-shadow: var(--shadow-xl);
  animation: slideUp 0.3s ease;
}
```

### 5.5 Toggle Switch
```css
.toggle {
  width: 44px;
  height: 24px;
  border-radius: var(--radius-full);
  background: var(--muted);
  cursor: pointer;
  transition: background 0.2s;
  position: relative;
}
.toggle.active {
  background: var(--primary);
}
.toggle::after {
  content: '';
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: white;
  position: absolute;
  top: 2px;
  left: 2px;
  transition: transform 0.2s;
  box-shadow: var(--shadow-sm);
}
.toggle.active::after {
  transform: translateX(20px);
}
```

---

## 6. Animations & Transitions

### 6.1 Standard Transitions
```css
/* Semua elemen interaktif */
--transition-fast: 150ms ease;
--transition-normal: 200ms ease;
--transition-slow: 300ms ease;
--transition-spin: 4s cubic-bezier(0.17, 0.67, 0.12, 0.99);
```

### 6.2 Keyframe Animations
```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes confettiFall {
  0% {
    transform: translateY(-100%) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(100vh) rotate(720deg);
    opacity: 0;
  }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

@keyframes bounceIn {
  0% { transform: scale(0); }
  60% { transform: scale(1.1); }
  100% { transform: scale(1); }
}
```

### 6.3 Micro-interactions
```css
/* Hover lift effect untuk cards */
.card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

/* Button press effect */
.btn:active {
  transform: scale(0.97);
}

/* Item list stagger animation */
.item-enter {
  animation: slideInLeft 0.3s ease forwards;
  animation-delay: calc(var(--index) * 50ms);
}
```

---

## 7. Preset Themes (untuk Wheel)

Preset tema yang sudah disiapkan agar user bisa langsung pilih tanpa kustomisasi manual:

### 7.1 Neon
```javascript
{
  name: "Neon",
  colors: ["#FF006E", "#FB5607", "#FFBE0B", "#8338EC", "#3A86FF", "#06D6A0"],
  background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)",
  fontFamily: "Inter",
  borderColor: "#FFFFFF",
  borderWidth: 2
}
```

### 7.2 Pastel
```javascript
{
  name: "Pastel",
  colors: ["#FFB5E8", "#B5DEFF", "#E7FFAC", "#FFC9DE", "#C4FAF8", "#FFD6A5"],
  background: "#FAFAFA",
  fontFamily: "Inter",
  borderColor: "#FFFFFF",
  borderWidth: 3
}
```

### 7.3 Dark Pro
```javascript
{
  name: "Dark Pro",
  colors: ["#6C5CE7", "#00CEC9", "#FD79A8", "#FDCB6E", "#E17055", "#74B9FF"],
  background: "linear-gradient(135deg, #2d3436 0%, #000000 100%)",
  fontFamily: "Inter",
  borderColor: "#2d3436",
  borderWidth: 1
}
```

### 7.4 Classic
```javascript
{
  name: "Classic",
  colors: ["#E74C3C", "#3498DB", "#2ECC71", "#F39C12", "#9B59B6", "#1ABC9C"],
  background: "#FFFFFF",
  fontFamily: "Georgia",
  borderColor: "#FFFFFF",
  borderWidth: 2
}
```

### 7.5 Ocean
```javascript
{
  name: "Ocean",
  colors: ["#006D77", "#83C5BE", "#FFDDD2", "#E29578", "#EDF6F9", "#BFDBF7"],
  background: "linear-gradient(135deg, #0c2461 0%, #0a3d62 100%)",
  fontFamily: "Inter",
  borderColor: "#EDF6F9",
  borderWidth: 2
}
```

### 7.6 Candy
```javascript
{
  name: "Candy",
  colors: ["#FF69B4", "#FF6347", "#FFD700", "#7CFC00", "#00CED1", "#9370DB"],
  background: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
  fontFamily: "Inter",
  borderColor: "#FFFFFF",
  borderWidth: 3
}
```

### 7.7 Monochrome
```javascript
{
  name: "Monochrome",
  colors: ["#2C3E50", "#7F8C8D", "#95A5A6", "#BDC3C7", "#34495E", "#ECF0F1"],
  background: "#FFFFFF",
  fontFamily: "JetBrains Mono",
  borderColor: "#2C3E50",
  borderWidth: 1
}
```

### 7.8 Light Green (Default - dari tweakcn)
```javascript
{
  name: "Light Green",
  colors: [
    "oklch(0.8871 0.2122 128.5041)",  // chart-1
    "oklch(0.3717 0.0392 257.2870)",  // chart-2
    "oklch(0.7227 0.1920 149.5793)",  // chart-3
    "oklch(0.5544 0.0407 257.4166)",  // chart-4
    "oklch(0.7107 0.0351 256.7878)",  // chart-5
  ],
  background: "oklch(0.9892 0.0054 117.9205)",
  fontFamily: "Inter",
  borderColor: "#FFFFFF",
  borderWidth: 2
}
```

---

## 8. Gradient Presets (untuk Background)

```javascript
const gradientPresets = [
  { name: "Sunset", value: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)" },
  { name: "Ocean", value: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" },
  { name: "Forest", value: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)" },
  { name: "Midnight", value: "linear-gradient(135deg, #0c3547 0%, #204066 100%)" },
  { name: "Cotton Candy", value: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)" },
  { name: "Northern Lights", value: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)" },
  { name: "Royal Purple", value: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)" },
  { name: "Fire", value: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)" },
  { name: "Deep Space", value: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)" },
  { name: "Spring", value: "linear-gradient(135deg, #c1dfc4 0%, #deecdd 100%)" },
];
```

---

## 9. Responsive Breakpoints

```css
/* Mobile first approach */
--bp-sm: 640px;    /* Small phones → Large phones */
--bp-md: 768px;    /* Phones → Tablets */
--bp-lg: 1024px;   /* Tablets → Desktop */
--bp-xl: 1280px;   /* Desktop → Large screens */

/* Usage */
@media (max-width: 768px) {
  /* Mobile layout: stack sidebar on top */
}

@media (min-width: 769px) and (max-width: 1024px) {
  /* Tablet: narrower sidebar */
}

@media (min-width: 1025px) {
  /* Desktop: full sidebar + wide wheel */
}
```

---

## 10. CSS Variables Master File

Berikut adalah template lengkap `index.css` yang harus dibuat pertama kali:

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

:root {
  /* === COLORS (Light Mode) === */
  --background: oklch(0.9892 0.0054 117.9205);
  --foreground: oklch(0.2077 0.0398 265.7549);
  --card: oklch(1.0000 0 0);
  --card-foreground: oklch(0.2077 0.0398 265.7549);
  --popover: oklch(1.0000 0 0);
  --popover-foreground: oklch(0.2077 0.0398 265.7549);
  --primary: oklch(0.8871 0.2122 128.5041);
  --primary-foreground: oklch(0 0 0);
  --secondary: oklch(0.3717 0.0392 257.2870);
  --secondary-foreground: oklch(0.9842 0.0034 247.8575);
  --muted: oklch(0.9683 0.0069 247.8956);
  --muted-foreground: oklch(0.5544 0.0407 257.4166);
  --accent: oklch(0.9819 0.0181 155.8263);
  --accent-foreground: oklch(0.4479 0.1083 151.3277);
  --destructive: oklch(0.6368 0.2078 25.3313);
  --destructive-foreground: oklch(1.0000 0 0);
  --border: oklch(0.9288 0.0126 255.5078);
  --input: oklch(0.9288 0.0126 255.5078);
  --ring: oklch(0.8871 0.2122 128.5041);

  /* === TYPOGRAPHY === */
  --font-sans: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
  --font-serif: 'Georgia', serif;
  --tracking-normal: -0.01em;

  /* === SPACING === */
  --radius: 1rem;
  --spacing: 0.25rem;

  /* === SHADOWS (Light) === */
  --shadow-sm: 0px 8px 20px 0px hsl(0 0% 0% / 0.05), 0px 1px 2px -1px hsl(0 0% 0% / 0.05);
  --shadow: 0px 8px 20px 0px hsl(0 0% 0% / 0.05), 0px 1px 2px -1px hsl(0 0% 0% / 0.05);
  --shadow-md: 0px 8px 20px 0px hsl(0 0% 0% / 0.05), 0px 2px 4px -1px hsl(0 0% 0% / 0.05);
  --shadow-lg: 0px 8px 20px 0px hsl(0 0% 0% / 0.05), 0px 4px 6px -1px hsl(0 0% 0% / 0.05);
  --shadow-xl: 0px 8px 20px 0px hsl(0 0% 0% / 0.05), 0px 8px 10px -1px hsl(0 0% 0% / 0.05);

  /* === TRANSITIONS === */
  --transition-fast: 150ms ease;
  --transition-normal: 200ms ease;
  --transition-slow: 300ms ease;
  --transition-spin: 4s cubic-bezier(0.17, 0.67, 0.12, 0.99);
}

/* === DARK MODE === */
[data-theme="dark"] {
  --background: oklch(0.1288 0.0406 264.6952);
  --foreground: oklch(0.9842 0.0034 247.8575);
  --card: oklch(0.2077 0.0398 265.7549);
  --card-foreground: oklch(0.9842 0.0034 247.8575);
  --popover: oklch(0.2077 0.0398 265.7549);
  --popover-foreground: oklch(0.9842 0.0034 247.8575);
  --primary: oklch(0.8871 0.2122 128.5041);
  --primary-foreground: oklch(0 0 0);
  --secondary: oklch(0.2795 0.0368 260.0310);
  --secondary-foreground: oklch(0.9842 0.0034 247.8575);
  --muted: oklch(0.2795 0.0368 260.0310);
  --muted-foreground: oklch(0.7107 0.0351 256.7878);
  --accent: oklch(0.3925 0.0896 152.5353);
  --accent-foreground: oklch(0.8871 0.2122 128.5041);
  --destructive: oklch(0.4437 0.1613 26.8994);
  --destructive-foreground: oklch(1.0000 0 0);
  --border: oklch(0.2795 0.0368 260.0310);
  --input: oklch(0.2795 0.0368 260.0310);
  --ring: oklch(0.8871 0.2122 128.5041);

  /* Shadows (Dark) */
  --shadow-sm: 0px 10px 25px 0px hsl(0 0% 0% / 0.40), 0px 1px 2px -1px hsl(0 0% 0% / 0.40);
  --shadow: 0px 10px 25px 0px hsl(0 0% 0% / 0.40), 0px 1px 2px -1px hsl(0 0% 0% / 0.40);
  --shadow-md: 0px 10px 25px 0px hsl(0 0% 0% / 0.40), 0px 2px 4px -1px hsl(0 0% 0% / 0.40);
  --shadow-lg: 0px 10px 25px 0px hsl(0 0% 0% / 0.40), 0px 4px 6px -1px hsl(0 0% 0% / 0.40);
  --shadow-xl: 0px 10px 25px 0px hsl(0 0% 0% / 0.40), 0px 8px 10px -1px hsl(0 0% 0% / 0.40);
}

/* === BASE STYLES === */
body {
  font-family: var(--font-sans);
  background: var(--background);
  color: var(--foreground);
  letter-spacing: var(--tracking-normal);
  margin: 0;
  padding: 0;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

*, *::before, *::after {
  box-sizing: border-box;
}
```
