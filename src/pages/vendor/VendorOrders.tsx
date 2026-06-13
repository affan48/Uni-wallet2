import { useState } from 'react';
import { Check, X, ChefHat, Clock, Plus, Minus, Flame } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Order } from '@/data/mockData';
import { format, differenceInMinutes } from 'date-fns';
import { useInventory } from '@/contexts/InventoryContext';
import { useOrders, KitchenLoad } from '@/contexts/OrderContext';

const statusTabs = [
  { id: 'all', label: 'All Orders' },
  { id: 'placed', label: 'New' },
  { id: 'accepted', label: 'Accepted' },
  { id: 'preparing', label: 'Preparing' },
  { id: 'ready', label: 'Ready' },
];

const VendorOrders = () => {
  const { deductStockForOrder } = useInventory();
  const { orders, kitchenLoad, setKitchenLoad, updateOrderStatus, updateOrderEstimate } = useOrders();
  const [activeTab, setActiveTab] = useState('all');

  const filteredOrders = activeTab === 'all' 
    ? orders 
    : orders.filter((o) => o.status === activeTab);

  const getNextStatus = (currentStatus: Order['status']): Order['status'] | null => {
    const flow: Record<Order['status'], Order['status'] | null> = {
      placed: 'accepted',
      paid: 'preparing',
      accepted: null, // Kitchen handles this
      preparing: null, // Kitchen handles this
      ready: 'collected',
      collected: null,
    };
    return flow[currentStatus];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">Order Management</h1>
          <div className="flex items-center gap-2 mt-1">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Live updates enabled</span>
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          </div>
        </div>
        
        {/* Kitchen Load Selector */}
        <div className="flex items-center gap-2 bg-card p-1.5 rounded-xl border border-border shadow-sm">
          <div className="flex items-center gap-1.5 px-2 text-sm font-medium text-muted-foreground">
            <Flame className="w-4 h-4 text-orange-500" />
            Kitchen Load
          </div>
          <div className="flex gap-1">
            {(['low', 'normal', 'high'] as KitchenLoad[]).map((load) => (
              <button
                key={load}
                onClick={() => setKitchenLoad(load)}
                className={`px-3 py-1 text-xs font-semibold rounded-lg capitalize transition-colors ${
                  kitchenLoad === load 
                    ? load === 'high' ? 'bg-destructive text-destructive-foreground' : 'gradient-bg-accent text-accent-foreground shadow-sm'
                    : 'hover:bg-secondary text-muted-foreground'
                }`}
              >
                {load}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {statusTabs.map((tab) => {
          const count = tab.id === 'all' 
            ? orders.length 
            : orders.filter((o) => o.status === tab.id).length;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all duration-200 ${
                activeTab === tab.id
                  ? 'gradient-bg-accent text-accent-foreground shadow-lg'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              <span className="font-medium text-sm">{tab.label}</span>
              <span className={`w-5 h-5 rounded-full text-xs flex items-center justify-center ${
                activeTab === tab.id ? 'bg-white/20' : 'bg-muted'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Orders Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredOrders.map((order) => {
          let minsLeft = null;
          if (order.estimatedReadyTime && order.status === 'preparing') {
            minsLeft = differenceInMinutes(order.estimatedReadyTime, new Date());
          }

          return (
            <div
              key={order.id}
              className="bg-card rounded-2xl border border-border/50 shadow-card overflow-hidden"
            >
              {/* Order Header */}
              <div className={`px-5 py-3 flex items-center justify-between ${
                order.status === 'ready' ? 'bg-success/10' :
                order.status === 'preparing' ? 'bg-warning/10' :
                order.status === 'accepted' ? 'bg-accent/10' :
                'bg-muted/50'
              }`}>
                <div>
                  <p className="font-semibold text-foreground">#{order.id}</p>
                  <p className="text-xs text-muted-foreground">
                    {format(order.createdAt, 'h:mm a')}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                  order.status === 'ready' ? 'bg-success text-success-foreground' :
                  order.status === 'preparing' ? 'bg-warning text-warning-foreground' :
                  order.status === 'accepted' ? 'bg-accent text-accent-foreground' :
                  'bg-muted text-muted-foreground'
                }`}>
                  {order.status}
                </span>
              </div>

              {/* Customer Info */}
              <div className="px-5 py-3 border-b border-border">
                <p className="font-medium text-foreground">{order.userName}</p>
                <p className="text-sm text-muted-foreground capitalize">
                  Payment: {order.paymentMethod}
                </p>
              </div>

              {/* Items */}
              <div className="px-5 py-3 space-y-2">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm">
                    <span className="text-foreground">
                      <span className="font-medium">{item.quantity}x</span> {item.name}
                    </span>
                    <span className="text-muted-foreground">
                      Rs. {(item.price * item.quantity).toFixed(0)}
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="font-bold gradient-text">Rs. {order.total.toFixed(0)}</span>
                </div>
              </div>

              {/* Estimate Adjuster */}
              {order.status === 'preparing' && order.estimatedReadyTime && (
                <div className="px-5 py-3 bg-secondary/20 border-t border-border flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-sm font-medium">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span>Est: {minsLeft !== null && minsLeft > 0 ? `${minsLeft} min` : 'Due'}</span>
                  </div>
                  <div className="flex gap-1">
                    <Button size="icon" variant="outline" className="h-6 w-6 rounded-full" onClick={() => updateOrderEstimate(order.id, -5)}>
                      <Minus className="w-3 h-3" />
                    </Button>
                    <Button size="icon" variant="outline" className="h-6 w-6 rounded-full" onClick={() => updateOrderEstimate(order.id, 5)}>
                      <Plus className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="px-5 py-3 bg-secondary/30 flex gap-2">
                {order.status !== 'collected' && order.status !== 'ready' && (
                  <>
                    {order.status === 'placed' && (
                      <>
                        <Button
                          variant="destructive"
                          size="sm"
                          className="flex-1"
                          onClick={() => updateOrderStatus(order.id, 'placed')} // Keep original logic for Reject
                        >
                          <X className="w-4 h-4 mr-1" />
                          Reject
                        </Button>
                        <Button
                          variant="hero"
                          size="sm"
                          className="flex-1"
                          onClick={() => {
                            const next = getNextStatus(order.status);
                            if (next) updateOrderStatus(order.id, next);
                          }}
                        >
                          <Check className="w-4 h-4 mr-1" />
                          Accept
                        </Button>
                      </>
                    )}
                    {(order.status === 'accepted' || order.status === 'preparing' || order.status === 'paid') && (
                      <div className="w-full text-center py-2 text-sm font-medium text-muted-foreground flex items-center justify-center gap-2">
                        <ChefHat className="w-4 h-4" />
                        {order.status === 'preparing' ? 'In Kitchen' : 'Waiting for Kitchen'}
                      </div>
                    )}
                  </>
                )}
                {order.status === 'ready' && (
                  <Button
                    variant="hero"
                    size="sm"
                    className="w-full"
                    onClick={() => updateOrderStatus(order.id, 'collected')}
                  >
                    <Check className="w-4 h-4 mr-1" />
                    Mark Collected
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredOrders.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No orders in this category</p>
        </div>
      )}
    </div>
  );
};

export default VendorOrders;
