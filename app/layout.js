export const metadata = {
  title: "Agrimitra",
  description: "Affordable AI-based smart farming website demo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
