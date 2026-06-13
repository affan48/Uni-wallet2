import { useEffect, useState } from 'react';
import { Clock, CheckCircle, ChefHat, Package, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';
import { useOrders } from '@/contexts/OrderContext';
import { format, differenceInMinutes, differenceInSeconds } from 'date-fns';

const statusConfig = {
  placed: { icon: Clock, color: 'bg-muted text-muted-foreground', label: 'Order Placed' },
  paid: { icon: CheckCircle, color: 'bg-success/15 text-success', label: 'Payment Confirmed' },
  accepted: { icon: Package, color: 'bg-accent/15 text-accent', label: 'Accepted' },
  preparing: { icon: ChefHat, color: 'bg-warning/15 text-warning', label: 'Preparing' },
  ready: { icon: CheckCircle, color: 'bg-success/15 text-success', label: 'Ready for Pickup' },
  collected: { icon: CheckCircle, color: 'bg-muted text-muted-foreground', label: 'Collected' },
};

const StudentOrders = () => {
  const { orders, kitchenLoad } = useOrders();
  const activeOrders = orders.filter((o) => o.status !== 'collected');
  const pastOrders = orders.filter((o) => o.status === 'collected');

  // Trigger a re-render every minute for countdown timers
  const [, setTick] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setTick((t) => t + 1), 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="pb-24 px-4 pt-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display font-extrabold text-2xl text-foreground mb-1">My Orders</h1>
        <p className="text-muted-foreground text-sm">Track your orders in real-time 📦</p>
      </div>

      {/* Kitchen Load Banner */}
      {kitchenLoad === 'high' && (
        <div className="bg-destructive/10 border border-destructive/20 text-destructive p-3 rounded-xl flex items-center gap-2">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm font-medium">The kitchen is currently experiencing high load. Expected slight delays in order preparation.</p>
        </div>
      )}

      {/* Active Orders */}
      {activeOrders.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            <h2 className="font-display font-bold text-foreground">Active Orders</h2>
          </div>
          {activeOrders.map((order) => {
            const status = statusConfig[order.status];
            const StatusIcon = status.icon;
            const steps = ['placed', 'paid', 'preparing', 'ready'];
            const currentIdx = steps.indexOf(order.status);
            
            let timeEstimateStr = null;
            if (order.estimatedReadyTime && ['placed', 'paid', 'accepted', 'preparing'].includes(order.status)) {
              const mins = differenceInMinutes(order.estimatedReadyTime, new Date());
              if (mins > 0) {
                timeEstimateStr = `Ready in approx. ${mins} min${mins > 1 ? 's' : ''}`;
              } else {
                timeEstimateStr = 'Almost ready...';
              }
            }

            return (
              <div
                key={order.id}
                className="premium-card rounded-2xl p-5 space-y-5"
              >
                {/* Order Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display font-bold text-lg text-foreground">#{order.id}</p>
                    <p className="text-sm text-muted-foreground">
                      {format(order.createdAt, 'MMM d, h:mm a')}
                    </p>
                  </div>
                  <div className={`flex flex-col items-end gap-1`}>
                    <div className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold ${status.color}`}>
                      <StatusIcon className="w-4 h-4" />
                      {status.label}
                    </div>
                  </div>
                </div>

                {/* Estimated Time Highlight */}
                {timeEstimateStr && (
                  <div className="bg-warning/10 border border-warning/20 p-3 rounded-xl flex items-center justify-center gap-2 text-warning-foreground font-bold">
                    <Clock className="w-5 h-5 animate-pulse" />
                    <span>{timeEstimateStr}</span>
                  </div>
                )}

                {/* Progress Steps */}
                <div className="relative pt-2">
                  <div className="flex justify-between mb-3">
                    {steps.map((step, idx) => {
                      const isCompleted = idx <= currentIdx;
                      const isCurrent = idx === currentIdx;
                      
                      return (
                        <div
                          key={step}
                          className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                            isCompleted
                              ? 'gradient-bg-accent text-white shadow-lg'
                              : 'bg-secondary text-muted-foreground'
                          } ${isCurrent ? 'scale-110 ring-4 ring-accent/20' : ''}`}
                        >
                          {idx + 1}
                        </div>
                      );
                    })}
                  </div>
                  <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full gradient-bg-accent transition-all duration-700 ease-out rounded-full"
                      style={{
                        width: `${((currentIdx + 1) / steps.length) * 100}%`,
                      }}
                    />
                  </div>
                  <div className="flex justify-between mt-2 text-[10px] text-muted-foreground font-medium">
                    <span>Placed</span>
                    <span>Paid</span>
                    <span>Preparing</span>
                    <span>Ready</span>
                  </div>
                </div>

                {/* Items */}
                <div className="space-y-2 pt-2 border-t border-border/50">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        <span className="font-semibold text-foreground">{item.quantity}x</span> {item.name}
                      </span>
                      <span className="font-semibold text-foreground">
                        Rs. {(item.price * item.quantity).toFixed(0)}
                      </span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between pt-3 border-t border-border/50">
                    <span className="font-display font-bold text-foreground">Total</span>
                    <span className="font-display font-extrabold gradient-text text-lg">Rs. {order.total.toFixed(0)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Past Orders */}
      <div className="space-y-4">
        <h2 className="font-display font-bold text-foreground">Order History</h2>
        {pastOrders.length === 0 ? (
          <div className="premium-card rounded-2xl p-8 text-center">
            <div className="text-4xl mb-3">📋</div>
            <p className="text-muted-foreground">No past orders yet</p>
          </div>
        ) : (
          pastOrders.map((order) => (
            <div
              key={order.id}
              className="premium-card rounded-2xl p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-xl">
                  🍽️
                </div>
                <div>
                  <p className="font-display font-bold text-foreground">#{order.id}</p>
                  <p className="text-sm text-muted-foreground">
                    {format(order.createdAt, 'MMM d, yyyy')} • {order.items.length} items
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-display font-bold text-foreground">Rs. {order.total.toFixed(0)}</span>
                <ArrowRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default StudentOrders;
