import "./globals.css";
import { LiffProvider } from '../components/liff-provider'

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <title>LIFF App</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <main>
          <LiffProvider>{children}</LiffProvider>
        </main>
      </body>
    </html>
  );
}

export default Layout;
