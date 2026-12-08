import { X } from 'lucide-react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AppointmentModal } from './components/AppointmentModal';
import { HomePage } from './pages/HomePage';
import { AllJewelleryPage } from './pages/AllJewelleryPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShoppingBagPage } from './pages/ShoppingBagPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AboutPage } from './pages/AboutPage';
import { GoldRatePage } from './pages/GoldRatePage';

function SvarnamShell() {
  const { pathname, toast, dismissToast, navigate } = useStore();

  const renderPage = () => {
    if (pathname === '/' || pathname === '') {
      return <HomePage />;
    }
    if (pathname === '/all-jewellery') {
      return <AllJewelleryPage />;
    }
    if (pathname.startsWith('/product/')) {
      const slug = pathname.replace('/product/', '').split('/')[0];
      return <ProductDetailPage slug={slug} />;
    }
    if (pathname === '/shopping-bag') {
      return <ShoppingBagPage />;
    }
    if (pathname === '/checkout') {
      return <CheckoutPage />;
    }
    if (pathname === '/about') {
      return <AboutPage />;
    }
    if (pathname === '/gold-rate-today') {
      return <GoldRatePage />;
    }
    return <HomePage />;
  };

  const isCheckout = pathname === '/checkout';

  return (
    <div className="min-h-screen flex flex-col bg-white text-charcoal">
      <Navbar />
      <main className="flex-1">{renderPage()}</main>
      {!isCheckout && <Footer />}
      <AppointmentModal />

      {/* Subtle Toast Feedback Banner */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 max-w-sm bg-heritage-green text-warm-ivory border border-antique-gold/50 px-4 py-3.5 shadow-lg flex items-center gap-3 rounded-[2px]"
        >
          <p className="text-xs leading-relaxed flex-1">{toast.message}</p>
          {toast.actionLabel && toast.actionRoute && (
            <button
              type="button"
              onClick={() => {
                dismissToast();
                navigate(toast.actionRoute!);
              }}
              className="text-[11px] uppercase tracking-[0.14em] text-antique-gold hover:text-champagne font-semibold underline underline-offset-4 shrink-0 cursor-pointer"
            >
              {toast.actionLabel}
            </button>
          )}
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="text-champagne/75 hover:text-white p-0.5 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <SvarnamShell />
    </StoreProvider>
  );
}
