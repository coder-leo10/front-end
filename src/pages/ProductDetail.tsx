import { useState } from "react";
import { useParams } from "react-router-dom";
import PromotionalBanner from "@/components/PromotionalBanner";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const ProductDetail = () => {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("BLUE");
  
  // Mock product data - in real app this would come from API
  const product = {
    id: 1,
    name: "Audemars Piguet Automatic Edition",
    price: "₹7,999.00",
    originalPrice: "₹8,999.00",
    rating: 4.8,
    reviews: 24,
    images: [
      "/api/placeholder/600/600",
      "/api/placeholder/600/600",
      "/api/placeholder/600/600",
      "/api/placeholder/600/600"
    ],
    colors: [
      { name: "BLUE", color: "bg-blue-500" },
      { name: "GREEN", color: "bg-green-500" },
      { name: "GOLD", color: "bg-yellow-500" }
    ],
    description: "Audemars Piguet – Men's Automatic AAA7\n\nLuxury meets performance in this bold, high-grade AP automatic timepiece.",
    features: [
      "Premium AAA7 Quality",
      "Automatic Movement",
      "Sapphire Crystal Glass",
      "Water Resistant 30m",
      "Stainless Steel Case",
      "Premium Rubber Strap"
    ]
  };

  return (
    <div className="min-h-screen">
      <PromotionalBanner />
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-lg border border-border">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square border-2 rounded-lg overflow-hidden ${
                    selectedImage === index ? "border-success" : "border-border"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
          
          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-primary mb-2">{product.name}</h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  <span className="text-success">★★★★★</span>
                  <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
                </div>
              </div>
            </div>
            
            {/* Price */}
            <div className="flex items-center gap-4">
              <span className="text-4xl font-bold text-success">{product.price}</span>
              <span className="text-xl text-muted-foreground line-through">{product.originalPrice}</span>
              <Badge className="bg-success text-success-foreground">Save 11%</Badge>
            </div>
            
            {/* Color Selection */}
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground">SELECT COLOUR: {selectedColor}</h3>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`w-12 h-12 rounded-full border-2 ${color.color} ${
                      selectedColor === color.name ? "border-success ring-2 ring-success/20" : "border-border"
                    }`}
                  />
                ))}
              </div>
            </div>
            
            {/* COD Info */}
            <Card className="bg-success/5 border-success/20">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-success rounded-full flex items-center justify-center">
                    <span className="text-success-foreground text-sm">💰</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-success">Want Cash on Delivery?</h4>
                    <p className="text-sm text-muted-foreground">
                      Pay only ₹200 now — pay the rest when your parcel arrives.
                    </p>
                    <p className="text-xs text-muted-foreground">₹200 is part of your order total (not extra).</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Action Buttons */}
            <div className="space-y-3">
              <Button className="w-full bg-success hover:bg-success/90 text-success-foreground py-4 text-lg font-semibold">
                ADD TO CART
              </Button>
              <Button variant="outline" className="w-full py-4 text-lg font-semibold">
                BUY IT NOW
              </Button>
              <Button className="w-full bg-green-600 hover:bg-green-700 text-white py-4 text-lg font-semibold">
                📱 ORDER ON WHATSAPP
              </Button>
            </div>
            
            {/* Features */}
            <div className="grid grid-cols-3 gap-4 py-6 border-t border-b border-border">
              <div className="text-center">
                <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-success">🚚</span>
                </div>
                <p className="text-sm font-medium">Free Shipping</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-success">💰</span>
                </div>
                <p className="text-sm font-medium">COD Available</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-success">🔄</span>
                </div>
                <p className="text-sm font-medium">3 Days Return & Exchange</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Product Description & Features */}
        <div className="mt-16">
          <Accordion type="single" collapsible defaultValue="description">
            <AccordionItem value="description">
              <AccordionTrigger className="text-xl font-semibold">Description</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                <div className="space-y-4">
                  <p>{product.description}</p>
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {product.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <span className="text-success">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="shipping">
              <AccordionTrigger className="text-xl font-semibold">Shipping</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Free Shipping</h4>
                    <p>Free delivery on orders above ₹1,999. Standard delivery takes 3-7 business days.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Cash on Delivery</h4>
                    <p>COD available across India. Pay ₹200 advance, rest on delivery.</p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="warranty">
              <AccordionTrigger className="text-xl font-semibold">Warranty Information</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">1 Year Warranty</h4>
                    <p>All watches come with a 1-year manufacturer warranty covering movement defects.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">What's Covered</h4>
                    <ul className="space-y-1">
                      <li>• Movement malfunction</li>
                      <li>• Manufacturing defects</li>
                      <li>• Water resistance issues</li>
                    </ul>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </main>
      
            <Footer />
    </div>
  );
};

export default ProductDetail;