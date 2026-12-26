'use client';

export default function Header() {
  const toggle = () => {
    const el = document.documentElement;
    const next = el.dataset.theme === 'light' ? 'dark' : 'light';
    el.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
  };
  return (
    <header className="header wrap">
      <a className="brand" href="#top"><img src="/icon.svg" alt="" width={34} height={34} />SMonitor<span>by DevDynamo</span></a>
      <nav aria-label="Main">
        <a href="#features">Features</a>
        <a href="#hour">Try it</a>
        <a href="#questions">Questions</a>
      </nav>
      <div className="header-end">
        <button type="button" className="theme" onClick={toggle} aria-label="Switch between dark and light">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" /></svg>
        </button>
        <a className="btn small" href="#download">Download</a>
      </div>
    </header>
  );
}
