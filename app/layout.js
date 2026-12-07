import "./globals.css";

export const metadata = {
  title: "Keon CRM",
  description: "Keon Property Client Follow-up CRM",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
