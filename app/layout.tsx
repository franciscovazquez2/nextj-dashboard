import { inter } from '@/app/ui/fonts';
import '@/app/ui/global.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`} >
        {children}
        <footer>
          hola! soy el footer
        </footer>
      </body>
      
    </html>
  );
}
