export const metadata = { title: "synth", description: "AI media generator" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#0E0F12", color: "#ECEDEE", fontFamily: "sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
