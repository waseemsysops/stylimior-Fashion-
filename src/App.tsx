import React, { useState } from 'react';
import { ViewType, Product, CartItem } from './types';
import { PRODUCTS } from './data';
import Header from './components/Header';
import Footer from './components/Footer';
import AiAssistant from './components/AiAssistant';

// Import Pages
import Home from './pages/Home';
import About from './pages/About';
import Manufacturing from './pages/Manufacturing';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Sustainability from './pages/Sustainability';
import B2bDashboard from './pages/B2bDashboard';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';

export default function App() {
  const [currentView, setView] = useState<ViewType>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  
  // Cart & Wishlist state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  
  // AI assistant status
  const [isAiOpen, setIsAiOpen] = useState(false);

  // Cart operations
  const handleAddToCart = (product: Product, quantity: number, size: string, color: { name: string; hex: string }) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === size && item.selectedColor.name === color.name
      );
      if (existingIdx > -1) {
        const copy = [...prev];
        copy[existingIdx].quantity += quantity;
        return copy;
      }
      return [...prev, { product, quantity, selectedSize: size, selectedColor: color }];
    });
  };

  const handleRemoveFromCart = (productId: string, size: string, colorName: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.selectedSize === size && item.selectedColor.name === colorName))
    );
  };

  const handleUpdateCartQty = (productId: string, size: string, colorName: string, qty: number) => {
    setCart((prev) => {
      const copy = [...prev];
      const idx = copy.findIndex(
        (item) => item.product.id === productId && item.selectedSize === size && item.selectedColor.name === colorName
      );
      if (idx > -1) {
        copy[idx].quantity = qty;
      }
      return copy;
    });
  };

  const handleClearCart = () => setCart([]);

  // Wishlist operations
  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  // Helper to handle AI Assistant triggers
  const openAssistant = () => setIsAiOpen(true);
  const closeAssistant = () => setIsAiOpen(false);

  const handleNavigateToProduct = (productId: string) => {
    setSelectedProductId(productId);
    setView('product-detail');
    setIsAiOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Retrieve active selected product
  const activeProduct = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

  // Render view dispatcher
  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <Home
            setView={setView}
            setSelectedProductId={setSelectedProductId}
            onAddToWishlist={handleToggleWishlist}
            wishlist={wishlist}
            openAssistant={openAssistant}
          />
        );
      case 'about':
        return <About setView={setView} />;
      case 'manufacturing':
        return <Manufacturing setView={setView} />;
      case 'products':
        return (
          <Products
            products={PRODUCTS}
            setSelectedProductId={setSelectedProductId}
            setView={setView}
            onAddToWishlist={handleToggleWishlist}
            wishlist={wishlist}
          />
        );
      case 'product-detail':
        return (
          <ProductDetail
            product={activeProduct}
            setView={setView}
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleToggleWishlist}
            wishlist={wishlist}
          />
        );
      case 'sustainability':
        return <Sustainability setView={setView} />;
      case 'dashboard':
        return <B2bDashboard setView={setView} />;
      case 'contact':
        return <Contact setView={setView} openAssistant={openAssistant} />;
      case 'cart':
        return (
          <Cart
            cart={cart}
            setView={setView}
            onRemoveFromCart={handleRemoveFromCart}
            onUpdateCartQty={handleUpdateCartQty}
            onClearCart={handleClearCart}
          />
        );
      case 'wishlist':
        return (
          <Wishlist
            wishlist={wishlist}
            setView={setView}
            setSelectedProductId={setSelectedProductId}
            onRemoveFromWishlist={handleToggleWishlist}
          />
        );
      default:
        return (
          <Home
            setView={setView}
            setSelectedProductId={setSelectedProductId}
            onAddToWishlist={handleToggleWishlist}
            wishlist={wishlist}
            openAssistant={openAssistant}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-charcoal font-sans selection:bg-gold selection:text-white">
      {/* Premium Navigation Header */}
      <Header
        setView={setView}
        selectedProductId={selectedProductId}
        setSelectedProductId={setSelectedProductId}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        openAssistant={openAssistant}
        currentView={currentView}
      />

      {/* Main Page Stage area */}
      <main className="flex-grow pt-20">
        <div className="animate-fade-in">
          {renderView()}
        </div>
      </main>

      {/* Standard Brand Footer */}
      <Footer setView={setView} setSelectedProductId={setSelectedProductId} />

      {/* AI Assistant Drawer panel */}
      <AiAssistant
        isOpen={isAiOpen}
        onClose={closeAssistant}
        products={PRODUCTS}
        onNavigateToProduct={handleNavigateToProduct}
      />
    </div>
  );
}
