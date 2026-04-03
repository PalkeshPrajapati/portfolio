import './globals.css';

export const metadata = {
  title: 'Palkesh Prajapati | Web Developer',
  description: 'Portfolio of Palkesh Prajapati, Web Developer & Student at SGSITS Indore.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
