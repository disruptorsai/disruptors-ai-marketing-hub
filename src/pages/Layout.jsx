

import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Menu, X, ArrowRight, ChevronDown, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { optimizeSupabaseImage } from "@/utils/supabase-media-optimizer";
import { lazyWithRetry } from "@/utils/lazyWithRetry";
import { adsMeasurementAllowed, trackPageView } from "@/lib/analytics";
import GsapScrambleText from "@/components/shared/GsapScrambleText";
import TopAnnouncementBanner, { TOP_BANNER_HEIGHT_PX, TOP_BANNER_STORAGE_KEY } from "@/components/shared/TopAnnouncementBanner";
import MobileCtaBar from "@/components/shared/MobileCtaBar";
import SiteBackground from "@/components/shared/SiteBackground";
import Footer from "@/components/shared/Footer";
import UserProfileDropdown from "@/components/shared/UserProfileDropdown";
import { useSecretAccess } from "@/hooks/useSecretAccess";
import { INDUSTRY_MENU } from "@/data/industries";
import { useSmartPreloading } from "@/hooks/useSmartPreloading";
import { initResourcePriority } from "@/lib/resource-priority-manager";
import { useFocusTrap } from "@/hooks/useFocusTrap";

const CALL_PHONE_DISPLAY = "(435) 264-8667";
const CALL_PHONE_HREF = "tel:+14352648667";
const CALL_PHONE_ARIA = "Call Us (435) 264-8667";

