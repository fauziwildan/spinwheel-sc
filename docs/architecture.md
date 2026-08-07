# 🏗️ Architecture — Spin Wheel Application

## 1. System Overview

Aplikasi ini adalah **Single Page Application (SPA)** yang berjalan sepenuhnya di browser (client-side). Tidak ada backend server — semua data tersimpan di `localStorage`.

```mermaid
graph TB
    subgraph Browser["🌐 Browser"]
        subgraph App["React App (Vite)"]
            subgraph UI["UI Layer"]
                Header["Header"]
                SpinWheel["SpinWheel (Canvas)"]
                Controller["Controller Panel"]
                ThemeCustomizer["Theme Customizer"]
                BGCustomizer["Background Customizer"]
                ResultModal["Result Modal"]
                History["History Panel"]
            end

            subgraph State["State Layer"]
                WheelCtx["WheelContext\n(items, spin, history)"]
                ThemeCtx["ThemeContext\n(colors, fonts, preset)"]
                SettingsCtx["SettingsContext\n(sound, auto-remove)"]
                LangCtx["LanguageContext\n(i18n ID/EN)"]
            end

            subgraph Util["Utility Layer"]
                WheelUtils["wheelUtils.js\n(draw, math)"]
                ColorUtils["colorUtils.js"]
                FileParser["fileParser.js"]
                Storage["storage.js\n(export/import)"]
                I18nDict["i18n.js\n(ID/EN dictionaries)"]
            end

            subgraph Hooks["Custom Hooks"]
                UseLS["useLocalStorage"]
                UseSpin["useSpinWheel"]
                UseSound["useSound"]
                UseSync["useBroadcastSync"]
                UseFS["useFullscreen"]
            end
        end

        LocalStorage["💾 localStorage"]
    end

    UI --> State
    State --> Hooks
    Hooks --> Util
    Hooks --> LocalStorage
    UI --> Hooks
```

---

## 2. Layer Architecture

Aplikasi dibagi menjadi **4 layer** yang tidak boleh dilangkahi:

```
┌─────────────────────────────────────┐
│         UI LAYER (Components)       │  ← Hanya render dan handle event
├─────────────────────────────────────┤
│         STATE LAYER (Contexts)      │  ← Satu-satunya tempat state global
├─────────────────────────────────────┤
│         HOOKS LAYER (Custom Hooks)  │  ← Logic dan side effects
├─────────────────────────────────────┤
│         UTILITY LAYER (Utils)       │  ← Pure functions, no React
├─────────────────────────────────────┤
│         STORAGE LAYER              │  ← localStorage, file I/O
└─────────────────────────────────────┘
```

### Aturan Penting:
1. **UI Layer** TIDAK boleh punya logic bisnis. Hanya memanggil fungsi dari Context/Hooks.
2. **State Layer** TIDAK boleh langsung mengakses localStorage. Harus lewat Hooks.
3. **Utility Layer** HARUS berupa pure functions (tanpa side effect, tanpa React).
4. **Hooks Layer** adalah penghubung antara UI, State, dan Utility.

---

## 3. Data Flow

### 3.1 Spin Action Flow
```mermaid
sequenceDiagram
    participant U as User
    participant SW as SpinWheel
    participant Hook as useSpinWheel
    participant Ctx as WheelContext
    participant Modal as ResultModal

    U->>SW: Klik tombol "SPIN"
    SW->>Hook: triggerSpin()
    Hook->>Hook: Calculate random result
    Hook->>Hook: Start CSS animation
    Hook->>Hook: Play tick sounds
    Note over Hook: 3-6 detik animasi...
    Hook->>Ctx: setResult(winner)
    Hook->>Ctx: addToHistory(winner)
    Ctx->>Modal: Show winner popup
    Modal->>Modal: Play confetti + win sound
    alt Auto-remove ON
        Ctx->>Ctx: removeItem(winner.id)
    end
```

### 3.2 Item Management Flow
```mermaid
sequenceDiagram
    participant U as User
    participant C as Controller
    participant Ctx as WheelContext
    participant LS as localStorage
    participant SW as SpinWheel

    U->>C: Add/Edit/Delete item
    C->>Ctx: updateItems(newItems)
    Ctx->>LS: Auto-save via useLocalStorage
    Ctx->>SW: Re-render wheel
```

