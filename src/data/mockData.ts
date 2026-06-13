// Mock data for the application

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  available: boolean;
  preparationTime: number;
}

export interface Ingredient {
  id: string;
  name: string;
  unit: string;
  currentStock: number;
  minStockLevel: number;
}

export interface Recipe {
  menuItemId: string;
  ingredients: {
    ingredientId: string;
    quantity: number;
  }[];
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'placed' | 'paid' | 'accepted' | 'preparing' | 'ready' | 'collected';
  createdAt: Date;
  estimatedReadyTime?: Date;
  userId: string;
  userName: string;
  paymentMethod: 'cod' | 'stripe' | 'unpaid';
  tableNumber?: string;
}

export interface Transaction {
  id: string;
  type: 'credit' | 'debit' | 'refund';
  amount: number;
  description: string;
  date: Date;
  orderId?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export const categories = [
  { id: 'all', name: 'All', icon: '🍽️' },
  { id: 'breakfast', name: 'Breakfast', icon: '🍳' },
  { id: 'lunch', name: 'Lunch', icon: '🍛' },
  { id: 'snacks', name: 'Snacks', icon: '🍿' },
  { id: 'beverages', name: 'Beverages', icon: '☕' },
  { id: 'desserts', name: 'Desserts', icon: '🍰' },
];

export const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Classic Breakfast',
    description: 'Eggs, toast, bacon, and hash browns',
    price: 450,
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=400',
    available: true,
    preparationTime: 15,
  },
  {
    id: '2',
    name: 'Pancake Stack',
    description: 'Fluffy pancakes with maple syrup and butter',
    price: 350,
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400',
    available: true,
    preparationTime: 10,
  },
  {
    id: '3',
    name: 'Chicken Biryani',
    description: 'Aromatic basmati rice with tender chicken',
    price: 280,
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400',
    available: true,
    preparationTime: 20,
  },
  {
    id: '4',
    name: 'Veggie Burger',
    description: 'Plant-based patty with fresh vegetables',
    price: 320,
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400',
    available: true,
    preparationTime: 12,
  },
  {
    id: '5',
    name: 'Grilled Chicken Wrap',
    description: 'Grilled chicken with veggies in a tortilla',
    price: 250,
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400',
    available: true,
    preparationTime: 10,
  },
  {
    id: '6',
    name: 'French Fries',
    description: 'Crispy golden fries with seasoning',
    price: 150,
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400',
    available: true,
    preparationTime: 8,
  },
  {
    id: '7',
    name: 'Samosa',
    description: 'Crispy pastry filled with spiced potatoes',
    price: 50,
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
    available: true,
    preparationTime: 5,
  },
  {
    id: '8',
    name: 'Cappuccino',
    description: 'Rich espresso with steamed milk foam',
    price: 180,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400',
    available: true,
    preparationTime: 5,
  },
  {
    id: '9',
    name: 'Fresh Orange Juice',
    description: 'Freshly squeezed orange juice',
    price: 120,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400',
    available: true,
    preparationTime: 3,
  },
  {
    id: '10',
    name: 'Chocolate Brownie',
    description: 'Rich chocolate brownie with walnuts',
    price: 200,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=400',
    available: true,
    preparationTime: 5,
  },
  {
    id: '11',
    name: 'Ice Cream Sundae',
    description: 'Vanilla ice cream with chocolate sauce',
    price: 250,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400',
    available: true,
    preparationTime: 5,
  },
];

export const mockIngredients: Ingredient[] = [
  { id: 'ing1', name: 'Eggs', unit: 'pcs', currentStock: 50, minStockLevel: 20 },
  { id: 'ing2', name: 'Bread Slices', unit: 'pcs', currentStock: 100, minStockLevel: 30 },
  { id: 'ing3', name: 'Bacon', unit: 'strips', currentStock: 40, minStockLevel: 15 },
  { id: 'ing4', name: 'Hash Browns', unit: 'pcs', currentStock: 30, minStockLevel: 10 },
  { id: 'ing5', name: 'Pancakes', unit: 'pcs', currentStock: 25, minStockLevel: 15 },
  { id: 'ing6', name: 'Maple Syrup', unit: 'ml', currentStock: 500, minStockLevel: 100 },
  { id: 'ing7', name: 'Chicken', unit: 'g', currentStock: 5000, minStockLevel: 1000 },
  { id: 'ing8', name: 'Basmati Rice', unit: 'g', currentStock: 10000, minStockLevel: 2000 },
  { id: 'ing9', name: 'Veggie Patty', unit: 'pcs', currentStock: 20, minStockLevel: 10 },
  { id: 'ing10', name: 'Burger Bun', unit: 'pcs', currentStock: 40, minStockLevel: 15 },
  { id: 'ing11', name: 'Tortilla Wrap', unit: 'pcs', currentStock: 30, minStockLevel: 10 },
  { id: 'ing12', name: 'Potatoes (Fries/Samosa)', unit: 'kg', currentStock: 15, minStockLevel: 5 },
  { id: 'ing13', name: 'Espresso Shots', unit: 'shots', currentStock: 80, minStockLevel: 20 },
  { id: 'ing14', name: 'Milk', unit: 'ml', currentStock: 3000, minStockLevel: 1000 },
  { id: 'ing15', name: 'Oranges', unit: 'pcs', currentStock: 60, minStockLevel: 20 },
];

