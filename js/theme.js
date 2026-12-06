// Tema otomatis berdasarkan jam WIB (Asia/Jakarta): Light 05.00–16.59, Dark 17.00–04.59.
// Preferensi manual disimpan di localStorage dan tidak ditimpa jadwal otomatis.
const KEY = 'shiro-theme-pref';

export function wibHour(date = new Date()) {
  const h = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta', hour: '2-digit', hour12: false,
  }).format(date);
  return parseInt(h, 10) % 24;
}

export function autoTheme(date = new Date()) {
  const h = wibHour(date);
  return h >= 5 && h < 17 ? 'light' : 'dark';
}

export function getPref() {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'light' || v === 'dark' ? v : null;
  } catch {
    return null;
  }
}

function setPref(value) {
  try {
    if (value) localStorage.setItem(KEY, value);
    else localStorage.removeItem(KEY);
  } catch { /* penyimpanan tidak tersedia: lanjut tanpa preferensi */ }
}

export function effectiveTheme() {
  return getPref() ?? autoTheme();
}

function apply(theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}

// Mengembalikan API kontrol. onChange dipanggil setiap tema atau preferensi berubah.
export function initTheme(onChange) {
  let current = null;
  const emit = () => onChange?.({ theme: current, manual: getPref() !== null });

  const sync = (force = false) => {
    const next = effectiveTheme();
    if (next !== current || force) {
      current = next;
      apply(next);
      emit();
    }
  };

  sync(true);
  setInterval(sync, 30 * 1000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });

  return {
    toggle() {
      setPref(effectiveTheme() === 'dark' ? 'light' : 'dark');
      sync(true);
    },
    resetToAuto() {
      setPref(null);
      sync(true);
    },
  };
}
