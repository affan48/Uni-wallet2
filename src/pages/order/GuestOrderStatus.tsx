import { useParams, useSearchParams, Link } from 'react-router-dom';
import { useOrders } from '@/contexts/OrderContext';
import { Clock, CheckCircle, ChefHat, Bell, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

const GuestOrderStatus = () => {
  const { orderId } = useParams();
  const [searchParams] = useSearchParams();
  const table = searchParams.get('table');
  const { orders } = useOrders();

  const order = orders.find(o => o.id === orderId);

  if (!order) {
    return (
      <div className="p-6 text-center pt-24">
        <h1 className="text-2xl font-bold mb-4">Order Not Found</h1>
        <Link to={`/order${table ? `?table=${table}` : ''}`}>
          <Button variant="default">Back to Menu</Button>
        </Link>
      </div>
    );
  }

  const getEstimatedMinutes = () => {
    if (!order.estimatedReadyTime) return 0;
    const diff = order.estimatedReadyTime.getTime() - Date.now();
    return Math.max(0, Math.ceil(diff / 60000));
  };

  const isReady = order.status === 'ready' || order.status === 'collected';

  return (
    <div className="pb-24 px-4 pt-6 space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Link to={`/order${table ? `?table=${table}` : ''}`}>
          <Button variant="ghost" size="icon" className="-ml-2">
            <ArrowLeft className="w-6 h-6" />
          </Button>
        </Link>
        <span className="font-semibold text-muted-foreground">Order #{order.id}</span>
      </div>

      {isReady ? (
        <div className="bg-success/10 border-2 border-success/30 rounded-3xl p-8 text-center space-y-4 animate-in zoom-in-95 duration-500">
          <div className="w-20 h-20 rounded-full bg-success text-success-foreground flex items-center justify-center mx-auto mb-6 shadow-lg shadow-success/30 animate-bounce">
            <Bell className="w-10 h-10" />
          </div>
          <h2 className="font-display font-extrabold text-3xl text-foreground">Order Ready! 🎉</h2>
          <p className="text-lg text-muted-foreground">
            Your food is ready and will be delivered to <span className="font-bold text-foreground">Table {table || 'your table'}</span> shortly.
          </p>
          <div className="pt-4">
             <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background text-sm font-semibold border border-border">
               <CheckCircle className="w-4 h-4 text-success" /> Enjoy your meal!
             </span>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h1 className="font-display font-extrabold text-2xl text-foreground">Preparing your food</h1>
            <p className="text-muted-foreground">The kitchen is working its magic ✨</p>
          </div>

          <div className="relative">
            {/* Progress Track */}
            <div className="absolute left-[39px] top-4 bottom-4 w-[2px] bg-border z-0" />

            {/* Steps */}
            <div className="space-y-8 relative z-10">
              <div className="flex gap-4 items-start">
                <div className="w-20 h-20 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/30 shrink-0">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <div className="pt-2">
                  <h3 className="font-display font-bold text-lg text-foreground">Order Placed</h3>
                  <p className="text-sm text-muted-foreground">We've received your order</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-20 h-20 rounded-2xl bg-accent text-accent-foreground flex items-center justify-center shadow-lg shadow-accent/30 shrink-0">
                  <ChefHat className="w-8 h-8" />
                </div>
                <div className="pt-2">
                  <h3 className="font-display font-bold text-lg text-foreground">In the Kitchen</h3>
                  <p className="text-sm text-muted-foreground">Being prepared with care</p>
                </div>
              </div>

              <div className="flex gap-4 items-start opacity-40">
                <div className="w-20 h-20 rounded-2xl bg-secondary text-muted-foreground flex items-center justify-center shrink-0">
                  <Bell className="w-8 h-8" />
                </div>
                <div className="pt-2">
                  <h3 className="font-display font-bold text-lg text-foreground">Ready</h3>
                  <p className="text-sm text-muted-foreground">Waiting to be served</p>
                </div>
              </div>
            </div>
          </div>

          <div className="premium-card rounded-3xl p-6 flex items-center justify-between border-primary/20">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium mb-1">Estimated Time</p>
                <p className="font-display font-bold text-2xl text-foreground">
                  {getEstimatedMinutes()} <span className="text-base font-medium text-muted-foreground">mins</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GuestOrderStatus;
