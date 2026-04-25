import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "CoffeeCorner",
  description: "Cafe Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-amber-50">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}