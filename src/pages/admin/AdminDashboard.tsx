import { 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  DollarSign,
  ArrowUp,
  ArrowDown,
  BarChart3
} from 'lucide-react';
import { menuItems } from '@/data/mockData';

const stats = [
  {
    label: 'Total Revenue',
    value: '$12,847',
    change: '+18.2%',
    trend: 'up',
    icon: DollarSign,
    color: 'bg-success/10 text-success',
    period: 'this month',
  },
  {
    label: 'Total Orders',
    value: '1,284',
    change: '+12.5%',
    trend: 'up',
    icon: ShoppingBag,
    color: 'bg-accent/10 text-accent',
    period: 'this month',
  },
  {
    label: 'Active Users',
    value: '847',
    change: '+8.1%',
    trend: 'up',
    icon: Users,
    color: 'bg-primary/10 text-primary',
    period: 'this week',
  },
  {
    label: 'Avg. Order Value',
    value: '$18.42',
    change: '-2.3%',
    trend: 'down',
    icon: TrendingUp,
    color: 'bg-warning/10 text-warning',
    period: 'vs last month',
  },
];

const topItems = [
  { name: 'Chicken Biryani', orders: 156, revenue: '$2,024' },
  { name: 'Cappuccino', orders: 134, revenue: '$602' },
  { name: 'Classic Breakfast', orders: 98, revenue: '$881' },
  { name: 'Veggie Burger', orders: 87, revenue: '$869' },
  { name: 'French Fries', orders: 76, revenue: '$303' },
];

import { useOrders } from '@/contexts/OrderContext';

const AdminDashboard = () => {
  const { orders } = useOrders();
  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-6 text-primary-foreground">
        <h1 className="font-display font-bold text-2xl mb-2">Welcome back, Admin! 👋</h1>
        <p className="text-primary-foreground/80">Here's what's happening with your canteen today.</p>
      </div>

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
            <p className="text-xs text-muted-foreground mt-1">{stat.period}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Revenue Chart Placeholder */}
        <div className="bg-card rounded-2xl border border-border/50 shadow-card p-5">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-semibold text-lg">Revenue Overview</h2>
            <select className="bg-secondary rounded-lg px-3 py-1.5 text-sm text-foreground border-0">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>This month</option>
            </select>
          </div>
          <div className="h-64 flex items-center justify-center bg-secondary/30 rounded-xl">
            <div className="text-center">
              <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">Revenue chart visualization</p>
              <p className="text-sm text-muted-foreground">(Connect backend for real data)</p>
            </div>
          </div>
        </div>

        {/* Top Selling Items */}
        <div className="bg-card rounded-2xl border border-border/50 shadow-card p-5">
          <h2 className="font-display font-semibold text-lg mb-4">Top Selling Items</h2>
          <div className="space-y-4">
            {topItems.map((item, idx) => (
              <div
                key={item.name}
                className="flex items-center justify-between p-3 bg-secondary/30 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                    idx === 0 ? 'gradient-bg-accent text-accent-foreground' :
                    idx === 1 ? 'bg-primary/10 text-primary' :
                    'bg-muted text-muted-foreground'
                  }`}>
                    {idx + 1}
                  </span>
                  <div>
                    <p className="font-medium text-foreground">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.orders} orders</p>
                  </div>
                </div>
                <span className="font-semibold text-foreground">{item.revenue}</span>
              </div>
            ))}
          </div>
        </div>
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
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {orders.map((order) => (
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
