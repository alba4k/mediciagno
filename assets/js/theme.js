// Va caricato nell'<head>, prima del CSS: imposta il tema senza lampi di bianco.
// Senza una scelta salvata si segue il browser; il pulsante salva la scelta solo
// se è diversa da quella del browser, altrimenti si torna a seguirlo.
(() => {
  const KEY = 'theme';
  const system = matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;

  // localStorage può essere bloccato dalle impostazioni di privacy
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const write = (theme) => {
    try { theme ? localStorage.setItem(KEY, theme) : localStorage.removeItem(KEY); } catch {}
  };

  const show = (theme) => {
    root.dataset.theme = theme;
    document.querySelector('.theme-toggle')?.setAttribute('aria-pressed', theme === 'dark');
  };
  const apply = () => {
    const saved = read();
    show(saved === 'dark' || saved === 'light' ? saved : system.matches ? 'dark' : 'light');
  };

  apply();
  system.addEventListener('change', apply);
  addEventListener('storage', apply);   // altre schede aperte
  addEventListener('pageshow', apply);  // ritorno con il tasto Indietro

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.theme-toggle');
    toggle.hidden = false;
    apply();
    toggle.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      write(next === (system.matches ? 'dark' : 'light') ? null : next);
      show(next);
    });
  });
})();
