import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { BreadcrumbsProvider } from './contexts/BreadcrumbsContext';
import Home from './components/Home/Home';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import FavoritesPage from './pages/FavoritesPage';
import CartPage from './pages/CartPage';
import AllProductsPage from './pages/AllProductsPage';
import ReviewsPage from './pages/ReviewsPage';
import AboutUsPage from './pages/AboutUsPage';
import ServiceCenter from './components/ServiceCenter/ServiceCenter';
import NewCarsPage from './pages/NewCarsPage';
import ElectricCarsPage from './pages/ElectricCarsPage';
import VerifiedCarsPage from './pages/VerifiedCarsPage';
import WarrantyPage from './pages/WarrantyPage';
import AutoCreditPage from './pages/AutoCreditPage';
import InstallmentPage from './pages/InstallmentPage';
import PromotionsPage from './pages/PromotionsPage';
import DiscountsPage from './pages/DiscountsPage';
import SalePage from './pages/SalePage';
import TaxiCreditPage from './pages/TaxiCreditPage';
import Header from './components/Home/component/Header';
import Footer from './components/Home/component/Footer';
import ThemeManager from './components/ThemeManager/ThemeManager';

import './App.css';
import './styles/darkTheme.css';

function AppContent() {
  const location = useLocation();
  const hideHeaderFooter = location.pathname === '/login' || location.pathname === '/register';

  return (
    <div>
      <ThemeManager />
      {!hideHeaderFooter && <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/products" element={<AllProductsPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/service-center" element={<ServiceCenter />} />
        <Route path="/new-cars" element={<NewCarsPage />} />
        <Route path="/electric-cars" element={<ElectricCarsPage />} />
        <Route path="/verified-cars" element={<VerifiedCarsPage />} />
        <Route path="/warranty" element={<WarrantyPage />} />
        <Route path="/auto-credit" element={<AutoCreditPage />} />
        <Route path="/installment" element={<InstallmentPage />} />
        <Route path="/promotions" element={<PromotionsPage />} />
        <Route path="/discounts" element={<DiscountsPage />} />
        <Route path="/sale" element={<SalePage />} />
        <Route path="/taxi-credit" element={<TaxiCreditPage />} />
      </Routes>
      {!hideHeaderFooter && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <BreadcrumbsProvider>
            <AppContent />
          </BreadcrumbsProvider>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  )
}
