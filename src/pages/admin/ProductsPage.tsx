import { useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface Color {
  name: string;
  color: string;
}

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  category: string;
  badge: string;
  colors: Color[];
  description: string;
  features: string[];
}

const ProductsPage = () => {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [colors, setColors] = useState<Color[]>([]);
  const [newColor, setNewColor] = useState({ name: "", color: "" });

  const handleEdit = (product: Product) => {
    setSelectedProduct(product);
    setColors(product.colors);
    setIsAddDialogOpen(true);
  };

  const addColor = () => {
    if (newColor.name && newColor.color) {
      setColors([...colors, newColor]);
      setNewColor({ name: "", color: "" });
    }
  };

  const removeColor = (index: number) => {
    setColors(colors.filter((_, i) => i !== index));
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Products</h1>
          <p className="text-muted-foreground">Manage your product inventory</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => {
              setSelectedProduct(null);
              setColors([]);
            }}>
              <Plus className="w-4 h-4 mr-2" />
              Add Product
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {selectedProduct ? "Edit Product" : "Add New Product"}
              </DialogTitle>
              <DialogDescription>
                Fill in the product details below
              </DialogDescription>
            </DialogHeader>
            <form className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Product Name</Label>
                  <Input 
                    id="name" 
                    placeholder="Enter product name" 
                    defaultValue={selectedProduct?.name}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Input 
                    id="category" 
                    placeholder="Product category" 
                    defaultValue={selectedProduct?.category}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="price">Price</Label>
                  <Input 
                    id="price" 
                    type="number" 
                    placeholder="Current price" 
                    defaultValue={selectedProduct?.price}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="originalPrice">Original Price</Label>
                  <Input
                    id="originalPrice"
                    type="number"
                    placeholder="Original price"
                    defaultValue={selectedProduct?.originalPrice}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Product description"
                  className="min-h-[100px]"
                  defaultValue={selectedProduct?.description}
                />
              </div>

              <div className="space-y-2">
                <Label>Product Images</Label>
                <div className="grid grid-cols-4 gap-4">
                  {[1, 2, 3, 4].map((index) => (
                    <div
                      key={index}
                      className="aspect-square border-2 border-dashed border-border rounded-lg flex items-center justify-center cursor-pointer hover:border-primary"
                    >
                      <Plus className="w-6 h-6 text-muted-foreground" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Colors</Label>
                <div className="flex gap-4 mb-2">
                  <Input
                    placeholder="Color name (e.g., Blue)"
                    value={newColor.name}
                    onChange={(e) =>
                      setNewColor({ ...newColor, name: e.target.value })
                    }
                  />
                  <Input
                    type="color"
                    className="w-20"
                    value={newColor.color}
                    onChange={(e) =>
                      setNewColor({ ...newColor, color: e.target.value })
                    }
                  />
                  <Button type="button" onClick={addColor}>
                    Add Color
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {colors.map((color, index) => (
                    <Badge
                      key={index}
                      className="flex items-center gap-2"
                      variant="outline"
                    >
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: color.color }}
                      />
                      {color.name}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-4 w-4 hover:bg-destructive hover:text-destructive-foreground"
                        onClick={() => removeColor(index)}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Features</Label>
                <Textarea
                  placeholder="Enter features (one per line)"
                  className="min-h-[100px]"
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsAddDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">Save Product</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Products Table */}
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Image</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Colors</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>
                <img
                  src="/placeholder.svg"
                  alt="Product"
                  className="w-12 h-12 rounded object-cover"
                />
              </TableCell>
              <TableCell className="font-medium">
                Audemars Piguet Automatic Edition
              </TableCell>
              <TableCell>Luxury</TableCell>
              <TableCell>₹7,999.00</TableCell>
              <TableCell>
                <div className="flex gap-1">
                  <span className="w-4 h-4 rounded-full bg-blue-500" />
                  <span className="w-4 h-4 rounded-full bg-green-500" />
                  <span className="w-4 h-4 rounded-full bg-yellow-500" />
                </div>
              </TableCell>
              <TableCell>
                <div className="flex gap-2">
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={() => handleEdit({
                      id: 1,
                      name: "Audemars Piguet Automatic Edition",
                      price: 7999,
                      originalPrice: 8999,
                      image: "/placeholder.svg",
                      category: "Luxury",
                      badge: "Sale",
                      colors: [
                        { name: "BLUE", color: "#3B82F6" },
                        { name: "GREEN", color: "#22C55E" },
                        { name: "GOLD", color: "#EAB308" }
                      ],
                      description: "Luxury meets performance in this bold, high-grade AP automatic timepiece.",
                      features: [
                        "Premium AAA7 Quality",
                        "Automatic Movement",
                        "Sapphire Crystal Glass",
                        "Water Resistant 30m",
                        "Stainless Steel Case",
                        "Premium Rubber Strap"
                      ]
                    })}
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:text-destructive-foreground hover:bg-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default ProductsPage;