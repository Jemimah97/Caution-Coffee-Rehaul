import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import CheckoutView from './components/CheckoutView.jsx';
import HomePage from './pages/HomePage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import ServicePage from './pages/ServicePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutMessage, setCheckoutMessage] = useState('');

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  function handleAddToCart(product, selectedSize) {
    const cartKey = `${product.id}__${selectedSize}`;
    setCheckoutMessage('');

    setCartItems((prev) => {
      const existing = prev.find((entry) => entry.cartKey === cartKey);
      if (existing) {
        return prev.map((entry) =>
          entry.cartKey === cartKey ? { ...entry, qty: entry.qty + 1 } : entry
        );
      }
      return [
        ...prev,
        {
          cartKey,
          id: product.id,
          name: product.name,
          category: product.category,
          price: product.price,
          size: selectedSize,
          qty: 1,
        },
      ];
    });
  }

  function handleUpdateQty(cartKey, nextQty) {
    setCartItems((prev) =>
      prev.map((entry) => (entry.cartKey === cartKey ? { ...entry, qty: nextQty } : entry))
    );
  }

  function handleRemoveItem(cartKey) {
    setCartItems((prev) => prev.filter((entry) => entry.cartKey !== cartKey));
  }

  function handleCheckout() {
    if (cartItems.length === 0) return;
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  }

  function handleCompleteOrder(summary) {
    setCheckoutMessage(
      `Order recorded via ${summary.paymentMethod} (${summary.deliveryMethod}).`
    );
    setCartItems([]);
    setIsCheckoutOpen(false);
  }

  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        <Header cartCount={totalCartCount} onOpenCart={() => setIsCartOpen(true)} />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<HomePage onAddToCart={handleAddToCart} />} />
            <Route path="/catalog" element={<CatalogPage onAddToCart={handleAddToCart} />} />
            <Route path="/services" element={<ServicePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />

        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cartItems}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onCheckout={handleCheckout}
          onProceedCheckout={() => {
            setIsCartOpen(false);
            setIsCheckoutOpen(true);
          }}
          checkoutMessage={checkoutMessage}
        />

        {isCheckoutOpen && (
          <CheckoutView
            items={cartItems}
            onBackToCart={() => {
              setIsCheckoutOpen(false);
              setIsCartOpen(true);
            }}
            onCompleteOrder={handleCompleteOrder}
          />
        )}
      </div>
    </BrowserRouter>
  );
}

export default App;