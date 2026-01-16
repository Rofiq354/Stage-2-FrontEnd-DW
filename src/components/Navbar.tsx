import { NavLink } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/useCart";

export default function Navbar() {
  const { cartCount } = useCart();
  return (
    <header className="sticky top-0 z-50 border-b bg-background">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* LOGO */}
        <NavLink to="/" className="text-lg font-bold tracking-tight">
          MiniStore
        </NavLink>

        {/* NAV MENU */}
        <nav className="flex items-center gap-6">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/products">Products</NavItem>
          <NavItem to="/products/cart" icon>
            <ShoppingCart className="h-5 w-5" />
            <span className="sr-only">Cart</span>

            {/* Cart Badge */}
            {cartCount > 0 && <Badge>{cartCount}</Badge>}
          </NavItem>
        </nav>
      </div>
    </header>
  );
}

type NavItemProps = {
  to: string;
  children: React.ReactNode;
  icon?: boolean;
};

function NavItem({ to, children, icon }: NavItemProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `
        relative flex items-center gap-2 text-sm font-medium transition
        ${
          isActive
            ? "text-foreground"
            : "text-muted-foreground hover:text-foreground"
        }
        ${icon ? "p-2" : ""}
      `
      }
    >
      {children}
    </NavLink>
  );
}

const Badge = ({ children }: { children: React.ReactNode }) => {
  return (
    <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
      {children}
    </span>
  );
};