// Admin panel is loaded only when an admin logs in, keeping it out of the public bundle.
const DisruptorsAdmin = lazyWithRetry(() => import("@/components/admin/DisruptorsAdmin"));
const MatrixLogin = lazyWithRetry(() => import("@/components/admin/MatrixLogin"));

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [mobileSection, setMobileSection] = React.useState(null);
  const [scrolled, setScrolled] = React.useState(false);
  const [bannerVisible, setBannerVisible] = React.useState(() => {
    try {
      return sessionStorage.getItem(TOP_BANNER_STORAGE_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const handleBannerVisibility = React.useCallback((visible) => {
    setBannerVisible(visible);
  }, []);
  React.useEffect(() => {
    document.documentElement.style.setProperty(
      '--top-banner-height',
      bannerVisible ? `${TOP_BANNER_HEIGHT_PX}px` : '0px'
    );
  }, [bannerVisible]);
  const bannerOffset = bannerVisible ? TOP_BANNER_HEIGHT_PX : 0;
  const bannerOffsetRef = React.useRef(bannerOffset);
  bannerOffsetRef.current = bannerOffset;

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
    {
      name: "Services",
      path: "solutions",
      groups: [
        {
          name: "AI & Search Visibility",
          children: [
            { name: "AI SEO & Local SEO", path: "solutions-seo-geo", desc: "Rank on Google and in local search." },
            { name: "Local SEO & GBP", path: "services/local-seo", desc: "Maps, Google Business Profile, nearby search." },
            { name: "GEO (AI Search)", path: "solutions-geo", desc: "Get cited in ChatGPT, Gemini, and AI Overviews." },
            { name: "AI Mention Monitoring", path: "services/ai-mention-monitoring", desc: "See whether AI tools name your business." },
          ],
        },
        {
          name: "AI Leadership & Automation",
          children: [
            { name: "Fractional Chief AI Officer", path: "solutions-fractional-caio", desc: "Senior AI leadership without a full-time hire." },
            { name: "Fractional CMO", path: "solutions-fractional-cmo", desc: "C-level marketing strategy on a fractional basis." },
            { name: "AI Automation", path: "solutions-ai-automation", desc: "Automate repetitive work in systems you own." },
            { name: "AI Agents", path: "solutions-ai-agents", desc: "Agents that qualify leads and follow up." },
          ],
        },
        {
          name: "Growth & Conversion",
          children: [
            { name: "Conversion Rate Optimization", path: "services/conversion-rate-optimization", desc: "Turn more visits into calls and booked jobs." },
            { name: "Lead Generation", path: "solutions-lead-generation", desc: "Fill the pipeline with people ready to buy." },
            { name: "Paid Advertising", path: "solutions-paid-advertising", desc: "Campaigns across Google, Meta, and more." },
            { name: "CRM Management", path: "solutions-crm-management", desc: "Follow-up and pipeline tracking you control." },
            { name: "Email & CRM Automation", path: "services/email-automation", desc: "Nurture, reminders, and follow-up sequences." },
            { name: "Reputation Management", path: "services/reputation-management", desc: "Real reviews, requests, and responses." },
          ],
        },
        {
          name: "Brand & Content",
          children: [
            { name: "Website Design", path: "services/website-design", desc: "Marketing sites built to convert and rank." },
            { name: "Brand Strategy", path: "services/brand-strategy", desc: "Positioning, messaging, and creative direction." },
            { name: "Video Production", path: "services/video-production", desc: "Brand, proof, and campaign video." },
            { name: "Social Media", path: "solutions-social-media", desc: "Organic social that supports real demand." },
            { name: "Podcasting", path: "podcast", desc: "Studio recording, production, and the show." },
            { name: "Custom Apps", path: "solutions-custom-apps", desc: "Internal tools and customer-facing software." },
          ],
        },
      ],
      note: {
        text: "Every service is installed in accounts you own, built around search, websites, automation, and follow-up.",
        links: [
          { name: "View All Services", path: "solutions" },
          { name: "Book a free strategy call", path: "free-proposal" },
        ],
      },
    },
    {
      name: "Industries",
      path: "industries",
      groups: [
        {
          name: "Home Services",
          children: INDUSTRY_MENU.filter((item) => [
            "Home Services",
            "HVAC",
            "Plumbing",
            "Electrical",
            "Landscaping",
            "Pest Control",
          ].includes(item.name)),
        },
        {
          name: "Trades",
          children: INDUSTRY_MENU.filter((item) => [
            "Handyman",
            "Flooring",
            "Pool Builders",
            "Painting",
            "Concrete & Masonry",
            "Garage Doors",
          ].includes(item.name)),
        },
        {
          name: "Construction",
          children: INDUSTRY_MENU.filter((item) => [
            "Construction",
            "Contractors",
            "Roofing",
            "Windows & Doors",
            "Solar",
            "Deck Builders",
          ].includes(item.name)),
        },
        {
          name: "Professional",
          children: INDUSTRY_MENU.filter((item) => [
            "Healthcare",
            "Finance",
            "Legal Services",
            "Real Estate",
            "Senior Care",
            "Veterinary Clinics",
          ].includes(item.name)),
        },
        {
          name: "Commercial",
          children: INDUSTRY_MENU.filter((item) => [
            "Facility Services",
            "Automotive",
            "Private Schools",
            "B2B & Technology",
            "Cleaning & Janitorial",
            "Security & Alarm",
          ].includes(item.name)),
        },
      ],
      note: {
        text: "We help all service-based businesses, including clinics, professional services, and local or B2B service companies.",
        links: [
          { name: "All industries", path: "industries" },
          { name: "Book a free strategy call", path: "free-proposal" },
        ],
      },
    },
    { name: "Reviews", path: "reviews" },
    {
      name: "About",
      path: "about",
      groups: [
        {
          name: "Company",
          children: [
            { name: "About Us", path: "about", desc: "Who we are and how we work with clients." },
            { name: "Contact", path: "contact", desc: "Call, email, or visit the North Salt Lake office." },
            { name: "Careers", path: "careers", desc: "Join the Disruptors Media team." },
            { name: "Service Areas", path: "service-areas", desc: "Cities we serve across the U.S." },
            { name: "FAQ", path: "faq", desc: "Answers about services and process." },
          ],
        },
        {
          name: "Work & Proof",
          children: [
            { name: "Our Work", path: "work", desc: "Client projects and published results." },
            { name: "Client Reviews", path: "reviews", desc: "Video testimonials and Google reviews." },
            { name: "Our Process", path: "process", desc: "How we audit, build, and report." },
          ],
        },
      ],
      note: {
        text: "Ready to talk growth?",
        links: [
          { name: "Book a free strategy call", path: "free-proposal" },
        ],
      },
    },
    // "Change Blog to Resources and have service areas, glossary and blog be the dropdown"
    // (Tyler, 3 Dec 2026). Company and proof pages now live under About.
    {
      name: "Resources",
      groups: [
        {
          name: "Tools",
          children: [
            { name: "Free Tools", path: "tools", desc: "SEO and AI search tools, no signup." },
            { name: "ROAS Calculator", path: "tools/roas-calculator", desc: "Model leads, closes, revenue, and ROAS." },
            { name: "Free Resources", path: "free-resources", desc: "Downloadable checklists and guides." },
          ],
        },
        {
          name: "Learn",
          children: [
            { name: "Research", path: "research", desc: "Sourced marketing statistics and reports." },
            { name: "Glossary", path: "glossary", desc: "AI marketing terms, explained." },
            { name: "Blog", path: "blog", desc: "Guides and insights." },
            { name: "Videos", path: "videos", desc: "Long-form AI marketing videos." },
            { name: "Shorts", path: "videos#shorts", desc: "Short clips from the same channel." },
            { name: "Podcast", path: "podcast", desc: "Conversations on AI and marketing." },
          ],
        },
      ],
    }
  ];
  const [openMenu, setOpenMenu] = React.useState(null);
  const [dropdownTop, setDropdownTop] = React.useState(96);
  const [headerBottom, setHeaderBottom] = React.useState(96);
  const headerBarRef = React.useRef(null);
  const headerRef = React.useRef(null);
  const mobileMenuButtonRef = React.useRef(null);
  const dropdownPanelRef = React.useRef(null);
  const closeMobileMenu = React.useCallback(() => setMobileMenuOpen(false), []);
  const closeDesktopMenu = React.useCallback(() => setOpenMenu(null), []);
  useFocusTrap(mobileMenuOpen, headerRef, {
    onEscape: closeMobileMenu,
    returnFocusRef: mobileMenuButtonRef,
    autoFocus: false,
  });
  useFocusTrap(Boolean(openMenu), dropdownPanelRef, {
    onEscape: closeDesktopMenu,
    autoFocus: false,
  });
  const menuCloseTimer = React.useRef(null);
  // After picking an item the menu closes and stays closed until the pointer leaves it, so it
  // doesn't pop straight back open under a cursor that hasn't moved.
  const hoverSuppressed = React.useRef(false);
  const hoverOpenedAt = React.useRef(0);
  const openDropdown = (name) => {
    clearTimeout(menuCloseTimer.current);
    if (hoverSuppressed.current) return;
    if (openMenu !== name) hoverOpenedAt.current = Date.now();
    setOpenMenu(name);
  };
  const pickDropdownItem = () => {
    hoverSuppressed.current = true;
    clearTimeout(menuCloseTimer.current);
    setOpenMenu(null);
  };
  const closeDropdownSoon = () => {
    clearTimeout(menuCloseTimer.current);
    menuCloseTimer.current = setTimeout(() => setOpenMenu(null), 150);
  };
  const isActive = (path) => location.pathname === `/${path}` || location.pathname.startsWith(`/${path}/`);
  const menuIsActive = (item) => {
    if (item.path && isActive(item.path)) return true;
    if (item.children?.some((c) => isActive(c.path))) return true;
    if (item.groups?.some((g) => g.children.some((c) => isActive(c.path)))) return true;
    return false;
  };

  // Close the dropdown on route change or a click outside it. Escape is handled by the focus trap.
  React.useEffect(() => setOpenMenu(null), [location.pathname]);
  React.useEffect(() => {
    if (!openMenu) return undefined;
    const onDown = (e) => !e.target.closest?.("[data-nav-dropdown]") && setOpenMenu(null);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("pointerdown", onDown);
    };
  }, [openMenu]);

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
    if (adsMeasurementAllowed() && typeof window.fbq === 'function') {
      window.fbq('track', 'PageView');
    }
  }, [location.pathname]);

  React.useEffect(() => {
    setMobileMenuOpen(false);
    setMobileSection(null);
    // In-page anchors (#book, #faq, /glossary#term): go to the target, not the top. Depending on
    // the whole location object used to send every "#book" click straight back to the top of
    // the page (3 Dec 2026: "Book a call with Kyle" looked like it did nothing).
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1));
      const headerOffset = 140 + bannerOffsetRef.current;
      let cancelled = false;
      let tries = 0;
      const timers = [];
      const align = () => {
        if (cancelled) return false;
        const el = document.getElementById(id);
        if (!el) return false;
        const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerOffset);
        // Instant scroll: GSAP ScrollTrigger.refresh() cancels smooth scrolling and
        // restores the previous position after lazy pages and the footer mount.
        if (Math.abs(window.scrollY - top) > 8) window.scrollTo(0, top);
        return true;
      };
      const waitForTarget = () => {
        if (cancelled) return;
        if (align()) {
          [350, 650, 1000, 1600].forEach((delay) => {
            timers.push(setTimeout(align, delay));
          });
          return;
        }
        tries += 1;
        if (tries < 25) timers.push(setTimeout(waitForTarget, 100));
      };
      timers.push(setTimeout(waitForTarget, 40));
      return () => {
        cancelled = true;
        timers.forEach((timer) => clearTimeout(timer));
      };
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

  React.useEffect(() => {
    if (!mobileMenuOpen) {
      setMobileSection(null);
      return undefined;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  React.useEffect(() => {
    const updateDropdownTop = () => {
      const bar = headerBarRef.current;
      const rect = bar?.getBoundingClientRect();
      if (!bar || !rect) return;
      // backdrop-filter on the header makes position:fixed relative to that bar,
      // while getBoundingClientRect() is still viewport-based.
      const containing = bar.closest('.backdrop-blur-sm, .backdrop-blur-md') || bar;
      const containingTop = containing.getBoundingClientRect().top;
      setHeaderBottom(rect.bottom);
      setDropdownTop(rect.bottom - containingTop);
    };
    updateDropdownTop();
    window.addEventListener('scroll', updateDropdownTop, { passive: true });
    window.addEventListener('resize', updateDropdownTop);
    return () => {
      window.removeEventListener('scroll', updateDropdownTop);
      window.removeEventListener('resize', updateDropdownTop);
    };
  }, [scrolled, openMenu, bannerVisible]);

  // Conditionally apply header animation only on homepage
  const isHomePage = currentPageName === 'Home';

  return (
    <div className="min-h-screen relative">
        <a href="#main-content" className="skip-link">Skip to content</a>
        {/* Full-Screen Background Image: solid paper first, then responsive AVIF/WebP. */}
        <SiteBackground />
        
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
            <React.Suspense fallback={null}>
              <MatrixLogin onLogin={handleLoginSuccess} onClose={handleCloseMatrix} />
            </React.Suspense>
          )}

          {/* Only show normal site content if not in admin mode */}
          {!isAdminAuthenticated && (
            <>
              <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50">
            <TopAnnouncementBanner onVisibilityChange={handleBannerVisibility} />
            <div className={`w-full text-white transition-all duration-500 ease-in-out ${
              scrolled ? 'bg-black/70 backdrop-blur-md' : isHomePage ? 'bg-black/30 backdrop-blur-sm' : 'bg-black/70 backdrop-blur-md'
            }`}>
            <div className="px-3 sm:px-4 md:px-6 lg:px-3 xl:px-6 2xl:px-8">
              <div
                ref={headerBarRef}
                className={`flex justify-between items-center transition-all duration-500 ease-in-out ${
                scrolled ? 'h-16 sm:h-20' : 'h-20 sm:h-24 md:h-28 lg:h-32'
              }`}>
                <Link to={createPageUrl('')} className="flex-shrink-0">
                  <div
                    onClick={handleLogoClick}
                    className="relative cursor-pointer touch-manipulation overflow-visible py-1"
                  >
                    <img
                      src={optimizeSupabaseImage('https://ulfnzcniivkjtfaoxfmi.supabase.co/storage/v1/object/public/site-logos/logo-banner-white.webp', { width: 512, quality: 85, resize: 'contain' })}
                      alt="Disruptors Media Logo"
                      width="198"
                      height="46"
                      fetchpriority="high"
                      className={`object-contain object-left h-auto brightness-0 invert transition-all duration-500 ease-in-out ${
                        scrolled ? 'w-24 sm:w-32' : 'w-40 sm:w-52 lg:w-36 xl:w-48 2xl:w-64'
                      }`}
                    />
                  </div>
                </Link>

                <nav className="desktop-primary-nav hidden lg:flex items-center space-x-2 xl:space-x-4 2xl:space-x-8" aria-label="Primary">
                  {navItems.map((item) => (item.children || item.groups) ? (
                    <div
                      key={item.name}
                      data-nav-dropdown
                      className="relative"
                      onMouseEnter={() => openDropdown(item.name)}
                      onMouseLeave={() => {
                        hoverSuppressed.current = false;
                        closeDropdownSoon();
                      }}
                    >
                      <button
                        type="button"
                        aria-haspopup="true"
                        aria-expanded={openMenu === item.name}
                        onClick={() => {
                          hoverSuppressed.current = false;
                          // A click right after hover opened it shouldn't snap it shut again.
                          if (openMenu === item.name && Date.now() - hoverOpenedAt.current < 600) return;
                          setOpenMenu(openMenu === item.name ? null : item.name);
                        }}
                        aria-controls={`nav-dropdown-${item.name.toLowerCase()}`}
                        className={`font-supply inline-flex items-center gap-1 xl:gap-1.5 text-sm xl:text-base font-normal uppercase tracking-wider xl:tracking-widest transition-colors hover:text-gray-300 py-2 whitespace-nowrap ${menuIsActive(item) ? 'text-[#BF953F]' : ''}`}
                      >
                        <GsapScrambleText text={item.name} />
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${openMenu === item.name ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {openMenu === item.name && (
                          <motion.div
                            ref={dropdownPanelRef}
                            id={`nav-dropdown-${item.name.toLowerCase()}`}
                            initial={{ opacity: 0, y: -6, x: '-50%' }}
                            animate={{ opacity: 1, y: 0, x: '-50%' }}
                            exit={{ opacity: 0, y: -6, x: '-50%' }}
                            transition={{ duration: 0.15 }}
                            className="fixed left-1/2 z-[60] px-4 pt-2"
                            style={{
                              top: dropdownTop,
                              maxHeight: `calc(100dvh - ${headerBottom}px - 4px)`,
                              width: item.groups && item.groups.length >= 5
                                ? 'min(96vw, 1360px)'
                                : item.groups && item.groups.length >= 3
                                ? 'min(96vw, 1220px)'
                                : item.groups && item.groups.length === 2
                                  ? 'min(94vw, 1040px)'
                                  : 'min(92vw, 560px)',
                            }}
                          >
                            <div
                              className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0c] shadow-2xl"
                              style={{ maxHeight: `calc(100dvh - ${headerBottom}px - 16px)` }}
                            >
                              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2.5">
                              <div className={item.groups ? (item.groups.length >= 5 ? 'grid grid-cols-5 gap-x-2' : item.groups.length >= 4 ? 'grid grid-cols-4 gap-x-3' : item.groups.length === 3 ? 'grid grid-cols-3 gap-x-4' : 'grid grid-cols-2 gap-x-5') : ''}>
                              {(item.groups || [{ name: null, children: item.children }]).map((group) => (
                                <div key={group.name || 'items'}>
                                  {group.name && <div className="px-3 pb-1 pt-1.5 font-supply text-[13px] font-semibold uppercase tracking-[0.14em] text-[#d4ab55]">{group.name}</div>}
                                  <ul>
                                    {group.children.map((child) => (
                                      <li key={child.path}>
                                        <Link
                                          to={createPageUrl(child.path)}
                                          onClick={pickDropdownItem}
                                          className={`block rounded-xl px-3 py-1.5 transition-colors hover:bg-white/[0.06] ${isActive(child.path) ? 'bg-white/[0.04]' : ''}`}
                                        >
                                          <span className={`font-supply block text-[15px] font-semibold uppercase leading-tight tracking-[0.06em] ${isActive(child.path) ? 'text-[#BF953F]' : 'text-white'}`}>{child.name}</span>
                                          <span className="mt-0.5 block text-[14px] leading-snug normal-case tracking-normal text-[#c8c8c8]">{child.desc}</span>
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                              </div>
                              </div>
                              {item.note && (
                                <div className="shrink-0 border-t border-white/10 px-5 py-2">
                                  <p className="text-[14px] leading-snug text-[#c8c8c8]">{item.note.text}</p>
                                  <div className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1">
                                    {item.note.links.map((link) => (
                                      <Link
                                        key={link.path}
                                        to={createPageUrl(link.path)}
                                        onClick={pickDropdownItem}
                                        className="font-supply text-[13px] uppercase tracking-[0.14em] text-[#BF953F] hover:text-[#d4ab55]"
                                      >
                                        {link.name}
                                      </Link>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      key={item.name}
                      to={createPageUrl(item.path)}
                      className="font-supply text-sm xl:text-base font-normal uppercase tracking-wider xl:tracking-widest transition-colors hover:text-gray-300 py-2 whitespace-nowrap"
                    >
                      <GsapScrambleText
                        text={item.name}
                      />
                    </Link>
                  ))}
                </nav>

                {/* Crawlable copies of the dropdown destinations. Visually hidden so the
                    header looks the same; present in prerendered HTML for search engines. */}
                <nav className="sr-only" aria-label="All services, industries, and company pages" aria-hidden="true">
                  {navItems.flatMap((item) => {
                    const children = (item.groups || []).flatMap((group) => group.children || []);
                    const extras = item.note?.links || [];
                    const top = item.path ? [{ name: item.name, path: item.path }] : [];
                    return [...top, ...children, ...extras].map((link) => (
                      <a key={`${item.name}-${link.path}-${link.name}`} href={createPageUrl(link.path)} tabIndex={-1}>
                        {link.name}
                      </a>
                    ));
                  })}
                  <a href="/service-areas" tabIndex={-1}>Service areas</a>
                  <a href="/careers" tabIndex={-1}>Careers</a>
                  <a href="/ai-tools" tabIndex={-1}>AI tools</a>
                  <a href="/marketing-agency-not-delivering" tabIndex={-1}>Marketing agency not delivering</a>
                  <a href="/services/brand-strategy" tabIndex={-1}>Brand strategy</a>
                  <a href="/services/email-automation" tabIndex={-1}>Email automation</a>
                  <a href="/services/video-production" tabIndex={-1}>Video production</a>
                </nav>

                <div className="hidden lg:flex items-center gap-2 xl:gap-4">
                   {/* User Profile Dropdown */}
                   <UserProfileDropdown />

                   {/* Click-to-call */}
                   <a
                     href={CALL_PHONE_HREF}
                     aria-label={CALL_PHONE_ARIA}
                     className="group flex flex-col items-end justify-center leading-none touch-manipulation transition-opacity duration-200 hover:opacity-90"
                   >
                     <span className="font-supply text-[10px] font-semibold uppercase tracking-[0.18em] text-[#BF953F] transition-colors duration-200 group-hover:text-[#d4ab55]">
                       Call Us
                     </span>
                     <span className="mt-1 inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] xl:text-[15px] font-bold tabular-nums text-white transition-colors duration-200 group-hover:text-[#FCF6BA]">
                       <Phone className="h-3.5 w-3.5 xl:h-4 xl:w-4 flex-shrink-0 text-[#BF953F]" aria-hidden="true" />
                       {CALL_PHONE_DISPLAY}
                     </span>
                   </a>

                   <span className="h-7 w-px bg-white/20" aria-hidden="true" />

                   {/* CTA Button */}
                   <Link
                     to={createPageUrl('free-proposal')}
                     className="font-supply group relative inline-flex shrink-0 items-center justify-center h-12 px-3 xl:px-5 2xl:px-8 text-sm xl:text-base font-bold text-gold-shine uppercase bg-transparent border-2 border-[#BF953F] hover:bg-[#BF953F]/10 touch-manipulation transition-all duration-300 whitespace-nowrap"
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

                <div className="lg:hidden flex items-center gap-1.5 sm:gap-2">
                  {/* Mobile click-to-call */}
                  <a
                    href={CALL_PHONE_HREF}
                    aria-label={CALL_PHONE_ARIA}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#BF953F] transition-colors duration-200 hover:bg-white/10 hover:text-[#d4ab55] touch-manipulation"
                  >
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </a>

                  {/* Mobile User Profile */}
                  <div className="block lg:hidden">
                    <UserProfileDropdown />
                  </div>

                  {/* Mobile Menu Button */}
                  <button
                    ref={mobileMenuButtonRef}
                    type="button"
                    className="inline-flex h-11 w-11 items-center justify-center p-3 text-white touch-manipulation"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={mobileMenuOpen}
                    aria-controls="mobile-primary-menu"
                  >
                    {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                  </button>
                </div>
              </div>
            </div>

            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  id="mobile-primary-menu"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="lg:hidden border-t border-white/10 bg-[#0b0b0c]"
                >
                  <div
                    className="overflow-y-auto overscroll-contain px-4 py-4"
                    style={{ maxHeight: `calc(100vh - 5rem - ${bannerOffset}px)` }}
                  >
                    {navItems.map((item) => (item.children || item.groups) ? (
                      <div key={item.name} className="border-b border-white/10">
                        <button
                          type="button"
                          aria-expanded={mobileSection === item.name}
                          onClick={() => setMobileSection((current) => (current === item.name ? null : item.name))}
                          className="font-supply flex min-h-[48px] w-full items-center justify-between py-3 text-left text-base uppercase tracking-widest text-white touch-manipulation"
                        >
                          <span className={menuIsActive(item) ? 'text-[#BF953F]' : ''}>{item.name}</span>
                          <ChevronDown className={`h-4 w-4 text-[#BF953F] transition-transform duration-200 ${mobileSection === item.name ? 'rotate-180' : ''}`} />
                        </button>
                        {mobileSection === item.name && (
                          <div className="pb-3">
                            {(item.groups || [{ name: null, children: item.children }]).map((group) => (
                              <div key={group.name || `${item.name}-items`}>
                                {group.name && (
                                  <div className="font-supply px-1 pb-1 pt-2 text-[11px] uppercase tracking-[0.18em] text-[#BF953F]">{group.name}</div>
                                )}
                                {group.children.map((child) => (
                                  <Link
                                    key={child.path}
                                    to={createPageUrl(child.path)}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="font-supply flex min-h-[44px] items-center py-2 pl-3 text-[15px] text-white/90 touch-manipulation"
                                  >
                                    {child.name}
                                  </Link>
                                ))}
                              </div>
                            ))}
                            {item.note && (
                              <div className="mt-2 flex flex-col gap-1 border-t border-white/10 pt-2">
                                {item.note.links.map((link) => (
                                  <Link
                                    key={link.path}
                                    to={createPageUrl(link.path)}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="font-supply flex min-h-[44px] items-center text-sm uppercase tracking-widest text-[#BF953F] touch-manipulation"
                                  >
                                    {link.name}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link
                        key={item.name}
                        to={createPageUrl(item.path)}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`font-supply flex min-h-[48px] items-center border-b border-white/10 py-3 text-base uppercase tracking-widest touch-manipulation ${isActive(item.path) ? 'text-[#BF953F]' : 'text-white'}`}
                      >
                        {item.name}
                      </Link>
                    ))}
                     <a
                       href={CALL_PHONE_HREF}
                       aria-label={CALL_PHONE_ARIA}
                       onClick={() => setMobileMenuOpen(false)}
                       className="mt-4 flex min-h-[52px] w-full items-center justify-center gap-3 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-3 touch-manipulation transition-colors duration-200 hover:border-[#BF953F]/50 hover:bg-[#BF953F]/10"
                     >
                       <Phone className="h-5 w-5 flex-shrink-0 text-[#BF953F]" aria-hidden="true" />
                       <span className="flex flex-col items-start leading-none">
                         <span className="font-supply text-[10px] font-semibold uppercase tracking-[0.18em] text-[#BF953F]">Call Us</span>
                         <span className="mt-1 whitespace-nowrap text-lg font-bold tabular-nums text-white">{CALL_PHONE_DISPLAY}</span>
                       </span>
                     </a>
                     <Button asChild className="mt-3 h-12 w-full bg-white text-base text-black hover:bg-gray-200 touch-manipulation">
                        <Link to={createPageUrl('free-proposal')} onClick={() => setMobileMenuOpen(false)} className="whitespace-nowrap">
                          Let's Talk
                        </Link>
                     </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            </div>
          </header>
          
          <div className={`${!isHomePage && (bannerVisible ? 'pt-[7.5rem] sm:pt-[9rem] lg:pt-[10.5rem]' : 'pt-20 sm:pt-26')}`}>
            <AnimatePresence mode="wait">
              <motion.main
                id="main-content"
                tabIndex={-1}
                key={location.pathname}
                className="flex-1"
                style={{ minHeight: '50vh' }}
              >
                {children}
              </motion.main>
            </AnimatePresence>
          </div>

          <Footer />
          <MobileCtaBar hidden={mobileMenuOpen} />
            </>
          )}
        </div>
    </div>
  );
}

