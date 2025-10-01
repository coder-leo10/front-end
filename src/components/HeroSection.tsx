import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-watches.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
          Festive Season Sale
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 mb-2 font-medium">
          BY VMPRIME
        </p>
        
        <p className="text-2xl md:text-3xl font-bold text-white mb-8">
          DISCOUNT UPTO <span className="text-success">40% OFF</span>
        </p>
        
        <a 
          href="/shop"
          className="bg-success hover:bg-success/90 text-success-foreground px-12 py-6 text-xl font-semibold rounded-full shadow-premium transition-all duration-300 hover:scale-105 inline-block"
        >
          SHOP NOW
        </a>
        
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <h3 className="text-white font-semibold text-lg mb-2">Premium Watches</h3>
            <p className="text-white/80">Luxury timepieces from top brands</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <h3 className="text-white font-semibold text-lg mb-2">Free Shipping</h3>
            <p className="text-white/80">On orders above Rs. 1999</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <h3 className="text-white font-semibold text-lg mb-2">COD Available</h3>
            <p className="text-white/80">Cash on delivery option</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;