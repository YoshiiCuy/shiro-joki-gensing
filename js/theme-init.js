// Menerapkan tema sebelum render pertama agar tidak ada kedipan.
// Dimuat sebagai script biasa di <head> (bukan inline) agar sesuai CSP script-src 'self'.
(function () {
  try {
    var p = localStorage.getItem('shiro-theme-pref');
    var h = parseInt(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jakarta', hour: '2-digit', hour12: false }).format(new Date()), 10) % 24;
    var t = (p === 'light' || p === 'dark') ? p : (h >= 5 && h < 17 ? 'light' : 'dark');
    document.documentElement.dataset.theme = t;
    document.documentElement.style.colorScheme = t;
  } catch (e) {}
})();
