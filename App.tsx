
import React from 'react';
import { HashRouter, Routes, Route, Outlet, Navigate, useNavigate } from 'react-router-dom';
import StartScreen from './screens/StartScreen';
import LoginScreen from './screens/LoginScreen';
import SignUpScreen from './screens/SignUpScreen';
import HomeScreen from './screens/HomeScreen';
import ShopScreen from './screens/ShopScreen';
import ServicesScreen from './screens/ServicesScreen';
import PetsScreen from './screens/PetsScreen';
import CartScreen from './screens/CartScreen';
import OrderSummaryScreen from './screens/OrderSummaryScreen';
import PaymentScreen from './screens/PaymentScreen';
import OrderTrackingScreen from './screens/OrderTrackingScreen';
import DashboardScreen from './screens/DashboardScreen';
import ProfileScreen from './screens/ProfileScreen';
import ProductDetailScreen from './screens/ProductDetailScreen';
import PetDetailScreen from './screens/PetDetailScreen';
import BookingScreen from './screens/BookingScreen';
import { CartProvider, useCart } from './context/CartContext';
import { UserProvider, useUser } from './context/UserContext';
import CustomerBottomNav from './components/CustomerBottomNav';
import ProfessionalBottomNav from './components/ProfessionalBottomNav';
import { UserIcon as ProfileIcon, ShoppingCartIcon } from './components/icons';

const CustomerLayout: React.FC = () => {
  const { userName } = useUser();
  const { getCartItemCount } = useCart();
  const navigate = useNavigate();
  const cartItemCount = getCartItemCount();

  return (
    <div className="relative w-full h-full flex flex-col">
      <header className="flex justify-between items-center p-4 bg-white border-b border-gray-100 sticky top-0 z-20">
        <div>
          <h1 className="font-bold text-xl text-blue-600 flex items-center gap-2">
             <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600"><circle cx="11" cy="4" r="2" /><circle cx="18" cy="8" r="2" /><circle cx="20"cy="16" r="2" /><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-7 0V15a5 5 0 0 1 5-5Z" /></svg>
             </span>
             PetNest
          </h1>
          <div className="flex items-center gap-4 mt-1">
            <p className="text-sm text-gray-500">Hello, {userName}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/app/cart')} className="p-2 rounded-full bg-gray-100 relative">
            <ShoppingCartIcon className="w-6 h-6 text-gray-700" />
            {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 block h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center ring-2 ring-white">{cartItemCount}</span>
            )}
          </button>
          <button onClick={() => navigate('/app/profile')} className="p-2 rounded-full bg-gray-100">
            <ProfileIcon className="w-6 h-6 text-gray-700" />
          </button>
        </div>
      </header>
      <main className="flex-1 overflow-y-auto pb-20 bg-gray-50">
        <Outlet />
      </main>
      <CustomerBottomNav />
    </div>
  );
};

const ProfessionalLayout: React.FC = () => {
    const { userName, role } = useUser();
    const navigate = useNavigate();
    return (
      <div className="relative w-full h-full flex flex-col">
        <header className="flex justify-between items-center p-4 bg-white border-b border-gray-100 sticky top-0 z-20">
          <div>
            <h1 className="font-bold text-xl text-blue-600 flex items-center gap-2">
              <span className="w-6 h-6 bg-blue-500 rounded-md"></span>PetNest
              <span className="ml-2 text-xs font-bold text-blue-500 bg-blue-100 px-2 py-1 rounded-md uppercase">{role}</span>
            </h1>
            <p className="text-sm text-gray-500">Hello, {userName}</p>
          </div>
          <button onClick={() => navigate('/app/settings')} className="p-2 rounded-full bg-gray-100">
            <ProfileIcon className="w-6 h-6 text-gray-700" />
          </button>
        </header>
        <main className="flex-1 overflow-y-auto pb-20 bg-gray-50">
          <Outlet />
        </main>
        <ProfessionalBottomNav />
      </div>
    );
};

const AppContainer: React.FC = () => {
    const { role } = useUser();

    return (
        <div className="w-full max-w-sm h-full bg-white shadow-2xl overflow-hidden relative">
            <Routes>
                <Route path="/" element={<StartScreen />} />
                <Route path="/login" element={<LoginScreen />} />
                <Route path="/signup" element={<SignUpScreen />} />

                {role === 'customer' ? (
                    <Route path="/app" element={<CustomerLayout />}>
                        <Route path="home" element={<HomeScreen />} />
                        <Route path="shop" element={<ShopScreen />} />
                        <Route path="services" element={<ServicesScreen />} />
                        <Route path="pets" element={<PetsScreen />} />
                        <Route path="profile" element={<ProfileScreen />} />
                        <Route path="cart" element={<CartScreen />} />
                        <Route path="product/:id" element={<ProductDetailScreen />} />
                        <Route path="pet/:id" element={<PetDetailScreen />} />
                        <Route path="booking" element={<BookingScreen />} />
                        <Route path="order-summary" element={<OrderSummaryScreen />} />
                        <Route path="payment" element={<PaymentScreen />} />
                        <Route path="tracking/:orderId" element={<OrderTrackingScreen />} />
                         <Route index element={<Navigate to="home" replace />} />
                    </Route>
                ) : (
                     <Route path="/app" element={<ProfessionalLayout />}>
                        <Route path="dashboard" element={<DashboardScreen />} />
                        <Route path="schedule" element={<ProfileScreen />} />
                        <Route path="settings" element={<ProfileScreen />} />
                        <Route index element={<Navigate to="dashboard" replace />} />
                    </Route>
                )}
            </Routes>
        </div>
    );
}

function App() {
  return (
    <UserProvider>
      <CartProvider>
        <div className="h-screen w-screen flex justify-center bg-gray-200">
            <HashRouter>
                <AppContainer />
            </HashRouter>
        </div>
      </CartProvider>
    </UserProvider>
  );
}

export default App;
