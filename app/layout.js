import './globals.css';

export const metadata = {
  title: 'Apology Interactive Story',
  description: 'Interactive apology story with a calm, emotional vibe.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
