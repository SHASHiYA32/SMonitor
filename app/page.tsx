import QRCode from 'qrcode';
import Motion from '@/components/Motion';
import Header from '@/components/Header';
import StudyHour from '@/components/StudyHour';
import Showcase from '@/components/Showcase';
import Film from '@/components/Film';

const APK = process.env.NEXT_PUBLIC_APK_URL?.trim() || '';
const MAIL = 'devdynamoltd@gmail.com';
const ASK = `mailto:${MAIL}?subject=${encodeURIComponent('SMonitor APK')}&body=${encodeURIComponent('Hello DevDynamo, please send me the SMonitor app for Android.')}`;
const SITE = 'https://dev-dynamo-official.vercel.app';

const faq = [
  ['Is SMonitor free?', 'Yes to start. A parent or teacher can create five study rooms for free. More rooms need SMonitor+. Payments are not open yet.'],
  ['Which phones does it run on?', 'Android phones. There is no iPhone version.'],
  ['How does a student join a room?', 'Scan the room’s QR code or type its code. No invitation email is needed.'],
  ['What happens if a student leaves the app?', 'While study time is running, the timeline records “Back to home” and how long they were away. The student is told this on the timer screen.'],
  ['Can a student take a break?', 'Yes. Study time can be paused and resumed, and the parent or teacher sees when and for how long.'],
  ['How do updates arrive?', 'The app offers new versions itself. Open your profile and tap Check for updates at any time.'],
];

export default async function Page() {
  const qr = APK ? await QRCode.toString(APK, { type: 'svg', margin: 1, color: { dark: '#0B0B0E', light: '#ffffff' } }) : '';
  const get = APK ? <a className="btn" href={APK}>Download for Android</a> : <a className="btn" href={ASK}>Ask for the app</a>;

  return (
    <Motion>
      <div className="preloader" aria-hidden="true"><span>SMonitor</span></div>
      <Header />
      <main id="top">
        <section className="hero wrap">
          <div className="hero-copy">
            <h1 className="hero-title">
              <span className="line">Study time</span>
              <span className="line">
                you can see
                <svg className="stroke" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true">
                  <path pathLength="1" d="M6 28C120 10 250 8 360 18s170 10 234-10" />
                </svg>
              </span>
            </h1>
            <p className="lead">SMonitor times each study hour, asks for a short brief, and shows parents and teachers what really happened.</p>
            <div className="actions">{get}<a className="btn ghost" href="#hour">Try a study hour</a></div>
          </div>
          <div className="hero-phones">
            <div className="phone back" data-drift="-50"><img src="/screens/home.webp" width={780} height={1600} alt="Student home screen with announcements, exam countdown and room members" /></div>
            <div className="phone front" data-drift="-130"><img src="/screens/timer.webp" width={780} height={1600} alt="Study timer counting down the current hour" /></div>
          </div>
        </section>

        <StudyHour />
        <Showcase />

        <section className="roles">
          <div className="role students">
            <h2 data-rise>For students</h2>
            <p data-rise>Join a room by QR, start the hour and write what you learned with text, photos or a drawing.</p>
            <ul>
              <li data-rise>Every brief is kept on your shelf</li>
              <li data-rise>Badges and a room leaderboard</li>
              <li data-rise>Exam countdown on your home screen</li>
              <li data-rise>A small timer that stays on top of other apps</li>
            </ul>
          </div>
          <div className="role guardians">
            <h2 data-rise>For parents and teachers</h2>
            <p data-rise>Create a room, share its code and follow each student without sitting beside them.</p>
            <ul>
              <li data-rise>See who is studying or paused right now</li>
              <li data-rise>Read each hour’s brief as it arrives</li>
              <li data-rise>A timeline of starts, pauses and time away</li>
              <li data-rise>Send announcements to the whole room</li>
            </ul>
          </div>
        </section>

        <Film />

        <section className="download wrap" id="download">
          <div>
            <h2 data-rise>Get SMonitor</h2>
            <p className="lead" data-rise>{APK ? 'Download the APK on your Android phone, or scan the code from a computer.' : 'The public download is coming soon. Ask DevDynamo and we will send you the app.'}</p>
            <div className="actions" data-rise>{get}</div>
            {qr && <div className="qr" data-rise role="img" aria-label="QR code that downloads SMonitor" dangerouslySetInnerHTML={{ __html: qr }} />}
          </div>
          <div>
            <h3 data-rise>Install it in a minute</h3>
            <ol className="steps">
              <li data-rise>Open the downloaded file on your phone.</li>
              <li data-rise>If Android asks, allow your browser to install apps.</li>
              <li data-rise>Tap Install, then open SMonitor.</li>
              <li data-rise>Choose student or teacher and create your account.</li>
            </ol>
          </div>
        </section>

        <section className="faq wrap" id="questions">
          <h2 data-rise>Questions people ask</h2>
          <div>
            {faq.map(([q, a]) => (
              <details key={q} data-rise>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <h2 className="credit"><span>Built by</span> <a href={SITE} target="_blank" rel="noreferrer">DevDynamo</a></h2>
          <p>A software collective from Sri Lanka. We design and build web and mobile products.</p>
          <div className="foot-row">
            <a href={SITE} target="_blank" rel="noreferrer">Visit our website</a>
            <a href={`mailto:${MAIL}`}>{MAIL}</a>
            <a href="tel:+94763513533">076 351 3533</a>
            <a href="#top">Back to top</a>
          </div>
          <p className="small">© 2026 DevDynamo. SMonitor screens show sample names and data.</p>
        </div>
      </footer>
    </Motion>
  );
}
