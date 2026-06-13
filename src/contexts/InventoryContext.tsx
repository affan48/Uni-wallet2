import { createContext, useContext, useState, ReactNode } from 'react';
import { Ingredient, Recipe, mockIngredients, mockRecipes, CartItem } from '@/data/mockData';
import { toast } from 'sonner';

interface InventoryContextType {
  ingredients: Ingredient[];
  recipes: Recipe[];
  updateStock: (ingredientId: string, quantityToAdd: number) => void;
  deductStockForOrder: (items: CartItem[]) => boolean;
  getLowStockIngredients: () => Ingredient[];
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

export const InventoryProvider = ({ children }: { children: ReactNode }) => {
  const [ingredients, setIngredients] = useState<Ingredient[]>(mockIngredients);
  const [recipes] = useState<Recipe[]>(mockRecipes);

  const updateStock = (ingredientId: string, quantityToAdd: number) => {
    setIngredients((prev) =>
      prev.map((ing) =>
        ing.id === ingredientId
          ? { ...ing, currentStock: ing.currentStock + quantityToAdd }
          : ing
      )
    );
    toast.success('Stock updated successfully');
  };

  // Returns true if deduction was successful, false if not enough stock
  const deductStockForOrder = (items: CartItem[]): boolean => {
    // First, verify we have enough stock for all items
    const requiredIngredients = new Map<string, number>();

    items.forEach((item) => {
      const recipe = recipes.find((r) => r.menuItemId === item.id);
      if (recipe) {
        recipe.ingredients.forEach((ing) => {
          const currentReq = requiredIngredients.get(ing.ingredientId) || 0;
          requiredIngredients.set(ing.ingredientId, currentReq + ing.quantity * item.quantity);
        });
      }
    });

    let hasEnoughStock = true;
    const lowStockAlerts: string[] = [];

    requiredIngredients.forEach((requiredQty, ingredientId) => {
      const ingredient = ingredients.find((i) => i.id === ingredientId);
      if (!ingredient || ingredient.currentStock < requiredQty) {
        hasEnoughStock = false;
      }
    });

    if (!hasEnoughStock) {
      toast.error('Insufficient stock to prepare this order.');
      return false;
    }

    // Deduct stock
    setIngredients((prev) => {
      const nextIngredients = prev.map((ing) => {
        const requiredQty = requiredIngredients.get(ing.id) || 0;
        const newStock = ing.currentStock - requiredQty;
        
        // Track if this deduction puts us below minStockLevel
        if (newStock > 0 && newStock <= ing.minStockLevel && ing.currentStock > ing.minStockLevel) {
          lowStockAlerts.push(ing.name);
        }
        
        return {
          ...ing,
          currentStock: newStock,
        };
      });
      return nextIngredients;
    });

    if (lowStockAlerts.length > 0) {
      toast.warning(`Low stock warning for: ${lowStockAlerts.join(', ')}`);
    }

    return true;
  };

  const getLowStockIngredients = () => {
    return ingredients.filter((ing) => ing.currentStock <= ing.minStockLevel);
  };

  return (
    <InventoryContext.Provider
      value={{
        ingredients,
        recipes,
        updateStock,
        deductStockForOrder,
        getLowStockIngredients,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
};

export const useInventory = () => {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }
  return context;
};
