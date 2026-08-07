# 🎓 Skills Guide — Spin Wheel Application

> Panduan ini berisi keterampilan dan pengetahuan yang dibutuhkan seorang **junior web developer** untuk membangun aplikasi Spin Wheel. Setiap skill dilengkapi dengan contoh kode agar mudah dipahami.

---

## 1. HTML5 Canvas API

Canvas API digunakan untuk menggambar spin wheel. Kamu perlu memahami:

### 1.1 Dasar Canvas
```javascript
// Mendapatkan canvas context
const canvas = document.getElementById('wheel');
const ctx = canvas.getContext('2d');

// Menggambar lingkaran
ctx.beginPath();
ctx.arc(centerX, centerY, radius, startAngle, endAngle);
ctx.fill();
```

### 1.2 Menggambar Segment (Potongan Pie)
```javascript
function drawSegment(ctx, centerX, centerY, radius, startAngle, endAngle, color) {
  ctx.beginPath();
  ctx.moveTo(centerX, centerY);          // Pindah ke titik tengah
  ctx.arc(centerX, centerY, radius, startAngle, endAngle);  // Gambar arc
  ctx.closePath();                       // Tutup path
  ctx.fillStyle = color;                 // Set warna
  ctx.fill();                            // Isi warna
}
```

### 1.3 Menulis Teks di Segment
```javascript
function drawText(ctx, text, centerX, centerY, radius, angle) {
  ctx.save();
  ctx.translate(centerX, centerY);       // Pindah origin ke tengah
  ctx.rotate(angle);                     // Rotasi sesuai angle segment
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '14px Inter';
  ctx.fillText(text, radius * 0.5, 5);   // Tulis teks di tengah segment
  ctx.restore();
}
```

### Referensi:
- [MDN Canvas Tutorial](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial)

---

## 2. React Fundamentals

### 2.1 Component Structure
```jsx
// Functional component dengan props
function SpinWheel({ items, onSpin }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    // Gambar wheel setiap kali items berubah
    drawWheel(canvasRef.current, items);
  }, [items]);

  return (
    <div className="spin-wheel-container">
      <canvas ref={canvasRef} width={400} height={400} />
      <button onClick={onSpin}>SPIN!</button>
    </div>
  );
}
```

### 2.2 State Management dengan useState
```jsx
function Controller() {
  const [inputValue, setInputValue] = useState('');
  const [items, setItems] = useState([]);

  const addItem = () => {
    if (inputValue.trim()) {
      setItems([...items, {
        id: crypto.randomUUID(),
        label: inputValue.trim(),
        color: null
      }]);
      setInputValue('');
    }
  };

  return (
    <div>
      <input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Tambah item..."
      />
      <button onClick={addItem}>Add</button>
    </div>
  );
}
```

### 2.3 Context API
```jsx
// 1. Buat Context
const WheelContext = createContext();

// 2. Buat Provider
function WheelProvider({ children }) {
  const [items, setItems] = useState([]);
  const [history, setHistory] = useState([]);

  const addItem = (label) => {
    setItems(prev => [...prev, { id: crypto.randomUUID(), label, color: null }]);
  };

  const removeItem = (id) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <WheelContext.Provider value={{ items, history, addItem, removeItem }}>
      {children}
    </WheelContext.Provider>
  );
}

// 3. Gunakan di component
function MyComponent() {
  const { items, addItem } = useContext(WheelContext);
  // ...
}
```

---

## 3. CSS Variables untuk Theming

### 3.1 Definisi Variables
```css
/* index.css */
:root {
  /* Colors */
  --color-primary: oklch(0.8871 0.2122 128.5041);
  --color-background: oklch(0.9892 0.0054 117.9205);
  --color-foreground: oklch(0.2077 0.0398 265.7549);

  /* Fonts */
  --font-sans: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;

  /* Spacing & Radius */
  --radius: 1rem;
  --spacing: 0.25rem;
}

/* Dark mode */
[data-theme="dark"] {
  --color-background: oklch(0.1288 0.0406 264.6952);
  --color-foreground: oklch(0.9842 0.0034 247.8575);
}
```

### 3.2 Update Variables via JavaScript
```javascript
// Mengubah CSS variable saat runtime
function updateThemeVariable(name, value) {
  document.documentElement.style.setProperty(`--${name}`, value);
}

// Contoh: ubah warna primary
updateThemeVariable('color-primary', '#FF5733');
```

---

## 4. Custom Hooks

### 4.1 useLocalStorage
```javascript
function useLocalStorage(key, initialValue) {
  // Ambil value dari localStorage saat pertama kali
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Simpan ke localStorage setiap kali value berubah
  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
}
```

### 4.2 useSpinWheel
```javascript
function useSpinWheel(items) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState(null);

  const spin = useCallback(() => {
    if (isSpinning || items.length === 0) return;

    setIsSpinning(true);

    // Random rotasi: 5-10 putaran penuh + offset random
    const extraSpins = Math.floor(Math.random() * 5 + 5) * 360;
    const randomOffset = Math.random() * 360;
    const totalRotation = rotation + extraSpins + randomOffset;

    setRotation(totalRotation);

    // Hitung segment pemenang
    const segmentAngle = 360 / items.length;
    const normalizedAngle = (360 - (totalRotation % 360)) % 360;
    const winnerIndex = Math.floor(normalizedAngle / segmentAngle);

    // Set result setelah animasi selesai (match duration di CSS)
    setTimeout(() => {
      setResult(items[winnerIndex]);
      setIsSpinning(false);
    }, 4000); // Sesuaikan dengan CSS transition duration
  }, [items, isSpinning, rotation]);

  return { isSpinning, rotation, result, spin, setResult };
}
```

