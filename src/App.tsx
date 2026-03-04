/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Gallery } from './components/Gallery';
import { Footer } from './components/Footer';
import { Manifesto } from './components/Manifesto';
import { ArtworkDetails } from './components/ArtworkDetails';
import { ManifestoPage } from './components/ManifestoPage';
import { ArtistsPage } from './components/ArtistsPage';
import { ArtistDetails } from './components/ArtistDetails';
import { motion, AnimatePresence } from 'motion/react';
import { ScrollToTop } from './components/ScrollToTop';
import { CartProvider } from './context/CartContext';
import { OrderProvider } from './context/OrderContext';
import { AuthProvider } from './context/AuthContext';
import { CartDrawer } from './components/CartDrawer';
import { FeaturedArtist } from './components/FeaturedArtist';
import { PageReveal } from './components/PageTransition';

import { CheckoutPage } from './components/CheckoutPage';
import { OrdersPage } from './components/OrdersPage';
import { SettingsPage } from './components/SettingsPage';
import { ExhibitionsPage } from './components/ExhibitionsPage';
import { ExhibitionDetailsPage } from './components/ExhibitionDetailsPage';
import { ContactsPage } from './components/ContactsPage';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { CookiePolicyPage } from './components/CookiePolicyPage';
import { TermsPage } from './components/TermsPage';

function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <PageReveal />
      <Hero />
      <Manifesto />
      <FeaturedArtist />
      <Gallery />
    </motion.div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <OrderProvider>
        <CartProvider>
          <Router>
            <ScrollToTop />
            <div className="min-h-screen bg-neutral-950 text-white selection:bg-white selection:text-black">
              <Header />
              <CartDrawer />
              <AnimatePresence mode="wait">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/opera/:id" element={<ArtworkDetails />} />
                  <Route path="/manifesto" element={<ManifestoPage />} />
                  <Route path="/artisti" element={<ArtistsPage />} />
                  <Route path="/artisti/:id" element={<ArtistDetails />} />
                  <Route path="/mostre" element={<ExhibitionsPage />} />
                  <Route path="/mostre/:id" element={<ExhibitionDetailsPage />} />
                  <Route path="/checkout" element={<CheckoutPage />} />
                  <Route path="/ordini" element={<OrdersPage />} />
                  <Route path="/impostazioni" element={<SettingsPage />} />
                  <Route path="/contatti" element={<ContactsPage />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                  <Route path="/cookie-policy" element={<CookiePolicyPage />} />
                  <Route path="/termini-e-condizioni" element={<TermsPage />} />
                </Routes>
              </AnimatePresence>
              <Footer />
            </div>
          </Router>
        </CartProvider>
      </OrderProvider>
    </AuthProvider>
  );
}
