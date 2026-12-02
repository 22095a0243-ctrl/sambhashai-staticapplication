import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { PlatformPage } from './pages/PlatformPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { UseCasesPage } from './pages/UseCasesPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { PricingPage } from './pages/PricingPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FAQPage } from './pages/FAQPage';
import { LegalPage } from './pages/LegalPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const NotFoundPage: React.FC = () => (
  <section className="section-padding bg-white">
    <div className="container-page text-center max-w-lg mx-auto space-y-4">
      <span className="font-mono text-sm font-semibold text-brand-600">404</span>
      <h1 className="font-display text-3xl font-bold text-navy-900">Page not found</h1>
      <p className="text-sm text-slate-600">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="pt-2">
        <Link to="/" className="btn-primary">
          Return Home
        </Link>
      </div>
    </div>
  </section>
);

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/platform" element={<PlatformPage />} />
          <Route path="/ai-voice-agents" element={<ProductDetailPage pageKey="ai-voice-agents" />} />
          <Route path="/inbound-calling" element={<ProductDetailPage pageKey="inbound-calling" />} />
          <Route path="/outbound-calling" element={<ProductDetailPage pageKey="outbound-calling" />} />
          <Route path="/bulk-calling" element={<ProductDetailPage pageKey="bulk-calling" />} />
          <Route path="/smart-call-management" element={<ProductDetailPage pageKey="smart-call-management" />} />
          <Route path="/use-cases" element={<UseCasesPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
          <Route path="/terms-and-conditions" element={<LegalPage type="terms" />} />
          <Route path="/refund-and-cancellation-policy" element={<LegalPage type="refund" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
