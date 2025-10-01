import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { 
  ShoppingBag, 
  Users, 
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const Dashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuItems = [
    {
      icon: <ShoppingBag className="w-4 h-4" />,
      label: "Products",
      href: "/admin/products"
    },
    {
      icon: <Users className="w-4 h-4" />,
      label: "Orders",
      href: "/admin/orders"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Sidebar Toggle */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          {isSidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </Button>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 z-40 w-64 h-screen transition-transform 
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
        lg:translate-x-0 bg-card border-r border-border
      `}>
        <div className="h-full px-3 py-4 flex flex-col">
          <div className="mb-6 px-3 py-4">
            <h1 className="text-2xl font-bold text-primary">
              VM<span className="text-success bg-success px-2 py-1 text-success-foreground rounded">ADMIN</span>
            </h1>
          </div>
          
          <Separator className="mb-4" />
          
          <nav className="space-y-1 flex-1">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-accent hover:text-accent-foreground"
              >
                {item.icon}
                {item.label}
              </Link>
            ))}
          </nav>

          <Separator className="my-4" />
        </div>
      </aside>

      {/* Main Content */}
      <main className={`lg:ml-64 min-h-screen p-4 lg:p-8`}>
        <Outlet />
      </main>
    </div>
  );
};

export default Dashboard;