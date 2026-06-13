import { Calendar, Download, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useOrders } from '@/contexts/OrderContext';
import { format } from 'date-fns';

const VendorHistory = () => {
  const { orders } = useOrders();
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="font-display font-bold text-2xl text-foreground">Order History</h1>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">
            <Calendar className="w-4 h-4 mr-2" />
            Date Range
          </Button>
          <Button variant="secondary" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button variant="hero" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* History Table */}
      <div className="bg-card rounded-2xl border border-border/50 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary/50">
              <tr>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">Order ID</th>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">Date & Time</th>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">Customer</th>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">Items</th>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">Total</th>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">Payment</th>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-secondary/30 transition-colors">
                  <td className="px-5 py-4 font-medium text-foreground">#{order.id}</td>
                  <td className="px-5 py-4 text-muted-foreground">
                    {format(order.createdAt, 'MMM d, yyyy • h:mm a')}
                  </td>
                  <td className="px-5 py-4 text-foreground">{order.userName}</td>
                  <td className="px-5 py-4 text-muted-foreground">
                    {order.items.map((i) => `${i.quantity}x ${i.name}`).join(', ')}
                  </td>
                  <td className="px-5 py-4 font-semibold text-foreground">Rs. {order.total.toFixed(0)}</td>
                  <td className="px-5 py-4 capitalize text-muted-foreground">{order.paymentMethod}</td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium capitalize ${
                      order.status === 'collected' ? 'bg-success/10 text-success' :
                      order.status === 'ready' ? 'bg-success/10 text-success' :
                      order.status === 'preparing' ? 'bg-warning/10 text-warning' :
                      'bg-muted text-muted-foreground'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default VendorHistory;
