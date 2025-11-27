import { ShoppingCart, Plus, Minus } from 'lucide-react';
import { useState } from 'react';
import { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const categoryColors: Record<string, string> = {
    grains: 'bg-amber-100 text-amber-800',
    powder: 'bg-red-100 text-red-800',
    rice: 'bg-emerald-100 text-emerald-800',
    soda: 'bg-blue-100 text-blue-800',
  };

  const categoryEmojis: Record<string, string> = {
    grains: '🌾',
    powder: '🌶️',
    rice: '🍚',
    soda: '🥤',
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setQuantity(1);
  };

  return (
    <Card className="group overflow-hidden bg-card hover:shadow-hover transition-all duration-300 border-border/50 animate-fade-in">
      <div className="relative aspect-square bg-muted overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-6xl bg-accent/30">
          {categoryEmojis[product.category]}
        </div>
        <Badge className={`absolute top-3 left-3 ${categoryColors[product.category]}`}>
          {product.category}
        </Badge>
        {product.stock < 20 && (
          <Badge className="absolute top-3 right-3 bg-destructive text-destructive-foreground">
            Low Stock
          </Badge>
        )}
      </div>
      
      <CardContent className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
            {product.description}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-xl font-bold text-primary">₹{product.price}</span>
            <span className="text-sm text-muted-foreground">/{product.unit}</span>
          </div>
          <span className="text-xs text-muted-foreground">
            {product.stock} in stock
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center border border-border rounded-lg">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="w-8 text-center text-sm font-medium">{quantity}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
          
          <Button
            variant="cart"
            className="flex-1"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            <ShoppingCart className="h-4 w-4" />
            Add
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
