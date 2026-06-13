import { useState } from 'react';
import { PackageSearch, AlertCircle, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useInventory } from '@/contexts/InventoryContext';

const VendorInventory = () => {
  const { ingredients, updateStock } = useInventory();
  const [selectedIngredient, setSelectedIngredient] = useState<string | null>(null);
  const [addQty, setAddQty] = useState<number | ''>('');

  const handleUpdateStock = (ingredientId: string) => {
    if (typeof addQty === 'number' && addQty > 0) {
      updateStock(ingredientId, addQty);
      setSelectedIngredient(null);
      setAddQty('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">Inventory Management</h1>
          <p className="text-muted-foreground mt-1">Track and update your ingredient stock</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-xl border border-border shadow-sm">
          <PackageSearch className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium">Total Items: {ingredients.length}</span>
        </div>
      </div>

      {/* Inventory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {ingredients.map((ing) => {
          const isLowStock = ing.currentStock <= ing.minStockLevel;
          
          return (
            <div 
              key={ing.id}
              className={`bg-card rounded-2xl border p-5 shadow-sm transition-all duration-200 ${
                isLowStock ? 'border-destructive/50 bg-destructive/5' : 'border-border hover:border-accent/50'
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-semibold text-foreground text-lg">{ing.name}</h3>
                  <p className="text-sm text-muted-foreground">Unit: {ing.unit}</p>
                </div>
                {isLowStock && (
                  <div className="flex items-center gap-1 text-destructive bg-destructive/10 px-2 py-1 rounded-md text-xs font-semibold">
                    <AlertCircle className="w-3 h-3" />
                    Low Stock
                  </div>
                )}
              </div>
              
              <div className="flex items-end justify-between mb-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Current Stock</p>
                  <p className={`text-2xl font-bold ${isLowStock ? 'text-destructive' : 'text-foreground'}`}>
                    {ing.currentStock}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground mb-1">Min Level</p>
                  <p className="text-sm font-medium text-foreground">{ing.minStockLevel}</p>
                </div>
              </div>

              {selectedIngredient === ing.id ? (
                <div className="flex gap-2 items-center mt-4">
                  <input
                    type="number"
                    min="1"
                    className="flex-1 rounded-md border border-input bg-transparent px-3 py-1.5 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    placeholder="Qty"
                    value={addQty}
                    onChange={(e) => setAddQty(e.target.value === '' ? '' : parseInt(e.target.value, 10))}
                  />
                  <Button size="sm" variant="hero" onClick={() => handleUpdateStock(ing.id)}>
                    Add
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => {
                    setSelectedIngredient(null);
                    setAddQty('');
                  }}>
                    Cancel
                  </Button>
                </div>
              ) : (
                <Button 
                  variant="outline" 
                  className="w-full mt-4"
                  onClick={() => setSelectedIngredient(ing.id)}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Stock
                </Button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default VendorInventory;
