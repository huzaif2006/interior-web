import { Geist, Playfair_Display, Poppins } from "next/font/google";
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
  metadataBase: new URL(process.env.NODE_ENV === 'production' ? 'https://monostudio.space' : 'http://localhost:3000'),
  title: {
    default: "Mono Space Studio | Elite Interior Design & Architecture Studio",
    template: "%s | Mono Space Studio",
  },
  description:
    "Mono Space Studio Premium interior design & architecture studio in Pakistan. Specializing in luxury minimalist spaces, material harmony, and modern residential & commercial design.",
  keywords: [
    "Mono Space Studio",
    "Mono Space",
    "Interior Design Pakistan",
    "Architecture Studio Islamabad", 
    "Architecture Studio Karachi", 
    "Architecture Studio United States", 
    "Minimalist Interior Design",
    "Luxury Architects Pakistan",
    "Modern Home Interior",
    "Mono Space Studio",
  ],
  authors: [{ name: "Mono Space Studio" }],
  openGraph: {
    title: "Mono Space Studio | Elite Interior Design & Architecture",
    description: "Premium interior design & architecture studio specializing in luxury minimalist spaces, operating globally.",
    siteName: "Mono Space Studio",
    locale: "en_US",
    type: "website",
    
    images: [
      {
        url: '/logo.webp', 
        width: 1200,
        height: 630,
        alt: 'Mono Space Studio - Minimalist Interior Design',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },

  verification: {
    google: "4KYFr-eWTyIO4s_HdkkY7Zjad92UZ2SEUwiynkL0N24", 
  },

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