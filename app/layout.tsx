import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/manrope';
import './globals.css';

export const metadata: Metadata = {
  title: 'SMonitor for Android, built by DevDynamo',
  description: 'SMonitor is a study monitoring app. Students time each study hour and send a short brief. Parents and teachers see it. Built by DevDynamo.',
  authors: [{ name: 'DevDynamo', url: 'https://dev-dynamo-official.vercel.app' }],
  icons: { icon: '/icon.svg' },
};
export const viewport: Viewport = { themeColor: '#0B0B0E' };

const theme = `try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: theme }} /></head>
      <body>{children}</body>
    </html>
  );
}
