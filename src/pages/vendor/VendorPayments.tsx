import { 
  CreditCard, 
  Wallet, 
  Smartphone, 
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react';
import { format } from 'date-fns';

const paymentStats = [
  { label: 'Wallet Payments', value: '$523.40', count: 28, icon: Wallet, color: 'bg-accent/10 text-accent' },
  { label: 'QR Payments', value: '$198.60', count: 12, icon: Smartphone, color: 'bg-success/10 text-success' },
  { label: 'Credit Orders', value: '$125.50', count: 5, icon: CreditCard, color: 'bg-warning/10 text-warning' },
];

import { useOrders } from '@/contexts/OrderContext';

const VendorPayments = () => {
  const { orders } = useOrders();
  const paidOrders = orders.filter((o) => o.status !== 'placed');

  return (
    <div className="space-y-6">
      {/* Header */}
      <h1 className="font-display font-bold text-2xl text-foreground">Payment Overview</h1>

      {/* Payment Stats */}
      <div className="grid sm:grid-cols-3 gap-4">
        {paymentStats.map((stat) => (
          <div
            key={stat.label}
            className="bg-card rounded-2xl border border-border/50 p-5 shadow-card"
          >
            <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mb-4`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <p className="font-display font-bold text-2xl text-foreground mb-1">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="text-xs text-muted-foreground mt-1">{stat.count} transactions</p>
          </div>
        ))}
      </div>

      {/* Payment Transactions */}
      <div className="bg-card rounded-2xl border border-border/50 shadow-card overflow-hidden">
        <div className="p-5 border-b border-border flex items-center justify-between">
          <h2 className="font-display font-semibold text-lg">Recent Transactions</h2>
          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1 text-success">
              <CheckCircle className="w-4 h-4" /> Completed
            </span>
            <span className="flex items-center gap-1 text-warning">
              <Clock className="w-4 h-4" /> Pending
            </span>
            <span className="flex items-center gap-1 text-destructive">
              <XCircle className="w-4 h-4" /> Failed
            </span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary/50">
              <tr>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">Transaction ID</th>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">Order</th>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">Customer</th>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">Method</th>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">Amount</th>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {paidOrders.map((order, idx) => (
                <tr key={order.id} className="hover:bg-secondary/30 transition-colors">
                  <td className="px-5 py-4 font-mono text-sm text-muted-foreground">TXN{String(idx + 1).padStart(5, '0')}</td>
                  <td className="px-5 py-4 font-medium text-foreground">#{order.id}</td>
                  <td className="px-5 py-4 text-foreground">{order.userName}</td>
                  <td className="px-5 py-4">
                    <span className="flex items-center gap-2 capitalize">
                      {order.paymentMethod === 'wallet' && <Wallet className="w-4 h-4 text-accent" />}
                      {order.paymentMethod === 'qr' && <Smartphone className="w-4 h-4 text-success" />}
                      {order.paymentMethod === 'credit' && <CreditCard className="w-4 h-4 text-warning" />}
                      {order.paymentMethod}
                    </span>
                  </td>
                  <td className="px-5 py-4 font-semibold text-foreground">Rs. {order.total.toFixed(0)}</td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-success/10 text-success">
                      <CheckCircle className="w-3 h-3" />
                      Completed
                    </span>
                  </td>
                  <td className="px-5 py-4 text-sm text-muted-foreground">
                    {format(order.createdAt, 'h:mm a')}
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

export default VendorPayments;
