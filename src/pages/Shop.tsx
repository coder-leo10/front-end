import { useState } from "react";
import { Link } from "react-router-dom";
import PromotionalBanner from "@/components/PromotionalBanner";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedGender, setSelectedGender] = useState("All");
  
  const categories = ["All", "Luxury", "Sports", "Digital", "Classic"];
  const genders = ["All", "Men", "Women"];
  
  const products = [
    {
      id: 1,
      name: "Audemars Piguet Automatic Edition",
      price: "7,999.00",
      originalPrice: "8,999.00",
      image: "/placeholder.svg",
      category: "Luxury",
      gender: "Men",
      badge: "SALE",
      rating: 4.8,
      reviews: 24,
      description: "Audemars Piguet – Men's Automatic AAA7 Luxury meets performance in this bold, high-grade AP automatic timepiece.",
      features: [
        "Premium AAA7 Quality",
        "Automatic Movement",
        "Sapphire Crystal Glass",
        "Water Resistant 30m",
        "Stainless Steel Case",
        "Premium Rubber Strap"
      ],
      colors: [
        { name: "BLUE", color: "bg-[#2E90FA]" },
        { name: "GREEN", color: "bg-[#12B76A]" },
        { name: "GOLD", color: "bg-[#F79009]" }
      ]
    },
    {
      id: 2,
      name: "Rolex Submariner AAA",
      price: "9,999.00",
      originalPrice: "12,999.00",
      image: "/api/placeholder/400/400",
      category: "Luxury",
      gender: "Men",
      badge: "Premium"
    },
    {
      id: 3,
      name: "G-Shock Sports Edition",
      price: "3,999.00",
      originalPrice: "4,999.00",
      image: "/api/placeholder/400/400",
      category: "Sports",
      gender: "Men",
      badge: "New"
    },
    {
      id: 4,
      name: "Apple Watch Series 9",
      price: "15,999.00",
      originalPrice: "18,999.00",
      image: "/api/placeholder/400/400",
      category: "Digital",
      gender: "All",
      badge: "Trending"
    },
    {
      id: 5,
      name: "Omega Speedmaster AAA",
      price: "8,999.00",
      originalPrice: "11,999.00",
      image: "/api/placeholder/400/400",
      category: "Luxury",
      gender: "Women",
      badge: "Sale"
    },
    {
      id: 6,
      name: "Casio Vintage Gold",
      price: "2,999.00",
      originalPrice: "3,999.00",
      image: "/api/placeholder/400/400",
      category: "Classic",
      gender: "Women",
      badge: "Retro"
    }
  ];
  
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesGender = selectedGender === "All" || product.gender === selectedGender || product.gender === "All";
    return matchesCategory && matchesGender;
  });

  return (
    <div className="min-h-screen">
      <PromotionalBanner />
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-4">Premium Watch Collection</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover our curated selection of luxury timepieces, from classic elegance to modern innovation.
          </p>
        </div>
        
        {/* Category Filter */}
        <div className="space-y-4 mb-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full transition-all duration-200 font-medium ${
                  selectedCategory === category
                    ? "bg-success text-success-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-success/20"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          
          {/* Gender Filter */}
          <div className="flex flex-wrap justify-center gap-4">
            {genders.map((gender) => (
              <button
                key={gender}
                onClick={() => setSelectedGender(gender)}
                className={`px-6 py-2 rounded-full transition-all duration-200 font-medium ${
                  selectedGender === gender
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-primary/20"
                }`}
              >
                {gender}
              </button>
            ))}
          </div>
        </div>
        
        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-[1200px] mx-auto">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden group hover:shadow-lg transition-shadow bg-white w-full max-w-[280px] mx-auto">
              <div className="relative">
                <div className="aspect-square bg-[#F7F7F7] w-full h-[220px]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                {product.badge && (
                  <Badge className="absolute top-2 right-2 bg-[#12B76A] text-white uppercase px-3 py-1 rounded-md font-medium">
                    {product.badge}
                  </Badge>
                )}
              </div>
              
              <CardContent className="p-3 space-y-2">
                <div className="uppercase text-xs font-medium text-[#12B76A]">
                  {product.category}
                </div>
                <h3 className="font-medium text-base text-[#101828] line-clamp-1">{product.name}</h3>
                
                <div className="flex items-center gap-2">
                  {product.rating && (
                    <div className="flex items-center gap-1">
                      <span className="text-[#FDB022] text-xs">★</span>
                      <span className="font-medium text-xs">{product.rating}</span>
                      <span className="text-xs text-[#667085]">({product.reviews})</span>
                    </div>
                  )}
                </div>
                
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <div className="flex items-baseline gap-0.5">
                    <span className="text-sm font-medium text-[#101828]">₹</span>
                    <span className="text-lg font-semibold text-[#101828]">{product.price.replace('₹', '').trim()}</span>
                  </div>
                  {product.originalPrice && (
                    <>
                      <div className="flex items-baseline gap-0.5">
                        <span className="text-xs text-[#667085]">₹</span>
                        <span className="text-sm text-[#667085] line-through">{product.originalPrice.replace('₹', '').trim()}</span>
                      </div>
                      <span className="text-[#12B76A] text-xs font-medium">
                        {Math.round(((parseFloat(product.originalPrice.replace(/[₹,]/g, '')) - 
                                    parseFloat(product.price.replace(/[₹,]/g, ''))) / 
                                    parseFloat(product.originalPrice.replace(/[₹,]/g, ''))) * 100)}% OFF
                      </span>
                    </>
                  )}
                </div>
                
                <Link 
                  to={`/products/${product.id}`}
                  className="block w-full text-center py-2 bg-[#101828] text-white text-sm rounded hover:bg-[#101828]/90 transition-colors font-medium"
                >
                  View Details
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 py-16 border-t border-border">
          <div className="text-center">
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-success text-2xl">🚚</span>
            </div>
            <h3 className="font-semibold text-foreground mb-2">Free Shipping</h3>
            <p className="text-muted-foreground">Free delivery on orders above ₹1,999</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-success text-2xl">💰</span>
            </div>
            <h3 className="font-semibold text-foreground mb-2">COD Available</h3>
            <p className="text-muted-foreground">Cash on delivery option available</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-success text-2xl">🔄</span>
            </div>
            <h3 className="font-semibold text-foreground mb-2">3 Days Return</h3>
            <p className="text-muted-foreground">Easy return & exchange policy</p>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Shop;