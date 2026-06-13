import { 
  TrendingUp, 
  ShoppingBag, 
  DollarSign, 
  Clock,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
// Removed mockOrders import

const stats = [
  {
    label: "Today's Sales",
    value: '$847.50',
    change: '+12.5%',
    trend: 'up',
    icon: DollarSign,
    color: 'bg-success/10 text-success',
  },
  {
    label: 'Total Orders',
    value: '45',
    change: '+8.2%',
    trend: 'up',
    icon: ShoppingBag,
    color: 'bg-accent/10 text-accent',
  },
  {
    label: 'Pending Orders',
    value: '7',
    change: '-3',
    trend: 'down',
    icon: Clock,
    color: 'bg-warning/10 text-warning',
  },
  {
    label: 'Avg. Order Value',
    value: '$18.83',
    change: '+5.1%',
    trend: 'up',
    icon: TrendingUp,
    color: 'bg-primary/10 text-primary',
  },
];

import { useOrders } from '@/contexts/OrderContext';

const VendorDashboard = () => {
  const { orders } = useOrders();
  const recentOrders = orders.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-card rounded-2xl border border-border/50 p-5 shadow-card"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div className={`flex items-center gap-1 text-sm font-medium ${
                stat.trend === 'up' ? 'text-success' : 'text-destructive'
              }`}>
                {stat.trend === 'up' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
                {stat.change}
              </div>
            </div>
            <p className="font-display font-bold text-2xl text-foreground mb-1">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-card rounded-2xl border border-border/50 shadow-card overflow-hidden">
        <div className="p-5 border-b border-border">
          <h2 className="font-display font-semibold text-lg">Recent Orders</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary/50">
              <tr>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">Order ID</th>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">Customer</th>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">Items</th>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">Total</th>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-secondary/30 transition-colors">
                  <td className="px-5 py-4 font-medium text-foreground">#{order.id}</td>
                  <td className="px-5 py-4 text-foreground">{order.userName}</td>
                  <td className="px-5 py-4 text-muted-foreground">{order.items.length} items</td>
                  <td className="px-5 py-4 font-semibold text-foreground">Rs. {order.total.toFixed(0)}</td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium capitalize ${
                      order.status === 'ready' ? 'bg-success/10 text-success' :
                      order.status === 'preparing' ? 'bg-warning/10 text-warning' :
                      order.status === 'paid' ? 'bg-accent/10 text-accent' :
                      'bg-muted text-muted-foreground'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 capitalize text-muted-foreground">{order.paymentMethod}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;
