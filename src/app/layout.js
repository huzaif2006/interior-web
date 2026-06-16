import { Geist, Playfair_Display, Poppins } from "next/font/google"; // Playfair import kiya
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});
const poppin = Poppins({
  variable: "--font-Poppins",
  subsets: ["latin"],
  weight: ["300","400", "500", "600", "700"]
});

export const metadata = {
  title: "Mono studio",
  description: "Luxury Interior Design Studio",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${playfair.variable} ${poppin.variable} h-full antialiased overflow-x-hidden`}
    >
      <body className="min-h-full flex flex-col">
        <main>
          <Navbar/>
          {children}
          <Footer/>
        </main>

        </body>
    </html>
  );
}