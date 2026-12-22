"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FiMenu, FiX, FiChevronDown } from "react-icons/fi";
import {
  Search, Activity, ShieldCheck, FileCheck, ClipboardList, AlertTriangle,
  Bug, GraduationCap, Files, Smartphone, ShieldAlert, Eye, Video,
  ArrowUpRight, Building2, BookOpen, BriefcaseBusiness, PhoneCall,
} from "lucide-react";

const services = [
  { title: "Digital Forensic Assessments", slug: "digital-forensic-assessments", icon: Search },
  { title: "Proactive & Reactive Digital Fraud Investigations", slug: "proactive-reactive-digital-fraud-investigations", icon: Activity },
  { title: "Due Diligence", slug: "due-diligence", icon: ShieldCheck },
  { title: "Digital Compliance", slug: "digital-compliance", icon: FileCheck },
  { title: "Digital Forensic Readiness Assessments", slug: "digital-forensic-readiness-assessments", icon: ClipboardList },
  { title: "Digital Forensic Incident Response", slug: "digital-forensic-incident-response", icon: AlertTriangle },
  { title: "Forensic Malware Investigation", slug: "forensic-malware-investigation", icon: Bug },
  { title: "Training", slug: "training", icon: GraduationCap },
  { title: "E-Discovery", slug: "e-discovery", icon: Files },
  { title: "Device Forensics", slug: "device-forensics", icon: Smartphone },
  { title: "Reputation Management", slug: "reputation-management", icon: ShieldAlert },
  { title: "Social Media Monitoring", slug: "social-media-monitoring", icon: Eye },
  { title: "Audio & Video Forensic Analysis", slug: "audio-video-forensic-analysis", icon: Video },
  { title: "Cloud and IT Consulting", slug: "cloud-it-consulting", icon: Search },
];

const navItems = [
  { label: "Home", href: "/home" },
  { label: "About", href: "/about-us" },
  { label: "Industries", href: "/industries", icon: Building2 },
  { label: "Case Studies", href: "/case-studies", icon: BriefcaseBusiness },
  { label: "Insights", href: "/blogs", icon: BookOpen },
  { label: "Contact Us", href: "/contact" },
];

