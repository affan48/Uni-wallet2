import { useState, useEffect } from 'react';
import { ChefHat, Clock, CheckCircle, Bell, Maximize2, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useOrders } from '@/contexts/OrderContext';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import { ThemeToggleSimple } from '@/components/ThemeToggle';

const KitchenDisplay = () => {
  const navigate = useNavigate();
  const { orders, updateOrderStatus } = useOrders();
  const [isFullscreen, setIsFullscreen] = useState(false);

  const preparingOrders = orders.filter((o) => o.status === 'preparing');
  const pendingOrders = orders.filter((o) => o.status === 'accepted');

  const startPreparing = (orderId: string) => {
    updateOrderStatus(orderId, 'preparing');
  };

  const markReady = (orderId: string) => {
    updateOrderStatus(orderId, 'ready');
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const handleSignOut = () => {
    navigate('/login');
  };

  const getTimeSince = (date: Date) => {
    const minutes = Math.floor((Date.now() - date.getTime()) / 1000 / 60);
    return `${minutes}m ago`;
  };

  return (
    <div className="min-h-screen bg-background p-4 lg:p-6">
      {/* Header */}
      <header className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl gradient-bg-accent flex items-center justify-center">
            <ChefHat className="w-6 h-6 text-accent-foreground" />
          </div>
          <div>
            <h1 className="font-display font-bold text-2xl text-foreground">Kitchen Display</h1>
            <p className="text-sm text-muted-foreground">
              {preparingOrders.length} preparing • {pendingOrders.length} pending
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-xl border border-border">
            <span className="text-sm text-muted-foreground">Live</span>
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          </div>
          <ThemeToggleSimple />
          <Button variant="secondary" size="icon" onClick={toggleFullscreen}>
            <Maximize2 className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" onClick={handleSignOut} className="text-muted-foreground hover:text-destructive">
            <LogOut className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Preparing Now */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-warning animate-pulse" />
            <h2 className="font-display font-semibold text-lg text-foreground">Preparing Now</h2>
          </div>
          <div className="space-y-4">
            {preparingOrders.length === 0 ? (
              <div className="bg-card rounded-2xl border border-border/50 p-8 text-center">
                <ChefHat className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">No orders being prepared</p>
              </div>
            ) : (
              preparingOrders.map((order) => (
                <div
                  key={order.id}
                  className="bg-warning/10 border-2 border-warning/30 rounded-2xl p-5 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-display font-bold text-2xl text-foreground">#{order.id}</p>
                      {order.tableNumber ? (
                        <p className="text-sm font-bold text-primary">Table {order.tableNumber} (Dine-in)</p>
                      ) : (
                        <p className="text-sm text-muted-foreground">{order.userName}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-warning text-warning-foreground text-sm font-medium">
                      <Clock className="w-4 h-4" />
                      {getTimeSince(order.createdAt)}
                    </div>
                  </div>

                  <div className="space-y-2">
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between bg-card/50 rounded-xl px-4 py-3"
                      >
                        <span className="font-semibold text-foreground">
                          <span className="text-xl mr-2">{item.quantity}x</span>
                          {item.name}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Button
                    variant="hero"
                    size="lg"
                    className="w-full"
                    onClick={() => markReady(order.id)}
                  >
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Mark Ready
                  </Button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Pending Queue */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-accent" />
            <h2 className="font-display font-semibold text-lg text-foreground">Pending Queue</h2>
          </div>
          <div className="space-y-4">
            {pendingOrders.length === 0 ? (
              <div className="bg-card rounded-2xl border border-border/50 p-8 text-center">
                <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">No pending orders</p>
              </div>
            ) : (
              pendingOrders.map((order) => (
                <div
                  key={order.id}
                  className="bg-card rounded-2xl border border-border/50 p-5 shadow-card space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-display font-bold text-xl text-foreground">#{order.id}</p>
                      {order.tableNumber ? (
                        <p className="text-sm font-bold text-primary">Table {order.tableNumber} (Dine-in)</p>
                      ) : (
                        <p className="text-sm text-muted-foreground">{order.userName}</p>
                      )}
                    </div>
                    <span className="px-3 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium">
                      {getTimeSince(order.createdAt)}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-foreground">
                          <span className="font-semibold">{item.quantity}x</span> {item.name}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Button
                    variant="secondary"
                    size="lg"
                    className="w-full"
                    onClick={() => startPreparing(order.id)}
                  >
                    <ChefHat className="w-5 h-5 mr-2" />
                    Start Preparing
                  </Button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Ready Orders Alert */}
      {orders.filter((o) => o.status === 'ready').length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-success text-success-foreground px-6 py-3 rounded-full shadow-lg flex items-center gap-3 animate-bounce">
          <Bell className="w-5 h-5" />
          <span className="font-semibold">Orders ready for pickup!</span>
        </div>
      )}
    </div>
  );
};

export default KitchenDisplay;
