import "./globals.css";

export const metadata = {
  title: "Campus Explorer",
  description: "Student Community Portal for CHRIST University Bangalore Central Campus",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">{children}</body>
    </html>
  );
}
