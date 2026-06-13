import {
  User, 
  Clock, 
  Settings, 
  HelpCircle, 
  LogOut,
  ChevronRight,
  BellRing,
  Award,
  Moon,
  Sun
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { currentUser } from '@/data/mockData';
import { format } from 'date-fns';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from 'next-themes';

const menuItems = [
  { icon: BellRing, label: 'Notifications', path: '/student/notifications', color: 'bg-warning/10 text-warning' },
  { icon: Settings, label: 'Settings', path: '/student/settings', color: 'bg-muted text-muted-foreground' },
  { icon: HelpCircle, label: 'Help & Support', path: '/student/help', color: 'bg-muted text-muted-foreground' },
];

const StudentProfile = () => {
  const { setTheme, theme } = useTheme();
  const navigate = useNavigate();

  const handleSignOut = () => {
    navigate('/login');
  };

  return (
    <div className="pb-24 px-4 pt-6 space-y-6">
      {/* Profile Header */}
      <div className="premium-card rounded-3xl p-6 text-center">
        <div className="relative inline-block mb-4">
          <div className="w-24 h-24 rounded-3xl bg-primary flex items-center justify-center shadow-lg">
            <User className="w-12 h-12 text-primary-foreground" />
          </div>
          <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-xl bg-gold flex items-center justify-center shadow-lg">
            <Award className="w-4 h-4 text-gold-foreground" />
          </div>
        </div>
        <h1 className="font-display font-extrabold text-xl text-foreground mb-1">
          {currentUser.name}
        </h1>
      </div>

      {/* Menu Items */}
      <div className="premium-card rounded-2xl divide-y divide-border">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors first:rounded-t-2xl last:rounded-b-2xl"
          >
            <div className="flex items-center gap-4">
              <div className={`w-11 h-11 rounded-xl ${item.color} flex items-center justify-center`}>
                <item.icon className="w-5 h-5" />
              </div>
              <span className="font-semibold text-foreground">{item.label}</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </Link>
        ))}
      </div>

      {/* Theme Toggle */}
      <div className="premium-card rounded-2xl p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center">
              {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </div>
            <span className="font-semibold text-foreground">Dark Mode</span>
          </div>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="font-semibold"
          >
            {theme === 'dark' ? 'On' : 'Off'}
          </Button>
        </div>
      </div>

      {/* Logout */}
      <Button 
        variant="ghost" 
        className="w-full text-destructive hover:text-destructive hover:bg-destructive/10 font-semibold h-12"
        onClick={handleSignOut}
      >
        <LogOut className="w-5 h-5 mr-2" />
        Sign Out
      </Button>
    </div>
  );
};

export default StudentProfile;
