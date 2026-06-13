import { useState } from 'react';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ArrowLeft, Banknote, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { useOrders } from '@/contexts/OrderContext';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';

const GuestCart = () => {
  const { items, updateQuantity, removeItem, total, clearCart } = useCart();
  const { addOrder } = useOrders();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const table = searchParams.get('table');

  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'stripe'>('cod');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckout = () => {
    if (paymentMethod === 'stripe') {
      setIsProcessing(true);
      toast.info('Redirecting to Stripe checkout...');
      // Simulate Stripe redirect and return
      setTimeout(() => {
        const orderId = addOrder({
          items,
          total,
          paymentMethod: 'stripe',
          tableNumber: table || undefined,
        });
        toast.success('Payment successful! Order placed! 🎉');
        clearCart();
        setIsProcessing(false);
        navigate(`/order/status/${orderId}${table ? `?table=${table}` : ''}`);
      }, 1500);
      return;
    }

    const orderId = addOrder({
      items,
      total,
      paymentMethod: 'cod',
      tableNumber: table || undefined,
    });
    
    toast.success('Order placed successfully! 🎉');
    clearCart();
    // Navigate to status page with the new order ID
    navigate(`/order/status/${orderId}${table ? `?table=${table}` : ''}`);
  };

  if (items.length === 0) {
    return (
      <div className="pb-24 px-4 pt-6 flex flex-col items-center justify-center min-h-[70vh]">
        <div className="w-24 h-24 rounded-3xl bg-secondary flex items-center justify-center mb-6">
          <ShoppingBag className="w-12 h-12 text-muted-foreground" />
        </div>
        <h2 className="font-display font-bold text-xl text-foreground mb-2">Your Cart is Empty</h2>
        <p className="text-muted-foreground text-center mb-8 max-w-xs">Add some delicious items from our menu to get started</p>
        <Link to={`/order${table ? `?table=${table}` : ''}`}>
          <Button variant="hero" size="lg">
            Back to Menu
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-52 px-4 pt-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="-ml-2">
          <ArrowLeft className="w-6 h-6" />
        </Button>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-extrabold text-2xl text-foreground mb-1">Your Cart</h1>
          <p className="text-muted-foreground text-sm">{items.length} items</p>
        </div>
        <Button variant="ghost" size="sm" onClick={clearCart} className="text-destructive font-semibold">
          Clear All
        </Button>
      </div>

      {/* Cart Items */}
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="premium-card rounded-2xl p-4 flex gap-4"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-24 h-24 rounded-xl object-cover"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-display font-bold text-foreground mb-1 line-clamp-1">{item.name}</h3>
              <p className="text-sm text-primary font-bold mb-3">Rs. {item.price}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 bg-secondary rounded-xl p-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-8 h-8 rounded-lg"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="font-bold w-6 text-center">{item.quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-8 h-8 rounded-lg"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-destructive hover:bg-destructive/10"
                  onClick={() => removeItem(item.id)}
                >
                  <Trash2 className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Payment Method Selection */}
      <div className="pt-2 pb-2">
        <p className="text-sm font-semibold text-foreground mb-3">Select Payment Method</p>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setPaymentMethod('cod')}
            className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
              paymentMethod === 'cod' 
                ? 'border-primary bg-primary/5 text-primary' 
                : 'border-border bg-card text-muted-foreground hover:border-primary/50'
            }`}
          >
            <Banknote className="w-6 h-6 mb-2" />
            <span className="text-xs font-bold">Cash at Table</span>
          </button>
          
          <button
            onClick={() => setPaymentMethod('stripe')}
            className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
              paymentMethod === 'stripe' 
                ? 'border-primary bg-primary/5 text-primary' 
                : 'border-border bg-card text-muted-foreground hover:border-primary/50'
            }`}
          >
            <CreditCard className="w-6 h-6 mb-2" />
            <span className="text-xs font-bold">Pay with Card</span>
          </button>
        </div>
      </div>

      {/* Checkout Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-xl border-t border-border/50 p-4 pb-8 space-y-4 z-40 shadow-[0_-8px_30px_-10px_rgba(0,0,0,0.1)]">
        <div className="max-w-md mx-auto space-y-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground font-medium">Subtotal</span>
            <span className="font-semibold text-foreground">Rs. {total}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-display font-bold text-lg text-foreground">Total</span>
            <span className="font-display font-extrabold text-2xl text-primary">Rs. {total}</span>
          </div>
          <Button 
            variant="hero" 
            size="xl" 
            className="w-full" 
            onClick={handleCheckout}
            disabled={isProcessing}
          >
            {isProcessing ? 'Processing...' : 'Place Order'}
            {!isProcessing && <ArrowRight className="w-5 h-5 ml-2" />}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default GuestCart;
