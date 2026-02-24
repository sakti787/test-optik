import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Optik Jaya - Kacamata Nyaman, Penglihatan Lebih Jelas",
  description: "Lengkapi gaya Anda dengan koleksi frame modern dan lensa berkualitas tinggi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth scroll-pt-20">
      <body className={`${poppins.variable} font-sans antialiased bg-white text-brandNavy selection:bg-brandYellow selection:text-brandNavy`}>
        {children}
      </body>
    </html>
  );
}
