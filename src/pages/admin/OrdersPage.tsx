import { Clock, Package, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const OrdersPage = () => {
  const orderStatuses = [
    {
      label: "All Orders",
      value: "all",
      count: 45,
    },
    {
      label: "Pending",
      value: "pending",
      count: 12,
      icon: <Clock className="w-4 h-4 text-yellow-500" />,
    },
    {
      label: "Processing",
      value: "processing",
      count: 8,
      icon: <Package className="w-4 h-4 text-blue-500" />,
    },
    {
      label: "Completed",
      value: "completed",
      count: 20,
      icon: <CheckCircle className="w-4 h-4 text-green-500" />,
    },
    {
      label: "Cancelled",
      value: "cancelled",
      count: 5,
      icon: <XCircle className="w-4 h-4 text-red-500" />,
    },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Orders</h1>
        <p className="text-muted-foreground">Manage customer orders</p>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          {orderStatuses.map((status) => (
            <TabsTrigger
              key={status.value}
              value={status.value}
              className="flex items-center gap-2"
            >
              {status.icon}
              {status.label}
              <Badge variant="secondary">{status.count}</Badge>
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="all" className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">#ORD-001</TableCell>
                <TableCell>
                  <div>
                    <div className="font-medium">John Doe</div>
                    <div className="text-sm text-muted-foreground">
                      +91 98765 43210
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <img
                      src="/placeholder.svg"
                      alt="Product"
                      className="w-12 h-12 rounded object-cover"
                    />
                    <div>
                      <div className="font-medium">
                        Dior Homme Imported Testers
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Quantity: 3
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>₹6,147.00</TableCell>
                <TableCell>
                  <Badge variant="outline" className="bg-yellow-50 text-yellow-600 border-yellow-300">
                    Pending
                  </Badge>
                </TableCell>
                <TableCell>
                  <div>
                    <div className="font-medium">Sep 26, 2025</div>
                    <div className="text-sm text-muted-foreground">
                      11:30 AM
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline">View Details</Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-3xl">
                      <DialogHeader>
                        <DialogTitle>Order #ORD-001</DialogTitle>
                        <DialogDescription>
                          View order details and update status
                        </DialogDescription>
                      </DialogHeader>
                      
                      <div className="grid grid-cols-2 gap-6 mt-4">
                        <div className="space-y-4">
                          <h3 className="font-semibold">Customer Details</h3>
                          <div className="space-y-2">
                            <div>
                              <div className="text-sm text-muted-foreground">Name</div>
                              <div>John Doe</div>
                            </div>
                            <div>
                              <div className="text-sm text-muted-foreground">Phone</div>
                              <div>+91 98765 43210</div>
                            </div>
                            <div>
                              <div className="text-sm text-muted-foreground">Email</div>
                              <div>john.doe@example.com</div>
                            </div>
                            <div>
                              <div className="text-sm text-muted-foreground">Address</div>
                              <div className="max-w-[300px]">
                                123 Main Street, Apartment 4B
                                Mumbai, Maharashtra 400001
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <h3 className="font-semibold">Order Details</h3>
                          <div className="space-y-2">
                            <div>
                              <div className="text-sm text-muted-foreground">Product</div>
                              <div>Dior Homme Imported Testers</div>
                            </div>
                            <div>
                              <div className="text-sm text-muted-foreground">Quantity</div>
                              <div>3</div>
                            </div>
                            <div>
                              <div className="text-sm text-muted-foreground">Amount</div>
                              <div>₹6,147.00</div>
                            </div>
                            <div>
                              <div className="text-sm text-muted-foreground">Status</div>
                              <Badge variant="outline" className="bg-yellow-50 text-yellow-600 border-yellow-300">
                                Pending
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6">
                        <h3 className="font-semibold mb-2">Update Status</h3>
                        <div className="flex gap-2">
                          <Button variant="outline" className="gap-2">
                            <Package className="w-4 h-4" />
                            Mark as Processing
                          </Button>
                          <Button variant="outline" className="gap-2">
                            <CheckCircle className="w-4 h-4" />
                            Mark as Completed
                          </Button>
                          <Button variant="outline" className="gap-2 hover:bg-destructive hover:text-destructive-foreground">
                            <XCircle className="w-4 h-4" />
                            Cancel Order
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default OrdersPage;