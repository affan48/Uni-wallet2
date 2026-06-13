import { useState } from 'react';
import { Search, SlidersHorizontal, ShoppingCart, ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { categories, menuItems } from '@/data/mockData';
import MenuCard from '@/components/student/MenuCard';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useCart } from '@/contexts/CartContext';

const GuestMenu = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchParams] = useSearchParams();
  const table = searchParams.get('table');
  const navigate = useNavigate();
  const { items, total } = useCart();

  const filteredItems = menuItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleGoToCart = () => {
    navigate(`/order/cart${table ? `?table=${table}` : ''}`);
  };

  return (
    <div className="pb-28 px-4 pt-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display font-extrabold text-2xl text-foreground mb-1">Dine-in Menu</h1>
        <p className="text-muted-foreground text-sm">Order directly to your table 🍽️</p>
      </div>

      {/* Search */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search for food..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-14 rounded-2xl bg-secondary border-0 text-base font-medium placeholder:text-muted-foreground/60"
          />
        </div>
        <Button variant="secondary" size="icon" className="w-14 h-14 rounded-2xl">
          <SlidersHorizontal className="w-5 h-5" />
        </Button>
      </div>

      {/* Categories */}
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl whitespace-nowrap transition-all duration-300 ${
              activeCategory === category.id
                ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                : 'bg-secondary text-foreground hover:bg-secondary/80 border border-border/50'
            }`}
          >
            <span className="text-lg">{category.icon}</span>
            <span className="font-semibold text-sm">{category.name}</span>
          </button>
        ))}
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground font-medium">
          {filteredItems.length} items found
        </p>
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-2 gap-4">
        {filteredItems.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🔍</div>
          <p className="font-display font-bold text-foreground mb-2">No items found</p>
          <p className="text-muted-foreground text-sm">Try a different search term</p>
        </div>
      )}

      {/* Floating Cart Button */}
      {items.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-md px-4 z-50 animate-in slide-in-from-bottom-10 fade-in duration-300">
          <Button 
            variant="hero" 
            size="xl" 
            className="w-full flex items-center justify-between shadow-2xl shadow-primary/30"
            onClick={handleGoToCart}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <span className="font-bold">{items.length}</span>
              </div>
              <span className="font-semibold text-lg">View Cart</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg">Rs. {total}</span>
              <ArrowRight className="w-5 h-5 ml-1" />
            </div>
          </Button>
        </div>
      )}
    </div>
  );
};

export default GuestMenu;