export const mockRecipes: Recipe[] = [
  {
    menuItemId: '1', // Classic Breakfast
    ingredients: [
      { ingredientId: 'ing1', quantity: 2 },
      { ingredientId: 'ing2', quantity: 2 },
      { ingredientId: 'ing3', quantity: 3 },
      { ingredientId: 'ing4', quantity: 2 },
    ],
  },
  {
    menuItemId: '2', // Pancake Stack
    ingredients: [
      { ingredientId: 'ing5', quantity: 3 },
      { ingredientId: 'ing6', quantity: 50 },
    ],
  },
  {
    menuItemId: '3', // Chicken Biryani
    ingredients: [
      { ingredientId: 'ing7', quantity: 200 },
      { ingredientId: 'ing8', quantity: 150 },
    ],
  },
  {
    menuItemId: '4', // Veggie Burger
    ingredients: [
      { ingredientId: 'ing9', quantity: 1 },
      { ingredientId: 'ing10', quantity: 1 },
    ],
  },
  {
    menuItemId: '5', // Grilled Chicken Wrap
    ingredients: [
      { ingredientId: 'ing7', quantity: 150 },
      { ingredientId: 'ing11', quantity: 1 },
    ],
  },
  {
    menuItemId: '6', // French Fries
    ingredients: [
      { ingredientId: 'ing12', quantity: 0.2 }, // 200g
    ],
  },
  {
    menuItemId: '7', // Samosa
    ingredients: [
      { ingredientId: 'ing12', quantity: 0.05 }, // 50g per samosa
    ],
  },
  {
    menuItemId: '8', // Cappuccino
    ingredients: [
      { ingredientId: 'ing13', quantity: 2 },
      { ingredientId: 'ing14', quantity: 200 },
    ],
  },
  {
    menuItemId: '9', // Fresh Orange Juice
    ingredients: [
      { ingredientId: 'ing15', quantity: 4 },
    ],
  },
];

export const mockOrders: Order[] = [
  {
    id: 'ORD001',
    items: [
      { ...menuItems[2], quantity: 1 },
      { ...menuItems[7], quantity: 2 },
    ],
    total: 640,
    status: 'preparing',
    createdAt: new Date(Date.now() - 1000 * 60 * 5),
    userId: 'U001',
    userName: 'Ahmed Hassan',
    paymentMethod: 'cod',
  },
  {
    id: 'ORD002',
    items: [
      { ...menuItems[3], quantity: 1 },
      { ...menuItems[5], quantity: 1 },
    ],
    total: 470,
    status: 'paid',
    createdAt: new Date(Date.now() - 1000 * 60 * 2),
    userId: 'U002',
    userName: 'Sara Ali',
    paymentMethod: 'stripe',
  },
  {
    id: 'ORD003',
    items: [
      { ...menuItems[0], quantity: 2 },
      { ...menuItems[8], quantity: 2 },
    ],
    total: 1140,
    status: 'ready',
    createdAt: new Date(Date.now() - 1000 * 60 * 15),
    userId: 'U003',
    userName: 'Omar Khan',
    paymentMethod: 'cod',
  },
  {
    id: 'ORD004',
    items: [
      { ...menuItems[6], quantity: 4 },
      { ...menuItems[7], quantity: 1 },
    ],
    total: 380,
    status: 'placed',
    createdAt: new Date(Date.now() - 1000 * 60 * 1),
    userId: 'U004',
    userName: 'Fatima Begum',
    paymentMethod: 'cod',
  },
];

export const mockTransactions: Transaction[] = [];

export const currentUser: User = {
  id: 'U001',
  name: 'M. Affan Ahmed',
  email: '23sp-052-se@students.uitu.edu.pk',
};
