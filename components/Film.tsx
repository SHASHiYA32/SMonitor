'use client';
import { useEffect, useRef, useState } from 'react';

export default function Film() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = video.current;
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <section className="film wrap">
      <div>
        <h2 data-rise>See it in 25 seconds</h2>
        <p className="lead" data-rise>From joining a room to the first brief on the shelf.</p>
        <div className="actions" data-rise>
          <button type="button" className="btn ghost" onClick={() => { const v = video.current!; if (v.paused) v.play().catch(() => {}); else v.pause(); }}>{playing ? 'Pause video' : 'Play video'}</button>
          <button type="button" className="btn ghost" aria-pressed={!muted} onClick={() => setMuted(!muted)}>{muted ? 'Turn sound on' : 'Turn sound off'}</button>
        </div>
      </div>
      <div className="film-frame">
        <video ref={video} src="/promo.mp4" poster="/screens/home.webp" muted={muted} loop playsInline preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} aria-label="SMonitor promotional video" />
      </div>
    </section>
  );
}
