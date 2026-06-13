import { Outlet, useSearchParams } from 'react-router-dom';
import { CartProvider } from '@/contexts/CartContext';

const GuestOrderLayout = () => {
  const [searchParams] = useSearchParams();
  const table = searchParams.get('table');

  return (
    <CartProvider>
      <div className="min-h-screen bg-background max-w-md mx-auto relative flex flex-col">
        {/* Guest Header */}
        <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-bg-primary flex items-center justify-center">
              <span className="font-bold text-primary-foreground text-sm">UW</span>
            </div>
            <h1 className="font-display font-bold text-lg text-foreground">Uni-wallet</h1>
          </div>
          {table && (
            <div className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 flex items-center gap-2 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-bold text-primary">Table {table}</span>
            </div>
          )}
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </CartProvider>
  );
};

export default GuestOrderLayout;
