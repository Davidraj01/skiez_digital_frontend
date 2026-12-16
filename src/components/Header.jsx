// src/components/Header.jsx
import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { Link, useLocation } from "react-router-dom";
import {
  Code2,
  Layers,
  Smartphone,
  LayoutGrid,
  Megaphone,
  Search,
  Mail,
  FileText,
  Share2,
  Target,
  TrendingUp,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import logo from "/skiez-logo.png";

const MotionLink = motion(Link);

const DEVELOPMENT_SERVICES = [
  {
    label: "Web Development",
    href: "/services/web-development",
    icon: Code2,
    desc: "Fast, responsive websites and custom web solutions built for scale.",
  },
  {
    label: "UI / UX Design",
    href: "/services/ui-ux",
    icon: Layers,
    desc: "Stunning, intuitive interfaces crafted by experienced product designers.",
  },
  {
    label: "Mobile Apps",
    href: "/services/mobile-apps",
    icon: Smartphone,
    desc: "High-performing iOS and Android apps with seamless usability.",
  },
  {
    label: "All Services",
    href: "/services",
    icon: LayoutGrid,
    desc: "Explore our end-to-end digital engineering and growth capabilities.",
  },
];

const MARKETING_SERVICES = [
  {
    label: "Digital Marketing",
    href: "/services/seo-marketing",
    icon: Megaphone,
    desc: "Elevate your brand's online presence with full-funnel strategies.",
  },
  {
    label: "SEO Services",
    href: "/services/digital-marketing/seo",
    icon: Search,
    desc: "Boost search rankings and high-intent organic visibility.",
  },
  {
    label: "Google Campaigns",
    href: "/services/digital-marketing/google-campaigns",
    icon: TrendingUp,
    desc: "Drive targeted traffic across Search, Display & YouTube ads.",
  },
  {
    label: "Meta Ads",
    href: "/services/digital-marketing/meta-ads",
    icon: Target,
    desc: "Scale leads and sales with targeted Facebook & Instagram campaigns.",
  },
  {
    label: "Social Media Marketing",
    href: "/services/digital-marketing/social-media",
    icon: Share2,
    desc: "Engage audiences with creative storytelling and brand growth.",
  },
  {
    label: "Content Marketing",
    href: "/services/digital-marketing/content-marketing",
    icon: FileText,
    desc: "Engage audiences with compelling, authoritative brand content.",
  },
  {
    label: "Email Marketing",
    href: "/services/digital-marketing/email-marketing",
    icon: Mail,
    desc: "Nurture leads and drive conversions with automated email flows.",
  },
];

const LINKS = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    hasMegaMenu: true,
    children: [
      ...DEVELOPMENT_SERVICES.slice(0, 3),
      {
        label: "Digital Marketing",
        href: "/services/seo-marketing",
        children: MARKETING_SERVICES.slice(1),
      },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "https://blog.skiezdigital.com/", external: true },
  { label: "Contact", href: "/contact" },
];

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 1024 : false
  );

  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  return isMobile;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const isMobile = useIsMobile();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpenMap, setMobileOpenMap] = useState({});
  const [scrolled, setScrolled] = useState(false);
  const closeTimerRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!isMobile && open) setOpen(false);
  }, [isMobile, open]);

  useEffect(() => {
    setOpenDropdown(null);
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function onDocClick(e) {
      if (
        !e.target.closest("[data-dd-panel]") &&
        !e.target.closest("[data-dd-button]")
      ) {
        setOpenDropdown(null);
      }
    }
    function onKeyDown(e) {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setOpen(false);
      }
    }
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  function toggleMobileSub(label) {
    setMobileOpenMap((m) => ({ ...m, [label]: !m[label] }));
  }

  function clearCloseTimer() {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }

  function scheduleClose(delay = 160) {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
      closeTimerRef.current = null;
    }, delay);
  }

  const isServicesOpen = openDropdown === "Services";

  const isRouteActive = (href) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[99999] isolate">
        <div
          className={clsx(
            "transition-all duration-200 border-b",
            scrolled || isServicesOpen
              ? "bg-white border-slate-200 shadow-sm"
              : "bg-white/95 backdrop-blur-sm border-slate-200/80"
          )}
        >
          <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-10 flex items-center justify-between h-[72px] sm:h-[78px]">
            {/* Logo */}
            <Link to="/" className="inline-flex items-center gap-3 shrink-0">
              <img
                src={logo}
                alt="Skiez Digital Logo"
                className="w-28 sm:w-32 lg:w-36 h-14 sm:h-16 lg:h-[64px] object-contain"
              />
            </Link>

            {/* Desktop nav */}
            <nav
              className="hidden lg:flex items-center h-full"
              aria-label="Primary Navigation"
            >
              <ul className="flex items-center gap-6 xl:gap-8 text-[15px] xl:text-[15.5px] font-semibold tracking-[-0.01em] text-slate-950 h-full whitespace-nowrap">
                {LINKS.map((l) => {
                  if (!l.hasMegaMenu) {
                    if (l.external) {
                      return (
                        <li key={l.href} className="h-full flex items-center">
                          <a
                            href={l.href}
                            className="relative h-full inline-flex items-center hover:text-teal-600 transition-colors"
                          >
                            {l.label}
                          </a>
                        </li>
                      );
                    }
                    const active = isRouteActive(l.href);
                    return (
                      <li key={l.href} className="h-full flex items-center">
                        <Link
                          to={l.href}
                          className={clsx(
                            "relative h-full inline-flex items-center transition-colors",
                            active
                              ? "text-teal-600"
                              : "text-slate-950 hover:text-teal-600"
                          )}
                        >
                          {l.label}
                          {active && (
                            <span className="absolute inset-x-0 bottom-0 h-[2.5px] bg-teal-600 rounded-t-full" />
                          )}
                        </Link>
                      </li>
                    );
                  }

                  const servicesActive = isRouteActive("/services");
                  return (
                    <li
                      key={l.href}
                      className="static h-full flex items-center"
                      onMouseEnter={() => {
                        clearCloseTimer();
                        setOpenDropdown(l.label);
                      }}
                      onMouseLeave={() => {
                        scheduleClose(160);
                      }}
                    >
                      <Link
                        to="/services"
                        data-dd-button
                        aria-haspopup="true"
                        aria-expanded={isServicesOpen}
                        onFocus={() => {
                          clearCloseTimer();
                          setOpenDropdown("Services");
                        }}
                        onClick={() => setOpenDropdown(null)}
                        className={clsx(
                          "relative h-full inline-flex items-center gap-1.5 transition-colors px-1",
                          isServicesOpen || servicesActive
                            ? "text-teal-600"
                            : "text-slate-950 hover:text-teal-600"
                        )}
                      >
                        <span>Services</span>
                        <ChevronDown
                          className={clsx(
                            "w-4 h-4 transition-transform duration-200",
                            isServicesOpen
                              ? "rotate-180 text-teal-600"
                              : "text-slate-400"
                          )}
                        />
                        {(isServicesOpen || servicesActive) && (
                          <span className="absolute inset-x-0 bottom-0 h-[2.5px] bg-teal-600 rounded-t-full" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Right CTA Button (Desktop) */}
            <div className="hidden lg:flex items-center shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors shadow-sm whitespace-nowrap"
              >
                Request Quote
              </Link>
            </div>

            {/* Mobile & Tablet toggle */}
            {isMobile && (
              <div className="inline-flex items-center gap-2">
                <button
                  className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200/70 transition shadow-sm"
                  onClick={() => setOpen((o) => !o)}
                  aria-label={open ? "Close menu" : "Open menu"}
                >
                  {open ? (
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  ) : (
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Full-Width Clean Enterprise Mega Menu (Webnexs-style) */}
        <AnimatePresence>
          {!isMobile && isServicesOpen && (
            <motion.div
              data-dd-panel
              role="region"
              aria-label="Services Mega Menu"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              onMouseEnter={() => clearCloseTimer()}
              onMouseLeave={() => scheduleClose(160)}
              className="hidden lg:block absolute inset-x-0 top-full z-50 bg-white border-b border-slate-200 shadow-[0_20px_45px_-12px_rgba(15,23,42,0.14)]"
            >
              <div className="mx-auto max-w-[1260px] px-6 md:px-8 lg:px-10 py-7 lg:py-9 max-h-[calc(100vh-80px)] overflow-y-auto">
                <div className="grid grid-cols-12 gap-6 lg:gap-12">
                  {/* Left Section: Development & Design */}
                  <div className="col-span-5 pr-4 border-r border-slate-100">
                    <div className="flex items-center justify-between mb-5 lg:mb-6">
                      <span className="text-xs font-bold uppercase tracking-[0.08em] text-teal-600">
                        Development &amp; Design
                      </span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-7 gap-y-5 lg:gap-y-7">
                      {DEVELOPMENT_SERVICES.map((item) => {
                        const Icon = item.icon;
                        const isCurrent = location.pathname === item.href;
                        return (
                          <Link
                            key={item.href + item.label}
                            to={item.href}
                            onClick={() => setOpenDropdown(null)}
                            className="group flex items-start gap-3.5 rounded-xl p-3 -m-3 hover:bg-slate-50/90 hover:shadow-[0_10px_28px_-6px_rgba(15,23,42,0.1)] transition-all duration-200"
                          >
                            <Icon
                              strokeWidth={1.5}
                              className={clsx(
                                "w-7 h-7 shrink-0 mt-0.5 transition-colors",
                                isCurrent
                                  ? "text-teal-600"
                                  : "text-teal-600 group-hover:text-teal-700"
                              )}
                            />
                            <div className="min-w-0">
                              <div
                                className={clsx(
                                  "text-[15px] font-bold tracking-[-0.01em] leading-snug transition-colors",
                                  isCurrent
                                    ? "text-teal-700"
                                    : "text-slate-950 group-hover:text-teal-600"
                                )}
                              >
                                {item.label}
                              </div>
                              <p className="text-[13px] font-normal text-slate-700 mt-1 leading-[1.5]">
                                {item.desc}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Section: Marketing */}
                  <div className="col-span-7">
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-bold uppercase tracking-[0.08em] text-teal-600">
                        Marketing
                      </span>
                      <Link
                        to="/services/seo-marketing"
                        onClick={() => setOpenDropdown(null)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-teal-600 transition-colors"
                      >
                        <span>Explore Digital Marketing</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-5 lg:gap-y-6">
                      {MARKETING_SERVICES.map((item) => {
                        const Icon = item.icon;
                        const isCurrent = location.pathname === item.href;
                        return (
                          <Link
                            key={item.href}
                            to={item.href}
                            onClick={() => setOpenDropdown(null)}
                            className="group flex items-start gap-3.5 rounded-xl p-3 -m-3 hover:bg-slate-50/90 hover:shadow-[0_10px_28px_-6px_rgba(15,23,42,0.1)] transition-all duration-200"
                          >
                            <Icon
                              strokeWidth={1.5}
                              className={clsx(
                                "w-7 h-7 shrink-0 mt-0.5 transition-colors",
                                isCurrent
                                  ? "text-teal-600"
                                  : "text-teal-600 group-hover:text-teal-700"
                              )}
                            />
                            <div className="min-w-0">
                              <div
                                className={clsx(
                                  "text-[15px] font-bold tracking-[-0.01em] leading-snug transition-colors",
                                  isCurrent
                                    ? "text-teal-700"
                                    : "text-slate-950 group-hover:text-teal-600"
                                )}
                              >
                                {item.label}
                              </div>
                              <p className="text-[13px] font-normal text-slate-700 mt-1 leading-[1.5]">
                                {item.desc}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <div aria-hidden className="h-[72px] sm:h-[78px]" />

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobile && open && (
          <motion.aside
            className="fixed inset-0 z-[100000] block pointer-events-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />

            <motion.div
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ type: "spring", damping: 24, stiffness: 280 }}
              className="relative mx-auto max-w-[1000px] w-full max-h-[85vh] overflow-y-auto rounded-b-2xl bg-white shadow-2xl p-6 md:p-8 border-b border-slate-200"
            >
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                <Link to="/" onClick={() => setOpen(false)}>
                  <img
                    src={logo}
                    alt="Skiez Digital Logo"
                    className="w-28 sm:w-32 h-14 sm:h-16 object-contain"
                  />
                </Link>
                <button
                  className="p-2 rounded-lg bg-slate-100 text-slate-700 shadow-sm"
                  onClick={() => setOpen(false)}
                  aria-label="Close mobile menu"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <nav className="flex flex-col gap-2">
                {LINKS.map((l, i) => {
                  if (!l.children) {
                    if (l.external) {
                      return (
                        <motion.a
                          key={l.href}
                          href={l.href}
                          onClick={() => setOpen(false)}
                          className="text-xl font-semibold text-slate-800 hover:text-teal-600 transition px-3 py-2.5 rounded-xl hover:bg-slate-50"
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.04 * i }}
                        >
                          {l.label}
                        </motion.a>
                      );
                    }
                    return (
                      <MotionLink
                        key={l.href}
                        to={l.href}
                        onClick={() => setOpen(false)}
                        className="text-xl font-semibold text-slate-800 hover:text-teal-600 transition px-3 py-2.5 rounded-xl hover:bg-slate-50"
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.04 * i }}
                      >
                        {l.label}
                      </MotionLink>
                    );
                  }

                  const isOpenMobile = !!mobileOpenMap[l.label];

                  return (
                    <div key={l.href} className="px-3 py-1">
                      <button
                        onClick={() => toggleMobileSub(l.label)}
                        className="w-full text-left text-xl font-semibold text-slate-800 hover:text-teal-600 transition flex items-center justify-between py-2"
                        aria-expanded={isOpenMobile}
                      >
                        <span>{l.label}</span>
                        <ChevronDown
                          className={clsx(
                            "w-5 h-5 transition-transform text-slate-500",
                            isOpenMobile ? "rotate-180 text-teal-600" : "rotate-0"
                          )}
                        />
                      </button>

                      <div
                        className={clsx(
                          "mt-1 pl-3 border-l-2 border-teal-100 overflow-hidden transition-all duration-200",
                          isOpenMobile ? "max-h-[900px] opacity-100" : "max-h-0 opacity-0"
                        )}
                      >
                        <Link
                          to="/services"
                          onClick={() => setOpen(false)}
                          className="block py-2 text-sm font-semibold text-teal-700"
                        >
                          All Services Overview →
                        </Link>

                        {l.children.map((c) => {
                          const isOpenChild = !!mobileOpenMap[c.label];
                          if (!c.children) {
                            const Icon = c.icon;
                            return (
                              <Link
                                key={c.href}
                                to={c.href}
                                onClick={() => setOpen(false)}
                                className="flex items-center gap-2.5 py-2 text-base font-medium text-slate-700 hover:text-teal-600 transition"
                              >
                                {Icon && (
                                  <Icon
                                    strokeWidth={1.5}
                                    className="w-4 h-4 text-teal-600 shrink-0"
                                  />
                                )}
                                <span>{c.label}</span>
                              </Link>
                            );
                          }

                          return (
                            <div key={c.href} className="mt-1">
                              <button
                                onClick={() => toggleMobileSub(c.label)}
                                className="w-full text-left text-base font-semibold text-slate-800 hover:text-teal-600 transition flex items-center justify-between py-2"
                                aria-expanded={isOpenChild}
                              >
                                <span>{c.label}</span>
                                <ChevronDown
                                  className={clsx(
                                    "w-4 h-4 transition-transform text-slate-400",
                                    isOpenChild ? "rotate-180 text-teal-600" : "rotate-0"
                                  )}
                                />
                              </button>

                              <div
                                className={clsx(
                                  "pl-3 border-l border-slate-200 overflow-hidden transition-all duration-200",
                                  isOpenChild ? "max-h-[600px]" : "max-h-0"
                                )}
                              >
                                <Link
                                  to={c.href}
                                  onClick={() => setOpen(false)}
                                  className="block py-1.5 text-xs font-semibold text-teal-700"
                                >
                                  Marketing Hub Overview →
                                </Link>
                                {c.children.map((gc) => {
                                  const GIcon = gc.icon;
                                  return (
                                    <Link
                                      key={gc.href}
                                      to={gc.href}
                                      onClick={() => setOpen(false)}
                                      className="flex items-center gap-2 py-1.5 text-sm text-slate-600 hover:text-teal-600 transition"
                                    >
                                      {GIcon && (
                                        <GIcon
                                          strokeWidth={1.5}
                                          className="w-3.5 h-3.5 text-teal-600 shrink-0"
                                        />
                                      )}
                                      <span>{gc.label}</span>
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </nav>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="block w-full text-center px-5 py-3 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold text-base transition"
                >
                  Request Quote
                </Link>
              </div>
            </motion.div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
