

import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Menu, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { optimizeSupabaseImage } from "@/utils/supabase-media-optimizer";
import MatrixLogin from "@/components/admin/MatrixLogin";
import { lazyWithRetry } from "@/utils/lazyWithRetry";
import { trackPageView } from "@/lib/analytics";
import GsapScrambleText from "@/components/shared/GsapScrambleText";
import UserProfileDropdown from "@/components/shared/UserProfileDropdown";
import Footer from "@/components/shared/Footer";
import { useSecretAccess } from "@/hooks/useSecretAccess";
import { useSmartPreloading } from "@/hooks/useSmartPreloading";
import { initResourcePriority } from "@/lib/resource-priority-manager";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Admin panel is loaded only when an admin logs in, keeping it out of the public bundle.
const DisruptorsAdmin = lazyWithRetry(() => import("@/components/admin/DisruptorsAdmin"));

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  // Secret admin access hook
  const {
    showMatrixLogin,
    isAdminAuthenticated,
    adminUser,
    handleLogoClick,
    handleLoginSuccess,
    handleLogout,
    handleCloseMatrix
  } = useSecretAccess();

  const navItems = [
    { name: "Work", path: "work" },
    { name: "Services", path: "solutions" },
    { name: "About", path: "about" },
    { name: "Podcasting", path: "podcast" },
    { name: "Blog", path: "blog" }
  ];

  // Initialize performance optimizations
  useSmartPreloading();

  // Initialize resource priority manager
  React.useEffect(() => {
    initResourcePriority();
  }, []);

  // Meta Pixel fires PageView once from index.html on the initial document load.
  // This SPA never reloads, so route changes must be reported manually — skipping
  // the first run so the landing page isn't counted twice.
  // GA4 has its automatic page_view disabled (see initAnalytics), so it's sent on every route,
  // including the first.
  const pixelInitialLoad = React.useRef(true);
  React.useEffect(() => {
    trackPageView(location.pathname, document.title);
    if (pixelInitialLoad.current) {
      pixelInitialLoad.current = false;
      return;
    }
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'PageView');
    }
  }, [location.pathname]);

  React.useEffect(() => {
    setMobileMenuOpen(false);
    // In-page anchors (#book, #faq, /glossary#term): go to the target, not the top. Depending on
    // the whole location object used to send every "#book" click straight back to the top of
    // the page (3 Dec 2026: "Book a call with Kyle" looked like it did nothing).
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1));
      const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
      return () => clearTimeout(t);
    }
    // Scroll to top when page changes
    window.scrollTo(0, 0);
    return undefined;
  }, [location.pathname, location.hash]);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Conditionally apply header animation only on homepage
  const isHomePage = currentPageName === 'Home';

  return (
    <div className="min-h-screen relative">
        {/* Full-Screen Background Image */}
        <div 
          className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${optimizeSupabaseImage('https://ulfnzcniivkjtfaoxfmi.supabase.co/storage/v1/object/public/site-assets/images/disruptors-media/ui/backgrounds/main-bg.jpg', { width: 1600, height: 1600, quality: 70 })})`
          }}
        />
        
        {/* Content Layer */}
        <div className="relative z-10 min-h-screen">
          {/* Admin Interface - Show instead of normal content when authenticated */}
          {isAdminAuthenticated && (
            <React.Suspense fallback={null}>
              <DisruptorsAdmin username={adminUser} onLogout={handleLogout} />
            </React.Suspense>
          )}

          {/* Matrix Login Modal */}
          {showMatrixLogin && (
            <MatrixLogin onLogin={handleLoginSuccess} onClose={handleCloseMatrix} />
          )}

          {/* Only show normal site content if not in admin mode */}
          {!isAdminAuthenticated && (
            <>
              <header className="fixed top-0 left-0 right-0 z-50">
            <div className={`w-full text-white transition-all duration-500 ease-in-out ${
              scrolled ? 'bg-black/70 backdrop-blur-md' : isHomePage ? 'bg-black/30 backdrop-blur-sm' : 'bg-black/70 backdrop-blur-md'
            }`}>
            <div className="px-3 sm:px-4 md:px-6 lg:px-8">
              <div className={`flex justify-between items-center transition-all duration-500 ease-in-out ${
                scrolled ? 'h-16 sm:h-20' : 'h-20 sm:h-24 md:h-28 lg:h-32'
              }`}>
                <Link to={createPageUrl('')} className="flex-shrink-0">
                  <div
                    onClick={handleLogoClick}
                    className="relative cursor-pointer touch-manipulation"
                  >
                    <img
                      src={optimizeSupabaseImage('https://ulfnzcniivkjtfaoxfmi.supabase.co/storage/v1/object/public/site-logos/logo-banner-white.webp', { width: 512, height: 119, quality: 85 })}
                      alt="Disruptors Media Logo"
                      width="800"
                      height="160"
                      fetchpriority="high"
                      className={`object-contain h-auto brightness-0 invert transition-all duration-500 ease-in-out ${
                        scrolled ? 'w-24 sm:w-32' : 'w-48 sm:w-64'
                      }`}
                    />
                  </div>
                </Link>

                <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
                  {navItems.map((item, index) => (
                    <Link
                      key={item.name}
                      to={createPageUrl(item.path)}
                      className="font-supply text-base font-normal uppercase tracking-widest transition-colors hover:text-gray-300 py-2"
                    >
                      <GsapScrambleText
                        text={item.name}
                      />
                    </Link>
                  ))}
                </nav>

                <div className="hidden lg:flex items-center gap-4">
                   {/* User Profile Dropdown */}
                   <UserProfileDropdown />

                   {/* CTA Button */}
                   <Link
                     to={createPageUrl('book-strategy-session')}
                     className="font-supply group relative inline-flex items-center justify-center h-12 px-6 xl:px-8 text-base font-bold text-gold-shine uppercase bg-transparent border-2 border-[#BF953F] hover:bg-[#BF953F]/10 touch-manipulation transition-all duration-300 whitespace-nowrap"
                     style={{
                       clipPath: 'polygon(0 0, 100% 0, 100% 70%, 90% 100%, 0 100%)',
                       animation: 'goldPulse 3s ease-in-out infinite',
                       boxShadow: '0 0 15px rgba(191, 149, 63, 0.4)'
                     }}
                   >
                      <GsapScrambleText
                        text="Let's Talk"
                        as="span"
                        className="whitespace-nowrap"
                      />
                      <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1 flex-shrink-0" />
                   </Link>
                </div>

                <div className="lg:hidden flex items-center gap-2">
                  {/* Mobile User Profile */}
                  <div className="block lg:hidden">
                    <UserProfileDropdown />
                  </div>

                  {/* Mobile Menu Button */}
                  <button
                    className="p-3 -m-1 text-white touch-manipulation"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={mobileMenuOpen}
                  >
                    {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                  </button>
                </div>
              </div>
            </div>

            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="lg:hidden border-t border-gray-700"
                >
                  <div className="px-4 py-6 space-y-1 max-h-[calc(100vh-5rem)] overflow-y-auto">
                    {navItems.map((item) => (
                      <Link
                        key={item.name}
                        to={createPageUrl(item.path)}
                        className="font-supply block text-base font-normal text-white hover:text-gray-300 transition-colors py-3 px-2 -mx-2 rounded touch-manipulation min-h-[48px] flex items-center"
                      >
                        <GsapScrambleText
                          text={item.name}
                        />
                      </Link>
                    ))}
                     <Button asChild className="w-full mt-4 bg-white text-black hover:bg-gray-200 h-12 text-base touch-manipulation">
                        <Link to={createPageUrl('book-strategy-session')} className="whitespace-nowrap">
                          <GsapScrambleText
                            text="Let's Talk"
                            className="whitespace-nowrap"
                          />
                        </Link>
                     </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            </div>
          </header>
          
          <div className={`${!isHomePage && 'pt-20 sm:pt-26'}`}>
            <AnimatePresence mode="wait">
              <motion.main
                key={location.pathname}
                className="flex-1"
                style={{ minHeight: '50vh' }}
              >
                {children}
              </motion.main>
            </AnimatePresence>
          </div>

          <Footer />
            </>
          )}
        </div>
    </div>
  );
}