export default function NavBar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [showMega, setShowMega] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const isActive = (path) => pathname === path || pathname.startsWith(`${path}/`);
  const servicesActive = pathname.startsWith("/services") || pathname === "/our-services";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
    setShowMega(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-5 pt-3 sm:pt-4">
      <div className="mx-auto max-w-[1440px] relative">
        {/* Main navigation */}
        <div className={`flex items-center justify-between gap-4 rounded-2xl border border-white/70 px-4 sm:px-6 py-3 transition-all duration-300 ${scrolled ? "bg-white shadow-xl shadow-slate-900/10" : "bg-white/90 backdrop-blur-xl shadow-lg shadow-slate-900/5"}`}>
          <Link href="/home" className="flex-shrink-0" aria-label="Everence Technologies home">
            <img src="/homebg/logo.png" alt="Everence Technologies" className="h-8 sm:h-9 w-auto" />
          </Link>

          <nav className="hidden xl:flex items-center gap-1 2xl:gap-2" aria-label="Main navigation">
            <Link href="/home" className={`px-3 py-2 rounded-xl text-[13px] font-semibold tracking-wide transition ${isActive("/home") ? "text-[#e6531b]" : "text-slate-700 hover:text-[#e6531b]"}`}>HOME</Link>
            <Link href="/about-us" className={`px-3 py-2 rounded-xl text-[13px] font-semibold tracking-wide transition ${isActive("/about-us") ? "text-[#e6531b]" : "text-slate-700 hover:text-[#e6531b]"}`}>ABOUT</Link>

            {/* Services mega menu */}
            <div className="relative" onMouseEnter={() => setShowMega(true)} onMouseLeave={() => setShowMega(false)}>
              <button type="button" onClick={() => setShowMega((v) => !v)} aria-expanded={showMega} className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-[13px] font-semibold tracking-wide transition ${servicesActive || showMega ? "text-[#e6531b]" : "text-slate-700 hover:text-[#e6531b]"}`}>
                SERVICES <FiChevronDown className={`transition-transform ${showMega ? "rotate-180" : ""}`} />
              </button>
              {showMega && (
                <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3 w-[min(1120px,calc(100vw-40px))]" onMouseEnter={() => setShowMega(true)}>
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/15">
                    <div className="grid grid-cols-12">
                      <aside className="col-span-4 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-7 xl:p-8 text-white">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-orange-300"><span className="h-1.5 w-1.5 rounded-full bg-orange-400" /> Our expertise</span>
                        <h3 className="mt-4 text-2xl xl:text-3xl font-bold leading-tight">Digital evidence.<br />Clear answers.</h3>
                        <p className="mt-4 text-sm leading-6 text-slate-300">Investigations, forensic expertise and compliance support to help you respond with confidence.</p>
                        <Link href="/our-services" onClick={() => setShowMega(false)} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#e6531b] px-4 py-3 text-sm font-semibold text-white hover:bg-orange-600 transition">Explore all services <ArrowUpRight size={16} /></Link>
                        <div className="mt-8 border-t border-white/15 pt-5 text-sm text-slate-300"><span className="font-semibold text-white">Need urgent assistance?</span><br />Our team is ready to help.</div>
                        <Link href="/emergency" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-orange-300 hover:text-white"><PhoneCall size={16} /> Emergency response</Link>
                      </aside>
                      <div className="col-span-8 p-6 xl:p-8">
                        <div className="mb-5 flex items-center justify-between gap-4"><div><h4 className="text-lg font-bold text-slate-900">Services</h4><p className="mt-1 text-sm text-slate-500">Specialist capabilities for complex digital matters</p></div><Link href="/our-services" className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-[#e6531b] hover:underline">View all <ArrowUpRight size={15} /></Link></div>
                        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                          {services.map(({ title, slug, icon: Icon }) => {
                            const active = isActive(`/services/${slug}`);
                            return <Link key={slug} href={`/services/${slug}`} onClick={() => setShowMega(false)} className={`group flex items-start gap-3 rounded-xl p-3 transition ${active ? "bg-orange-50" : "hover:bg-slate-50"}`}>
                              <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition ${active ? "bg-[#e6531b] text-white" : "bg-slate-100 text-slate-600 group-hover:bg-orange-100 group-hover:text-[#e6531b]"}`}><Icon size={18} /></span>
                              <span className={`text-[13px] leading-5 font-medium ${active ? "text-[#e6531b]" : "text-slate-700 group-hover:text-slate-950"}`}>{title}</span>
                            </Link>;
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {navItems.slice(2).map(({ label, href }) => <Link key={href} href={href} className={`px-3 py-2 rounded-xl text-[13px] font-semibold tracking-wide whitespace-nowrap transition ${isActive(href) ? "text-[#e6531b]" : "text-slate-700 hover:text-[#e6531b]"}`}>{label.toUpperCase()}</Link>)}
          </nav>

          <div className="hidden xl:flex items-center gap-2 flex-shrink-0">
            <Link href="/emergency" className="inline-flex items-center gap-2 rounded-full bg-[#e6531b] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-500/20 transition hover:bg-orange-600 hover:shadow-lg"><PhoneCall size={16} /> Emergency</Link>
          </div>

          <button type="button" onClick={() => setMenuOpen(true)} className="xl:hidden flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-900 hover:bg-orange-100 hover:text-[#e6531b] transition" aria-label="Open menu"><FiMenu size={22} /></button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && <div className="xl:hidden fixed inset-0 z-[60] bg-slate-950/40 backdrop-blur-sm" onClick={() => setMenuOpen(false)}>
        <div className="ml-auto flex h-full w-full max-w-md flex-col overflow-y-auto bg-white p-5 sm:p-7 shadow-2xl" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center justify-between border-b border-slate-100 pb-5"><Link href="/home"><img src="/homebg/logo.png" alt="Everence Technologies" className="h-8 w-auto" /></Link><button type="button" onClick={() => setMenuOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100" aria-label="Close menu"><FiX size={22} /></button></div>
          <nav className="mt-5 flex flex-col" aria-label="Mobile navigation">
            <Link href="/home" className={`mobile-nav-item ${isActive("/home") ? "text-[#e6531b]" : ""}`}>Home</Link>
            <Link href="/about-us" className={`mobile-nav-item ${isActive("/about-us") ? "text-[#e6531b]" : ""}`}>About us</Link>
            <div className="border-b border-slate-100">
              <button type="button" onClick={() => setMobileServicesOpen((v) => !v)} className={`flex w-full items-center justify-between py-4 text-base font-semibold ${servicesActive ? "text-[#e6531b]" : "text-slate-800"}`}>Services <FiChevronDown className={`transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} /></button>
              {mobileServicesOpen && <div className="mb-4 grid gap-1 pl-2">
                <Link href="/our-services" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 text-sm font-semibold text-[#e6531b]">All Services</Link>
                {services.map(({ title, slug, icon: Icon }) => <Link key={slug} href={`/services/${slug}`} onClick={() => setMenuOpen(false)} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-[#e6531b]"><Icon size={17} className="shrink-0" />{title}</Link>)}
              </div>}
            </div>
            {navItems.slice(2).map(({ label, href }) => <Link key={href} href={href} className={`mobile-nav-item ${isActive(href) ? "text-[#e6531b]" : ""}`}>{label}</Link>)}
            <Link href="/emergency" className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#e6531b] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/20"><PhoneCall size={17} /> Emergency response</Link>
          </nav>
          <div className="mt-auto pt-8 text-xs text-slate-400">Everence Technologies · Digital Forensics & Cybersecurity</div>
        </div>
      </div>}

      <style jsx>{`
        .mobile-nav-item { display: block; padding: 16px 0; border-bottom: 1px solid #f1f5f9; font-size: 16px; font-weight: 600; color: #334155; transition: color .2s; }
        .mobile-nav-item:hover { color: #e6531b; }
      `}</style>
    </header>
  );
}
