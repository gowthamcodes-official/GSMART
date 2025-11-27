import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-hero opacity-95" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-30" />

      <div className="relative container mx-auto px-4 py-20 md:py-28">
        <div className="max-w-3xl space-y-6 animate-slide-up">
          <div className="inline-flex items-center gap-2 bg-background/20 backdrop-blur-sm px-4 py-2 rounded-full text-primary-foreground/90 text-sm">
            <span className="animate-pulse">🌟</span>
            <span>Fresh groceries delivered to your doorstep</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground leading-tight">
            Quality Groceries for
            <span className="block">Your Family</span>
          </h1>

          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl">
            Discover premium grains, aromatic spices, finest rice varieties, and refreshing beverages. 
            Fresh from farm to your kitchen.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link to="/products">
              <Button variant="hero" size="xl" className="bg-background text-primary hover:bg-background/90">
                Shop Now
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/products?category=grains">
              <Button
                variant="outline"
                size="xl"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
              >
                Explore Categories
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {[
            { icon: Truck, title: 'Free Delivery', desc: 'On orders above ₹500' },
            { icon: Shield, title: 'Quality Assured', desc: '100% genuine products' },
            { icon: Clock, title: 'Quick Delivery', desc: 'Same day delivery available' },
          ].map((feature, idx) => (
            <div
              key={idx}
              className="flex items-center gap-4 bg-background/10 backdrop-blur-sm rounded-xl p-4 text-primary-foreground"
            >
              <div className="p-3 bg-background/20 rounded-lg">
                <feature.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold">{feature.title}</h3>
                <p className="text-sm text-primary-foreground/70">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
