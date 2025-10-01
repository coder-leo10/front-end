import PromotionalBanner from "@/components/PromotionalBanner";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import WatchCollections from "@/components/WatchCollections";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <PromotionalBanner />
      <Header />
      <HeroSection />
      <WatchCollections />
      <Footer />
    </div>
  );
};

export default Index;