---

## 5. File Handling

### 5.1 Export JSON
```javascript
function exportConfig(data) {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = 'spinwheel-config.json';
  link.click();

  URL.revokeObjectURL(url);
}
```

### 5.2 Import JSON
```javascript
function importConfig(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        // Validasi structure
        if (!data.version || !data.items) {
          reject(new Error('Invalid config format'));
        }
        resolve(data);
      } catch (error) {
        reject(new Error('Invalid JSON file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}
```

### 5.3 Parse CSV/TXT
```javascript
function parseFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      const lines = text.split(/\r?\n/)         // Split by newline
        .map(line => line.trim())                // Trim whitespace
        .filter(line => line.length > 0);        // Remove empty lines

      const items = lines.map(label => ({
        id: crypto.randomUUID(),
        label: label,
        color: null
      }));

      resolve(items);
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}
```

---

## 6. Animation & Sound

### 6.1 CSS Transition untuk Spin
```css
.wheel-canvas-container {
  transition: transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99);
}

.wheel-canvas-container.spinning {
  /* Rotation di-set via inline style dari React */
}
```

### 6.2 Confetti Effect (Sederhana)
```javascript
function createConfetti(container) {
  const colors = ['#FF5733', '#33FF57', '#3357FF', '#FF33F5', '#F5FF33'];

  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.animationDelay = Math.random() * 2 + 's';
    confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
    container.appendChild(confetti);

    // Hapus setelah animasi selesai
    setTimeout(() => confetti.remove(), 4000);
  }
}
```

### 6.3 Sound Management
```javascript
function useSound() {
  const sounds = useRef({});

  useEffect(() => {
    // Preload sounds
    sounds.current = {
      tick: new Audio('/sounds/tick.mp3'),
      win: new Audio('/sounds/win.mp3'),
      spin: new Audio('/sounds/spin.mp3'),
    };
  }, []);

  const play = useCallback((soundName) => {
    const sound = sounds.current[soundName];
    if (sound) {
      sound.currentTime = 0;  // Reset ke awal
      sound.play().catch(() => {}); // Ignore autoplay errors
    }
  }, []);

  return { play };
}
```

---

## 7. Color Utilities

### 7.1 Generate Warna Rainbow
```javascript
function generateRainbowColors(count) {
  const colors = [];
  for (let i = 0; i < count; i++) {
    const hue = (i * 360) / count;
    colors.push(`hsl(${hue}, 70%, 60%)`);
  }
  return colors;
}
```

### 7.2 Generate Warna Pastel
```javascript
function generatePastelColors(count) {
  const colors = [];
  for (let i = 0; i < count; i++) {
    const hue = (i * 360) / count;
    colors.push(`hsl(${hue}, 60%, 80%)`);
  }
  return colors;
}
```

---

## 8. Project Setup

### 8.1 Init Project
```bash
# Buat project React dengan Vite
npx create-vite@latest ./ --template react

# Install dependencies
npm install

# Jalankan dev server
npm run dev
```

### 8.2 Folder Structure yang Harus Dibuat
```
src/
├── components/    → Semua React components
├── contexts/      → React Context providers
├── hooks/         → Custom hooks
├── utils/         → Helper functions
└── assets/        → Fonts, images, dll
```

## 10. Realtime Sync & Fullscreen API

### 10.1 Realtime Tab Sync (BroadcastChannel API)
BroadcastChannel memungkinkan 2 tab atau window pada domain yang sama untuk saling berkirim pesan secara instant secara client-side.

```javascript
// Hook untuk sync state antar Tab (Controller ↔ View Window)
function useBroadcastSync(channelName, onMessageReceived) {
  useEffect(() => {
    const channel = new BroadcastChannel(channelName);

    channel.onmessage = (event) => {
      onMessageReceived(event.data);
    };

    return () => {
      channel.close();
    };
  }, [channelName, onMessageReceived]);

  const sendMessage = useCallback((data) => {
    const channel = new BroadcastChannel(channelName);
    channel.postMessage(data);
    channel.close();
  }, [channelName]);

  return { sendMessage };
}
```

### 10.2 Fullscreen API
```javascript
function toggleFullscreen(elementRef) {
  if (!document.fullscreenElement) {
    elementRef.current?.requestFullscreen().catch(err => console.error(err));
  } else {
    document.exitFullscreen().catch(err => console.error(err));
  }
}
```

---

## 11. Project Setup

> [!TIP]
> ### Do's ✅
> - Selalu pecah component besar jadi component kecil
> - Gunakan `console.log()` untuk debug
> - Commit sering ke git
> - Baca error message dengan teliti
> - Test di browser setelah setiap perubahan kecil

> [!WARNING]
> ### Don'ts ❌
> - Jangan taruh semua code di satu file
> - Jangan skip error handling
> - Jangan hardcode values (gunakan constants)
> - Jangan copy-paste code, buat fungsi reusable
> - Jangan abaikan console warnings

> [!IMPORTANT]
> ### Debugging Checklist
> 1. Baca error message di Console browser
> 2. Cek apakah props/state sudah benar dengan React DevTools
> 3. Cek apakah Canvas context valid (`ctx !== null`)
> 4. Cek apakah CSS class name sudah benar
> 5. Cek apakah event handler terpasang dengan benar
