import Banner from "@/Components/Banner";
import BrandLogo from "@/Components/BrandLogo";
import Features from "@/Components/Features";
import CryptoSection from "@/Components/CryptoSection";
import CtaSection from "@/Components/CtaSection";


export default function Home() {
  return (
    <div>
      <Banner />
      <BrandLogo/>
      <Features />
      <CryptoSection />
      <CtaSection />
    </div>
  );
}
