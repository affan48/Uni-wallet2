import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/ThemeProvider";
import { InventoryProvider } from "@/contexts/InventoryContext";
import { OrderProvider } from "@/contexts/OrderContext";

// Landing
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Guest Order
import GuestOrderLayout from "./pages/order/GuestOrderLayout";
import GuestMenu from "./pages/order/GuestMenu";
import GuestCart from "./pages/order/GuestCart";
import GuestOrderStatus from "./pages/order/GuestOrderStatus";

// Auth
import LoginPage from "./pages/auth/LoginPage";
import SignupPage from "./pages/auth/SignupPage";

// Student
import StudentLayout from "./pages/student/StudentLayout";
import StudentHome from "./pages/student/StudentHome";
import StudentMenu from "./pages/student/StudentMenu";
import StudentCart from "./pages/student/StudentCart";
import StudentOrders from "./pages/student/StudentOrders";
import StudentProfile from "./pages/student/StudentProfile";
import StudentNotifications from "./pages/student/StudentNotifications";
import StudentSettings from "./pages/student/StudentSettings";
import StudentHelp from "./pages/student/StudentHelp";
import StudentEditProfile from "./pages/student/StudentEditProfile";
import StudentChangePassword from "./pages/student/StudentChangePassword";
import StudentDevices from "./pages/student/StudentDevices";
import Student2FA from "./pages/student/Student2FA";
import StudentLoginHistory from "./pages/student/StudentLoginHistory";

// Vendor
import VendorLayout from "./pages/vendor/VendorLayout";
import VendorDashboard from "./pages/vendor/VendorDashboard";
import VendorOrders from "./pages/vendor/VendorOrders";
import VendorPayments from "./pages/vendor/VendorPayments";
import VendorHistory from "./pages/vendor/VendorHistory";
import VendorInventory from "./pages/vendor/VendorInventory";

// Kitchen
import KitchenDisplay from "./pages/kitchen/KitchenDisplay";

// Admin
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminMenu from "./pages/admin/AdminMenu";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminReports from "./pages/admin/AdminReports";
import AdminSettings from "./pages/admin/AdminSettings";
import AdminInventory from "./pages/admin/AdminInventory";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <TooltipProvider>
        <OrderProvider>
          <InventoryProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                {/* Landing Page */}
                <Route path="/" element={<Index />} />

                {/* Auth Pages */}
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />

                {/* Guest Order (QR Code) */}
                <Route path="/order" element={<GuestOrderLayout />}>
                  <Route index element={<GuestMenu />} />
                  <Route path="cart" element={<GuestCart />} />
                  <Route path="status/:orderId" element={<GuestOrderStatus />} />
                </Route>

                {/* Student Mobile App */}
                <Route path="/student" element={<StudentLayout />}>
                  <Route index element={<StudentHome />} />
                  <Route path="menu" element={<StudentMenu />} />
                  <Route path="cart" element={<StudentCart />} />
                  <Route path="orders" element={<StudentOrders />} />
                  <Route path="profile" element={<StudentProfile />} />
                  <Route path="notifications" element={<StudentNotifications />} />
                  <Route path="settings" element={<StudentSettings />} />
                  <Route path="help" element={<StudentHelp />} />
                  <Route path="edit-profile" element={<StudentEditProfile />} />
                  <Route path="change-password" element={<StudentChangePassword />} />
                  <Route path="devices" element={<StudentDevices />} />
                  <Route path="2fa" element={<Student2FA />} />
                  <Route path="login-history" element={<StudentLoginHistory />} />
                </Route>

                {/* Vendor Dashboard */}
                <Route path="/vendor" element={<VendorLayout />}>
                  <Route index element={<VendorDashboard />} />
                  <Route path="orders" element={<VendorOrders />} />
                  <Route path="payments" element={<VendorPayments />} />
                  <Route path="inventory" element={<VendorInventory />} />
                  <Route path="history" element={<VendorHistory />} />
                </Route>

                {/* Kitchen Display */}
                <Route path="/kitchen" element={<KitchenDisplay />} />

                {/* Admin Panel */}
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<AdminDashboard />} />
                  <Route path="users" element={<AdminUsers />} />
                  <Route path="menu" element={<AdminMenu />} />
                  <Route path="orders" element={<AdminOrders />} />
                  <Route path="reports" element={<AdminReports />} />
                  <Route path="inventory" element={<AdminInventory />} />
                  <Route path="settings" element={<AdminSettings />} />
                </Route>

                {/* Catch-all */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </InventoryProvider>
        </OrderProvider>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
