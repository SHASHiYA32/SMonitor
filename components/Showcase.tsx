'use client';
import { useEffect, useRef, useState } from 'react';

const items = [
  { img: 'timer', title: 'One hour at a time', text: 'A large countdown for the current hour, with pause and resume. After 60 minutes the student has 15 to write.' },
  { img: 'timeline', title: 'Nothing is guessed', text: 'Every start, pause, resume and trip to the home screen is listed with its time.' },
  { img: 'shelf', title: 'Notes on a shelf', text: 'Briefs with photos and drawings are kept as cards, sorted by subject, ready for revision.' },
  { img: 'board', title: 'Friendly competition', text: 'Each room has a leaderboard. Studying and sending briefs on time earns points.' },
  { img: 'targets', title: 'Count down to the exam', text: 'Add a target day. It appears on the home screen and a reminder arrives every morning.' },
  { img: 'room', title: 'The whole room at once', text: 'Parents and teachers see every student, who is studying now, and what they have sent.' },
];

export default function Showcase() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: '-48% 0px -48% 0px' },
    );
    list.current?.querySelectorAll('article').forEach((a) => io.observe(a));
    return () => io.disconnect();
  }, []);

  return (
    <section className="show wrap" id="features">
      <h2 data-rise>What happens inside</h2>
      <div className="show-grid">
        <div ref={list}>
          {items.map((it, i) => (
            <article key={it.img} data-i={i} className={i === active ? 'on' : ''}>
              <h3 data-rise>{it.title}</h3>
              <p data-rise>{it.text}</p>
              <div className="phone inline" data-rise><img src={`/screens/${it.img}.webp`} width={780} height={1600} loading="lazy" alt={`SMonitor screen: ${it.title}`} /></div>
            </article>
          ))}
        </div>
        <div className="stick" aria-hidden="true">
          <div className="phone">
            {items.map((it, i) => (
              <img key={it.img} src={`/screens/${it.img}.webp`} width={780} height={1600} alt="" className={i === active ? 'on' : ''} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