### 3.3 Theme Change Flow
```mermaid
sequenceDiagram
    participant U as User
    participant TC as ThemeCustomizer
    participant Ctx as ThemeContext
    participant CSS as CSS Variables
    participant SW as SpinWheel

    U->>TC: Ubah warna/font/dll
    TC->>Ctx: updateTheme(changes)
    Ctx->>CSS: Update CSS custom properties
    Ctx->>SW: Re-render with new colors
```

---

## 4. State Management

Menggunakan **3 React Context** yang terpisah berdasarkan concern:

### 4.1 WheelContext
```javascript
// Data yang dikelola oleh WheelContext:
{
  items: [                    // Array item di wheel
    { id: "uuid", label: "Item 1", color: "#FF5733" }
  ],
  isSpinning: false,          // Status sedang spinning atau tidak
  currentResult: null,        // Hasil spin terakhir
  history: [                  // Riwayat semua spin
    { id: "uuid", label: "Item 1", timestamp: "2024-01-01T00:00:00" }
  ]
}
```

### 4.2 ThemeContext
```javascript
// Data yang dikelola oleh ThemeContext:
{
  // Wheel appearance
  segmentColors: ["#FF5733", "#33FF57", ...],  // Warna per segment
  colorScheme: "rainbow",                       // Skema warna otomatis
  fontFamily: "Inter",
  fontSize: 14,
  borderWidth: 2,
  borderColor: "#FFFFFF",
  pointerStyle: "arrow",       // arrow | triangle | diamond
  spinAnimation: "smooth",     // bounce | smooth | elastic

  // Background
  background: {
    type: "solid",              // solid | gradient | image
    value: "#FFFFFF",           // hex color / gradient string / image URL
    opacity: 1.0
  },

  // Dark mode
  isDarkMode: false,

  // Active preset
  activePreset: null            // null | "neon" | "pastel" | dll
}
```

### 4.3 SettingsContext
```javascript
// Data yang dikelola oleh SettingsContext:
{
  soundEnabled: true,
  soundPreset: "default",       // default | arcade | gentle
  autoRemoveWinner: false,
  spinDuration: { min: 3, max: 6 },  // dalam detik
}
```

---

## 5. Data Models

### WheelItem
```javascript
{
  id: string,          // UUID unik
  label: string,       // Teks yang ditampilkan
  color: string | null // Warna custom (null = pakai colorScheme)
}
```

### SpinResult
```javascript
{
  id: string,          // UUID unik
  itemId: string,      // ID item pemenang
  label: string,       // Label item pemenang
  timestamp: string,   // ISO timestamp
}
```

### ThemeConfig (untuk export/import)
```javascript
{
  version: 1,
  items: WheelItem[],
  theme: ThemeContext,
  settings: SettingsContext,
  exportedAt: string   // ISO timestamp
}
```

---

## 6. Key Technical Decisions

| Keputusan | Alasan |
|-----------|--------|
| **Canvas API** untuk wheel | Rendering smooth, bisa rotate dengan transform, performa bagus untuk animasi |
| **CSS Transform** untuk spin | GPU-accelerated, lebih smooth dari Canvas re-draw per frame |
| **React Context** bukan Redux | Aplikasi tidak terlalu besar, Context cukup. Lebih sederhana untuk junior dev |
| **localStorage** bukan DB | Tidak perlu backend, data personal per browser sudah cukup |
| **CSS Variables** untuk theming | Bisa diubah runtime dengan JavaScript, cascading otomatis |
| **UUID** untuk item ID | Unik, menghindari konflik saat drag & drop / reorder |

---

## 7. Performance Considerations

1. **Canvas Re-render**: Hanya re-draw ketika items atau theme berubah, bukan setiap render React
2. **useCallback/useMemo**: Gunakan untuk fungsi yang di-pass ke child components
3. **Debounce**: Color picker dan slider harus di-debounce (150-300ms) agar tidak spam re-render
4. **Image Background**: Compress/resize gambar upload sebelum simpan ke localStorage (max 500KB)
5. **Sound Preload**: Preload audio files saat app mount, bukan saat mau diputar

---

## 8. Error Handling

| Skenario | Handling |
|----------|----------|
| localStorage penuh | Tampilkan warning + offer export/download |
| File import invalid | Tampilkan error toast + contoh format yang benar |
| Image upload terlalu besar | Auto-compress atau tampilkan size limit warning |
| JSON import format salah | Validasi schema sebelum apply, tampilkan error spesifik |
| Canvas not supported | Fallback ke CSS-only wheel (sangat unlikely di browser modern) |
| 0 items di wheel | Disable tombol spin + tampilkan placeholder "Add items to start" |
