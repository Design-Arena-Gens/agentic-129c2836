export const metadata = {
  title: "Smashed Burgers & Co — Business Model Canvas",
  description: "Investor-ready one-page business model canvas for Smashed Burgers & Co",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <style>{`
          :root { --bg: #0c0c0d; --card: #101113; --muted: #a7adb8; --brand: #f59f0b; --brand-2: #ef4444; }
          * { box-sizing: border-box; }
          html, body { margin: 0; padding: 0; background: var(--bg); color: #e9eef5; font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif; }
          .container { max-width: 1200px; margin: 0 auto; padding: 32px 20px 64px; }
          header { display: flex; align-items: center; gap: 14px; margin-bottom: 24px; }
          header img { width: 44px; height: 44px; }
          header h1 { margin: 0; font-size: 20px; font-weight: 800; letter-spacing: 0.2px; }
          header .sub { color: var(--muted); font-weight: 400; font-size: 13px; margin-top: 2px; }

          .hero { position: relative; border-radius: 16px; overflow: hidden; background: linear-gradient(180deg, rgba(10,10,11,0.9), rgba(10,10,11,0.98)); border: 1px solid rgba(255,255,255,0.06); }
          .hero-media { position: absolute; inset: 0; background-image: url('https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop'); background-size: cover; background-position: center; filter: brightness(0.5) saturate(1.2); transform: scale(1.02); }
          .hero-content { position: relative; padding: 40px 28px; display: grid; grid-template-columns: 1fr auto; gap: 20px; align-items: center; }
          .badge { display: inline-flex; gap: 8px; align-items: center; background: rgba(245,159,11,0.12); color: #ffd59c; padding: 8px 12px; border: 1px solid rgba(245,159,11,0.35); border-radius: 999px; font-size: 12px; font-weight: 600; }
          .title { font-size: 28px; font-weight: 800; margin: 8px 0 4px; letter-spacing: 0.2px; }
          .tagline { color: #d9dee7; font-size: 14px; margin: 0; }
          .kpis { display: flex; gap: 16px; }
          .kpi { background: rgba(16,17,19,0.8); border: 1px solid rgba(255,255,255,0.07); padding: 12px 14px; border-radius: 12px; min-width: 120px; }
          .kpi .n { font-size: 18px; font-weight: 800; color: #fff; }
          .kpi .l { font-size: 11px; color: var(--muted); }

          .grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 14px; margin-top: 18px; }
          .card { background: linear-gradient(180deg, rgba(16,17,19,0.95), rgba(16,17,19,0.92)); border: 1px solid rgba(255,255,255,0.07); border-radius: 14px; padding: 16px; min-height: 120px; position: relative; overflow: hidden; }
          .card h3 { margin: 0 0 8px; font-size: 14px; letter-spacing: 0.2px; text-transform: uppercase; color: #f5f7fb; }
          .card h3 .accent { width: 8px; height: 8px; display: inline-block; border-radius: 2px; margin-right: 8px; background: var(--brand); box-shadow: 0 0 0 3px rgba(245,159,11,0.15); }
          .card ul { margin: 0; padding-left: 18px; display: grid; gap: 6px; font-size: 14px; color: #d1d7e1; }
          .card li { line-height: 1.4; }
          .muted { color: var(--muted); }
          .footer { text-align: center; color: var(--muted); font-size: 12px; margin-top: 28px; }

          @media (max-width: 980px) {
            .hero-content { grid-template-columns: 1fr; }
            .kpis { flex-wrap: wrap; }
            .grid { grid-template-columns: 1fr; }
          }
        `}</style>
        <div className="container">
          <header>
            <img src="/logo.svg" alt="Smashed Burgers & Co logo" />
            <div>
              <h1>Smashed Burgers & Co</h1>
              <div className="sub">Kerala’s authentic American smashed burger joint</div>
            </div>
          </header>
          {children}
          <div className="footer">© {new Date().getFullYear()} Smashed Burgers & Co · Investor Brief</div>
        </div>
      </body>
    </html>
  );
}
