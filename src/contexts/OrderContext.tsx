import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Order, mockOrders, currentUser } from '@/data/mockData';
import { toast } from 'sonner';
import { supabase } from '@/lib/supabase';

export type KitchenLoad = 'low' | 'normal' | 'high';

interface OrderContextType {
  orders: Order[];
  kitchenLoad: KitchenLoad;
  setKitchenLoad: (load: KitchenLoad) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  updateOrderEstimate: (orderId: string, addedMinutes: number) => void;
  addOrder: (orderData: Pick<Order, 'items' | 'paymentMethod' | 'total' | 'tableNumber'>) => string | void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

// Helper to parse dates from Supabase
const parseOrderDates = (order: any): Order => ({
  ...order,
  createdAt: new Date(order.createdAt),
  estimatedReadyTime: order.estimatedReadyTime ? new Date(order.estimatedReadyTime) : undefined,
});

export const OrderProvider = ({ children }: { children: ReactNode }) => {
  const [kitchenLoad, setKitchenLoad] = useState<KitchenLoad>('normal');
  const [orders, setOrders] = useState<Order[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Fetch initial orders
  useEffect(() => {
    const fetchOrders = async () => {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('createdAt', { ascending: false });

      if (error) {
        console.error('Error fetching orders:', error);
        toast.error('Supabase table is missing! Please run the SQL command.');
        setOrders([]); // Empty orders if table doesn't exist
      } else if (data) {
        setOrders(data.map(parseOrderDates));
      }
      setIsInitialized(true);
    };

    fetchOrders();

    // Subscribe to realtime changes
    const channel = supabase
      .channel('public:orders')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'orders' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setOrders((prev) => {
              // Prevent duplicates if optimistic update already added it
              if (prev.some((o) => o.id === payload.new.id)) {
                return prev;
              }
              toast.info(`New order received! #${payload.new.id}`);
              return [parseOrderDates(payload.new), ...prev];
            });
          } else if (payload.eventType === 'UPDATE') {
            setOrders((prev) =>
              prev.map((o) => (o.id === payload.new.id ? parseOrderDates(payload.new) : o))
            );
          } else if (payload.eventType === 'DELETE') {
            setOrders((prev) => prev.filter((o) => o.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);
  
  // Calculate average restaurant time dynamically
  const calculateEstimatedMins = (items: Order['items'], load: KitchenLoad) => {
    let maxPrepTime = 0;
    let additionalTime = 0;
    items.forEach(item => {
      if (item.preparationTime > maxPrepTime) {
        maxPrepTime = item.preparationTime;
      }
      additionalTime += (item.quantity * 2); // 2 mins per item for handling
    });
    
    let totalPrepMins = maxPrepTime + additionalTime;
    let multiplier = 1;
    if (load === 'high') multiplier = 1.5;
    if (load === 'low') multiplier = 0.8;
    return Math.ceil(totalPrepMins * multiplier);
  };

  const addOrder = (orderData: Pick<Order, 'items' | 'paymentMethod' | 'total' | 'tableNumber'>) => {
    const mins = calculateEstimatedMins(orderData.items, kitchenLoad);
    
    const isGuest = !!orderData.tableNumber;
    
    const newOrder: any = {
      id: `ORD${Math.floor(1000 + Math.random() * 9000)}`,
      items: orderData.items,
      total: orderData.total,
      paymentMethod: orderData.paymentMethod,
      tableNumber: orderData.tableNumber || null,
      status: 'placed',
      createdAt: new Date().toISOString(),
      estimatedReadyTime: new Date(Date.now() + mins * 60000).toISOString(),
      userId: isGuest ? 'GUEST' : currentUser.id,
      userName: isGuest ? `Table ${orderData.tableNumber} Guest` : currentUser.name,
    };

    // Optimistic UI update
    setOrders((prev) => [parseOrderDates(newOrder), ...prev]);

    // Save to Supabase
    supabase.from('orders').insert([newOrder]).then(({ error }) => {
      if (error) console.error('Error saving order:', error);
    });

    return newOrder.id;
  };

  const updateOrderStatus = async (orderId: string, status: Order['status']) => {
    // Optimistic UI update
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        return { ...o, status };
      })
    );
    toast.success(`Order #${orderId} updated to ${status}`);

    // Update in Supabase
    const { error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', orderId);

    if (error) console.error('Error updating order status:', error);
  };

  const updateOrderEstimate = async (orderId: string, addedMinutes: number) => {
    const order = orders.find(o => o.id === orderId);
    if (!order || !order.estimatedReadyTime) return;

    const newTime = new Date(order.estimatedReadyTime.getTime() + addedMinutes * 60000);
    
    // Optimistic UI update
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        return { ...o, estimatedReadyTime: newTime };
      })
    );
    toast.info(`Time adjusted for Order #${orderId}`);

    // Update in Supabase
    const { error } = await supabase
      .from('orders')
      .update({ estimatedReadyTime: newTime.toISOString() })
      .eq('id', orderId);

    if (error) console.error('Error updating order estimate:', error);
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        kitchenLoad,
        setKitchenLoad,
        updateOrderStatus,
        updateOrderEstimate,
        addOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};
