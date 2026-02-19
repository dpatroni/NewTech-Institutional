import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import DigitalSection from "@/components/DigitalSection/DigitalSection";
import PropertiesSection from "@/components/PropertiesSection/PropertiesSection";
import BentoGrid from "@/components/BentoGrid/BentoGrid";
import IndustrialSection from "@/components/IndustrialSection/IndustrialSection";
import Footer from "@/components/Footer/Footer";

export default function Home() {
    return (
        <main>
            <Navbar />
            <Hero />
            <DigitalSection />
            <PropertiesSection />
            <IndustrialSection />
            <BentoGrid />
            <Footer />
        </main>
    );
}
