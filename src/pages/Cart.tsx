import { Minus, Plus, X } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";

const Cart = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold text-foreground">Your Cart</h1>
              <Button variant="ghost" size="icon">
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Cart Item */}
            <Card className="p-4 mb-4">
              <div className="flex items-start gap-4">
                <img
                  src="/placeholder.svg"
                  alt="Product"
                  className="w-24 h-24 object-cover rounded-md"
                />
                <div className="flex-1">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground">Dior Homme Imported Testers</h3>
                      <p className="text-sm text-muted-foreground mt-1">Product Code: DH-001</p>
                    </div>
                    <Button variant="ghost" size="icon">
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-2 bg-secondary rounded-md">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="w-8 text-center">3</span>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    <p className="font-semibold text-foreground">Rs. 6,147.00</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:w-1/3">
            <Card className="p-6">
              <h2 className="text-xl font-bold text-foreground mb-6">Order Summary</h2>
              
              {/* Customer Details */}
              <div className="space-y-4 mb-6">
                <Input placeholder="Full Name" />
                <Input placeholder="Phone Number" />
                <Input placeholder="Email Address" />
                <Textarea placeholder="Delivery Address" className="min-h-[100px]" />
                <Textarea placeholder="Leave A Note With Order" className="min-h-[80px]" />
              </div>

              {/* Price Details */}
              <div className="space-y-3 border-t border-border pt-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">Rs. 6,147.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Discount</span>
                  <span className="text-destructive">-Rs. 614.70</span>
                </div>
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>Rs. 5,532.30</span>
                </div>
              </div>

              {/* Checkout Button */}
              <Button className="w-full mt-6 bg-primary text-primary-foreground hover:bg-primary/90 py-6">
                BUY NOW
              </Button>
              
              <Link to="/shop">
                <Button variant="outline" className="w-full mt-4 py-6">
                  SHOP MORE
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Cart;