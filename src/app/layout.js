import { Josefin_Sans } from "next/font/google";
import "@/styles/globals.css";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import Aos from "@/components/Aos";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  variable: "--font-josefin",
  weight: ["100", "200", "300", "400", "500", "600", "700"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={josefin.variable}>
      <body>
       
          <Navbar />
          <Aos />
          {children}
          <Footer />

      </body>
    </html>
  );
}