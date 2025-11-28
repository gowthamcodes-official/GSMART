import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🛒</span>
              <span className="text-xl font-bold">GS Supermarket</span>
            </div>
            <p className="text-background/70 text-sm">
              Your trusted neighborhood supermarket for quality groceries, grains, spices, and more.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="text-background/70 hover:text-background transition-colors text-sm">
                Home
              </Link>
              <Link to="/products" className="text-background/70 hover:text-background transition-colors text-sm">
                All Products
              </Link>
              <Link to="/cart" className="text-background/70 hover:text-background transition-colors text-sm">
                Shopping Cart
              </Link>
              <Link to="/auth" className="text-background/70 hover:text-background transition-colors text-sm">
                My Account
              </Link>
            </nav>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Categories</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/products?category=grains" className="text-background/70 hover:text-background transition-colors text-sm">
                Grains & Pulses
              </Link>
              <Link to="/products?category=powder" className="text-background/70 hover:text-background transition-colors text-sm">
                Spice Powders
              </Link>
              <Link to="/products?category=rice" className="text-background/70 hover:text-background transition-colors text-sm">
                Rice Varieties
              </Link>
              <Link to="/products?category=soda" className="text-background/70 hover:text-background transition-colors text-sm">
                Beverages
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-background/70 text-sm">
                <MapPin className="h-4 w-4 flex-shrink-0" />
                <span>123 Market Street, City (Salem)</span>
              </div>
              <div className="flex items-center gap-2 text-background/70 text-sm">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>+91 9677964825</span>
              </div>
              <div className="flex items-center gap-2 text-background/70 text-sm">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span>support@gssupermarket.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-background/20 text-center text-background/60 text-sm">
          <p>© {new Date().getFullYear()} GS Supermarket. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
