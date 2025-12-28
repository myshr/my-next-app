export const metadata = {
  title: "My Website",
  description: "A simple Next.js site",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Header */}
        <header style={{ padding: "10px", background: "#f0f0f0" }}>
          <a href="/" style={{ marginRight: "10px" }}>Home</a>
          <a href="/about" style={{ marginRight: "10px" }}>About</a>
          <a href="/contact">Contact</a>
        </header>

        {/* Page content */}
        <main style={{ padding: "20px" }}>{children}</main>

        {/* Footer */}
        <footer style={{ padding: "10px", background: "#f0f0f0", marginTop: "20px" }}>
          <p>© 2025 My Website. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
