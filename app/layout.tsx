import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/ui/layout/Header";
import Footer from "@/components/ui/layout/Footer";

export const metadata: Metadata = {
  title: "Pharmacy Council of India",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main style={{ minHeight: "100vh" }} className="  bg-gray-50">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
