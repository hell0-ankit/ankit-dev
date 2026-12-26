import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { site } from "../data/site";
import { services } from "../data/services";

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesCloseTimer = useRef(null);
  const { pathname } = useLocation();
  // Close the menu and scroll to top on every page change
  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => () => clearTimeout(servicesCloseTimer.current), []);

  const openServicesMenu = () => {
    clearTimeout(servicesCloseTimer.current);
    setServicesOpen(true);
  };

  const closeServicesMenu = () => {
    clearTimeout(servicesCloseTimer.current);
    servicesCloseTimer.current = setTimeout(() => setServicesOpen(false), 180);
  };

  const navLinkClass = ({ isActive }) =>
    `transition hover:text-cyan-400 ${isActive ? "text-white" : "text-slate-300"}`;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-800/60 bg-site-header">
        <nav className="relative mx-auto flex h-20 max-w-6xl items-center px-5">
          <Link to="/" className="flex shrink-0 items-center gap-3 font-display text-xl font-bold text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-blue-500/80 bg-site-brand text-cyan-300 shadow-brand-mark">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                <path d="m8.5 7-4 5 4 5M15.5 7l4 5-4 5M13.5 4l-3 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="flex flex-col">
              <span><span className="text-white">Ankit</span><span className="text-cyan-400">.dev</span></span>
              <span className="mt-1 text-[10px] font-medium leading-none tracking-wide text-slate-400">Building Digital Experiences</span>
            </span>
          </Link>

          <button
            type="button"
            className="ml-auto flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-200 lg:hidden"
            aria-expanded={open}
            aria-controls="primary-navigation"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => {
              setOpen((current) => !current);
              setServicesOpen(false);
            }}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
              {open ? (
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>

          <div
            id="primary-navigation"
            className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-full z-50 max-h-[calc(100vh-80px)] flex-col gap-1 overflow-y-auto border-b border-slate-800 bg-site-header px-5 py-5 lg:relative lg:left-auto lg:right-auto lg:top-auto lg:ml-auto lg:max-h-none lg:flex lg:flex-row lg:items-center lg:gap-8 lg:overflow-visible lg:border-0 lg:bg-transparent lg:px-0 lg:py-0`}
          >
            <NavLink to="/" end className={navLinkClass}>Home</NavLink>
            <NavLink to="/about" className={navLinkClass}>About</NavLink>
            <div
              className="relative"
              onMouseEnter={() => {
                if (window.matchMedia("(hover: hover) and (min-width: 1024px)").matches) {
                  openServicesMenu();
                }
              }}
              onMouseLeave={() => {
                if (window.matchMedia("(hover: hover) and (min-width: 1024px)").matches) {
                  closeServicesMenu();
                }
              }}
            >
              <div className="flex items-center justify-between">
                <NavLink
                  to="/services"
                  className={`${navLinkClass({ isActive: pathname.startsWith("/services") })} flex items-center gap-2 py-2 lg:py-0`}
                >
                  Services
                </NavLink>
                <button
                  type="button"
                  className="ml-1 p-2 text-slate-300 transition hover:text-cyan-400"
                  aria-expanded={servicesOpen}
                  aria-controls="services-submenu"
                  aria-label="Toggle Services submenu"
                  onClick={() => setServicesOpen((current) => !current)}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                  >
                    <path d="m6 8 4 4 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>

              <div
                id="services-submenu"
                className={`${servicesOpen ? "block" : "hidden"} mt-1 rounded-lg border border-slate-800/80 bg-site-menu p-2 lg:absolute lg:left-1/2 lg:top-full lg:mt-2 lg:w-[560px] lg:-translate-x-1/2 lg:rounded-xl lg:border-slate-700/80 lg:p-3 lg:shadow-2xl lg:shadow-black/50`}
              >
                <div className="mb-2 hidden items-center justify-between px-2 pt-1 lg:flex">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Explore services</p>
                  <Link to="/services" className="text-xs font-semibold text-cyan-400 hover:text-cyan-300">
                    View all
                  </Link>
                </div>
                <div className="grid gap-1 lg:grid-cols-2">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      to={`/services/${service.slug}`}
                      className="block rounded-lg px-3 py-2.5 text-sm leading-5 text-slate-300 transition hover:bg-blue-500/10 hover:text-cyan-300 lg:px-4"
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
                <Link
                  to="/services"
                  className="mt-1 flex items-center justify-between border-t border-slate-800 px-3 py-3 text-sm font-semibold text-cyan-400 lg:hidden"
                >
                  View all services
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <div className="mt-3 flex flex-col gap-3 lg:ml-8 lg:mt-0 lg:flex-row lg:gap-4">
              <a
                href={site.resume || "/ankit_singh.pdf"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 items-center justify-center gap-2 rounded-lg border border-white/10 bg-site-control px-4 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/60"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-cyan-300">
                  <path d="M12 3v12m0 0 5-5m-5 5-5-5M5 16v3h14v-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Resume
              </a>
              <Link className="flex h-10 items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 px-4 text-sm font-bold text-white shadow-primary-action transition hover:-translate-y-0.5 hover:brightness-110" to="/contact">
                Start a Project
              </Link>
            </div>
          </div>
        </nav>
      </header>
      <main><Outlet /></main>
      <footer className="relative overflow-hidden border-t border-slate-800/80 bg-site-footer text-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-5 pb-8 pt-14">
          <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.2fr_1.2fr]">
            <div>
              <Link to="/" className="mb-5 inline-flex items-center gap-3 font-display text-xl font-bold">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/70 bg-site-brand text-cyan-300">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                    <path d="m8.5 7-4 5 4 5M15.5 7l4 5-4 5M13.5 4l-3 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="flex flex-col">
                  <span>Ankit<span className="text-cyan-400">.dev</span></span>
                  <span className="mt-1 text-[10px] font-medium leading-none tracking-wide text-slate-400">Building Digital Experiences</span>
                </span>
              </Link>
              <p className="description max-w-xs leading-6 text-slate-400">
                Building thoughtful digital experiences for businesses ready to grow.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1.5 text-xs font-medium text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Available for projects
              </span>
            </div>

            <div>
              <h2 className="mb-4 text-sm font-semibold text-white">Explore</h2>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><Link className="transition hover:text-cyan-300" to="/">Home</Link></li>
                <li><Link className="transition hover:text-cyan-300" to="/about">About</Link></li>
                <li><Link className="transition hover:text-cyan-300" to="/services">Services</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="mb-4 text-sm font-semibold text-white">Services</h2>
              <ul className="space-y-3 text-sm text-slate-400">
                {services.slice(0, 4).map((service) => (
                  <li key={service.slug}>
                    <Link className="transition hover:text-cyan-300" to={`/services/${service.slug}`}>
                      {service.title}
                    </Link>
                  </li>
                ))}
                <li><Link className="font-medium text-cyan-400 transition hover:text-cyan-300" to="/services">View all services <span aria-hidden="true">→</span></Link></li>
              </ul>
            </div>

            <div>
              <h2 className="mb-3 text-sm font-semibold text-white">Have a project in mind?</h2>
              <p className="description mb-5 leading-6 text-slate-400">Let’s talk about what you’re planning and how I can help.</p>
              <Link className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-0 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cyan-500/20" to="/contact">
                Start a Project
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                  <path d="M3 10h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              {site.email && <a className="mt-4 block text-sm text-slate-400 transition hover:text-cyan-300" href={`mailto:${site.email}`}>{site.email}</a>}
              <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-400">
                {Object.entries(site.social).map(([name, url]) => url && (
                  <a key={name} className="transition hover:text-cyan-300" href={url} target="_blank" rel="noopener noreferrer">{name}</a>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="inline-flex items-center gap-1 transition hover:text-cyan-300">
              Back to top <span aria-hidden="true">↑</span>
            </button>
          </div>
        </div>
      </footer>
      {site.whatsapp && <a className="btn fixed bottom-4 right-4" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp us</a>}
    </>
  );
}
