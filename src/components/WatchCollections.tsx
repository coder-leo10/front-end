import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ui/product-card";
import { Product } from '@/types/product';

const WatchCollections = () => {
  const navigate = useNavigate();

  const handleViewAll = (category: 'men' | 'women') => {
    navigate(`/shop?category=${category}`);
  };

  const WatchSection = ({ title, watches, category }: { 
    title: string; 
    watches: Product[];
    category: 'men' | 'women';
  }) => (
    <section className="py-12 bg-[#F7F7F7]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">{title}</h2>
          <p className="text-[#667085]">Discover our handpicked collection of premium watches from VMPRIME</p>
        </div>
        <div className="relative -mx-4 px-4">
          <div className="flex overflow-x-auto gap-6 pb-6 hide-scrollbar snap-x snap-mandatory">
            {watches.map((product) => (
              <div key={product.id} className="snap-start">
                <ProductCard 
                  product={product}
                  variant="compact"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="text-center mt-8">
          <Button 
            variant="outline"
            className="min-w-[200px] border-[#D0D5DD] text-[#344054] hover:bg-[#F9FAFB]"
            onClick={() => handleViewAll(category)}
          >
            View All {category === 'men' ? "Men's" : "Women's"} Watches
          </Button>
        </div>
      </div>
    </section>
  );

  const watches: Record<'men' | 'women', Product[]> = {
    men: [
      {
        id: "m1",
        name: "Luxury Chronograph Watch",
        price: 2999,
        originalPrice: 4299,
        image: "/placeholder.svg",
        category: "men" as const,
        description: "Premium chronograph timepiece with elegant design",
        badge: "SALE",
        rating: 4.8,
        reviews: 124,
        type: "TIMEPIECE"
      },
      {
        id: "m2",
        name: "Classic Dress Watch",
        price: 1999,
        originalPrice: 2999,
        image: "/placeholder.svg",
        category: "men" as const,
        description: "Elegant timepiece for formal occasions",
        badge: "SALE",
        rating: 4.8,
        reviews: 89,
        type: "ELEGANCE"
      },
      {
        id: "m3",
        name: "Sports Digital Watch",
        price: 8999,
        originalPrice: 12999,
        image: "/placeholder.svg",
        category: "men" as const,
        description: "Advanced digital sports timepiece",
        badge: "SALE",
        rating: 4.9,
        reviews: 156,
        type: "ACTIVE"
      },
      {
        id: "m4",
        name: "Vintage Mechanical Watch",
        price: 8999,
        originalPrice: 12999,
        image: "/placeholder.svg",
        category: "men" as const,
        description: "Classic mechanical timepiece with heritage design",
        rating: 4.7,
        reviews: 87,
        type: "HERITAGE"
      }
    ],
    women: [
      {
        id: "w1",
        name: "Ladies Luxury Diamond Watch",
        price: 3999,
        originalPrice: 5999,
        image: "/placeholder.svg",
        category: "women" as const,
        description: "Elegant women's watch with diamond markers",
        badge: "SALE",
        rating: 4.9,
        reviews: 134,
        type: "ELEGANCE"
      },
      {
        id: "w2",
        name: "Constellation",
        price: 5499,
        image: "/placeholder.svg",
        category: "women" as const,
        description: "Luxurious timepiece with distinctive design"
      },
      {
        id: "w3",
        name: "Tank Française",
        price: 7299,
        image: "/placeholder.svg",
        category: "women" as const,
        description: "Iconic rectangular case with timeless appeal"
      },
      {
        id: "w4",
        name: "Twenty~4",
        price: 4999,
        image: "/placeholder.svg",
        category: "women" as const,
        description: "Modern elegance for the contemporary woman"
      }
    ]
  };

  return (
    <div>
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Timepieces</h2>
            <p className="text-gray-600">Discover our handpicked collection of premium watches from VMPRIME</p>
          </div>
          <div className="relative">
            <div className="flex overflow-x-auto gap-6 pb-6 -mx-4 px-4 hide-scrollbar">
              {[...watches.men, ...watches.women].slice(0, 4).map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product}
                  variant="compact"
                />
              ))}
            </div>
          </div>
          <div className="text-center mt-8">
            <Button 
              variant="outline"
              className="min-w-[200px]"
              onClick={() => navigate('/shop')}
            >
              View All Watches
            </Button>
          </div>
        </div>
      </section>

      <WatchSection 
        title="Men's Collection" 
        watches={watches.men} 
        category="men"
      />
      <WatchSection 
        title="Women's Collection" 
        watches={watches.women} 
        category="women"
      />
    </div>
  );
};

export default WatchCollections;
