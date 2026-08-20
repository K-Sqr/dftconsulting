"use client";

import { ArrowRight, ArrowUpRight, CheckCircle, ChevronRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/fade-in";
import { cn } from "@/lib/utils";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const services = [
    {
      title: "Bookkeeping & Financial Tracking",
      desc: "Accurate, organized records for smarter decisions.",
    },
    {
      title: "Tax Preparation & Compliance",
      desc: "Maximize deductions, ensure accuracy, minimize stress.",
    },
    {
      title: "Tax Advisory & Planning",
      desc: "Strategic planning for tax efficiency and long-term growth.",
    },
    {
      title: "Financial Education & Training",
      desc: "Empower your team with essential financial literacy and skills.",
    },
    {
      title: "Risk Management & Security",
      desc: "Protect your business, mitigate threats, and enhance stability.",
    },
  ];

  const benefits = [
    { title: "Increased Efficiency" },
    { title: "Optimized Profits" },
    { title: "Clear Vision" },
    { title: "Expert Support" },
  ];

  return (
    <div className="min-h-screen selection:bg-dft-rust/20">
      {/* Navigation */}
      <header
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-500 ease-out",
          isScrolled
            ? "bg-dft-bg/90 backdrop-blur-md border-b border-dft-ink/5 py-4"
            : "bg-transparent py-6"
        )}
      >
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-2">
            {/* Elegant simplified mark */}
            <div className="w-8 h-8 flex items-center justify-center border border-dft-navy rounded-full text-dft-navy group-hover:bg-dft-navy group-hover:text-white transition-colors duration-500">
              <span className="font-serif text-sm italic font-medium">D</span>
            </div>
            <span className="font-serif text-xl font-medium tracking-wide text-dft-navy">
              DFT Consulting
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-10">
            <Link href="#services" className="text-sm font-medium tracking-widest uppercase text-dft-ink/70 hover:text-dft-rust transition-colors">Services</Link>
            <Link href="#benefits" className="text-sm font-medium tracking-widest uppercase text-dft-ink/70 hover:text-dft-rust transition-colors">Benefits</Link>
            <Link href="#about" className="text-sm font-medium tracking-widest uppercase text-dft-ink/70 hover:text-dft-rust transition-colors">About</Link>
            <Link 
              href="#contact" 
              className="text-sm font-medium tracking-widest uppercase text-dft-navy border-b border-dft-navy/30 pb-0.5 hover:border-dft-rust hover:text-dft-rust transition-all"
            >
              Contact
            </Link>
          </nav>

          <button
            className="md:hidden text-dft-navy"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={cn(
            "fixed inset-x-0 top-[72px] bg-dft-bg border-b border-dft-ink/10 transition-all duration-300 md:hidden overflow-hidden",
            mobileMenuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
          )}
        >
          <div className="flex flex-col px-6 py-8 gap-6">
            <Link href="#services" onClick={() => setMobileMenuOpen(false)} className="text-lg font-serif">Services</Link>
            <Link href="#benefits" onClick={() => setMobileMenuOpen(false)} className="text-lg font-serif">Benefits</Link>
            <Link href="#about" onClick={() => setMobileMenuOpen(false)} className="text-lg font-serif">About</Link>
            <Link href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-lg font-serif">Contact</Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-[800px] bg-gradient-to-b from-dft-navy/[0.03] to-transparent -z-10" />
          
          <div className="max-w-[1280px] mx-auto px-6 md:px-12">
            <FadeIn>
              <div className="flex items-center gap-4 mb-8">
                <div className="h-[1px] w-12 bg-dft-gold"></div>
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-dft-rust">
                  Saint Paul, Minnesota
                </span>
              </div>
            </FadeIn>

            <div className="max-w-4xl">
              <FadeIn delay={0.1}>
                <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.05] tracking-tight mb-8">
                  Unlock Your <br />
                  <span className="italic font-light text-dft-rust">Business</span> Potential.
                </h1>
              </FadeIn>
              
              <FadeIn delay={0.2}>
                <p className="text-xl md:text-2xl text-dft-ink-muted max-w-2xl font-light leading-relaxed mb-12">
                  Your partners in financial success. Accounting, tax, and advisory support for small business owners who prefer a real person over software.
                </p>
              </FadeIn>

              <FadeIn delay={0.3}>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                  <Link 
                    href="#contact"
                    className="inline-flex items-center gap-3 bg-dft-navy text-white px-8 py-4 rounded-full text-sm font-medium tracking-widest uppercase hover:bg-dft-navy-deep hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                  >
                    Email the firm <ArrowRight size={16} />
                  </Link>
                  <a 
                    href="tel:+16517695903"
                    className="inline-flex items-center gap-2 text-dft-navy hover:text-dft-rust text-sm font-medium tracking-widest uppercase transition-colors"
                  >
                    651-769-5903
                  </a>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Identity Quote / Transition */}
        <section className="py-24 bg-dft-surface border-y border-dft-ink/5 relative overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12 flex flex-col md:flex-row md:items-center justify-between gap-12">
            <FadeIn className="md:w-1/2">
              <h2 className="text-3xl md:text-5xl leading-tight font-light">
                Accounting, Tax & <br />
                <span className="text-dft-rust italic">Small Business</span> Advisors.
              </h2>
            </FadeIn>
            <FadeIn delay={0.2} className="md:w-5/12">
              <p className="text-lg text-dft-ink-muted leading-relaxed font-light">
                We bring clarity to your finances, allowing you to focus on what you do best—growing your business.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-32 relative scroll-mt-20">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12">
            <FadeIn>
              <div className="flex items-center gap-4 mb-16 md:mb-24">
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-dft-rust">
                  01 / Services
                </span>
                <div className="h-[1px] flex-1 bg-dft-ink/10 max-w-[200px]"></div>
              </div>
            </FadeIn>

            <StaggerContainer className="grid md:grid-cols-2 gap-x-16 gap-y-12">
              {services.map((s, i) => (
                <StaggerItem key={i} className="group cursor-default">
                  <div className="border-b border-dft-ink/10 pb-8 transition-colors duration-500 group-hover:border-dft-rust/50">
                    <div className="flex items-baseline gap-6 mb-4">
                      <span className="font-serif text-dft-gold text-lg md:text-xl italic">
                        0{i + 1}
                      </span>
                      <h3 className="text-2xl md:text-3xl tracking-wide group-hover:text-dft-rust transition-colors duration-300">
                        {s.title}
                      </h3>
                    </div>
                    <p className="text-dft-ink-muted leading-relaxed pl-12 md:pl-[3.25rem]">
                      {s.desc}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Benefits Section */}
        <section id="benefits" className="py-32 bg-dft-navy text-dft-bg scroll-mt-20 relative overflow-hidden">
          {/* Subtle background decoration */}
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none mix-blend-overlay">
            <div className="w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white to-transparent"></div>
          </div>

          <div className="max-w-[1280px] mx-auto px-6 md:px-12 relative z-10">
            <FadeIn>
              <div className="flex items-center gap-4 mb-20 md:mb-28">
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-dft-gold">
                  02 / Benefits
                </span>
                <div className="h-[1px] flex-1 bg-dft-bg/10 max-w-[200px]"></div>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
              <StaggerContainer>
                {benefits.map((b, i) => (
                  <StaggerItem key={i} className="flex flex-col gap-6">
                    <div className="w-12 h-12 rounded-full border border-dft-rust/40 flex items-center justify-center text-dft-rust">
                      <CheckCircle size={20} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-2xl font-light tracking-wide text-dft-bg">
                      {b.title}
                    </h3>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 md:py-48 scroll-mt-20">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12">
            <div className="grid md:grid-cols-12 gap-16 items-center">
              <div className="md:col-span-5 relative">
                <FadeIn direction="right">
                  <div className="relative aspect-[3/4] w-full max-w-[400px] mx-auto md:mx-0 overflow-hidden rounded-tr-[80px] rounded-bl-[80px]">
                    <Image
                      src="/images/kemi-headshot.jpg"
                      alt="Kemi Animasaun, owner of DFT Consulting LLC"
                      fill
                      className="object-cover object-[50%_18%]"
                      sizes="(max-width: 768px) 100vw, 400px"
                    />
                    <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-tr-[80px] rounded-bl-[80px]"></div>
                  </div>
                  {/* Decorative elements */}
                  <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-dft-gold/30 rounded-full -z-10"></div>
                  <div className="absolute top-12 -left-6 w-16 h-16 border border-dft-rust/20 rounded-full -z-10"></div>
                </FadeIn>
              </div>

              <div className="md:col-span-6 md:col-start-7">
                <FadeIn direction="left">
                  <div className="flex items-center gap-4 mb-8">
                    <span className="text-xs font-bold tracking-[0.2em] uppercase text-dft-rust">
                      03 / About
                    </span>
                    <div className="h-[1px] w-12 bg-dft-ink/10"></div>
                  </div>
                  
                  <h2 className="text-4xl md:text-5xl mb-2 font-light">Kemi Animasaun</h2>
                  <p className="font-serif italic text-xl text-dft-gold mb-10">Consultant & Founder</p>
                  
                  <div className="space-y-6 text-lg text-dft-ink-muted font-light leading-relaxed">
                    {/* PLACEHOLDER BIO, REPLACE */}
                    <p>
                      Kemi Animasaun founded DFT Consulting LLC to give small business owners in the Twin Cities a straightforward place to bring their books, their taxes and the questions in between. She works directly with every client, so the person who prepares your return is the person who knows your business.
                    </p>
                    <p>
                      The practice serves contractors, restaurants, salons and independent professionals across the Saint Paul area. Whether you are catching up on a year of records or planning ahead for the next one, the goal is the same: clear numbers you can act on, and no surprises in April.
                    </p>
                    {/* END PLACEHOLDER BIO */}
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA Section */}
        <section id="contact" className="py-32 bg-dft-surface border-t border-dft-ink/5 scroll-mt-20 relative">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12 text-center">
            <FadeIn>
              <h2 className="text-4xl md:text-6xl lg:text-[4.5rem] font-light leading-tight mb-12">
                Ready to take control <br />
                <span className="italic text-dft-rust">of your finances?</span>
              </h2>

              <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
                <a 
                  href="mailto:dftconsulting.co@gmail.com?subject=Inquiry%20from%20the%20DFT%20Consulting%20website"
                  className="group relative inline-flex items-center justify-center bg-dft-navy text-white px-10 py-5 rounded-full text-sm font-medium tracking-widest uppercase overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Send an email <ArrowUpRight size={16} />
                  </span>
                  <div className="absolute inset-0 bg-dft-navy-deep translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
                </a>
                <div className="h-[1px] w-12 bg-dft-ink/20 sm:hidden"></div>
                <a 
                  href="tel:+16517695903"
                  className="font-serif italic text-2xl hover:text-dft-rust transition-colors"
                >
                  651-769-5903
                </a>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 bg-dft-navy-deep text-dft-bg/70 border-t border-dft-bg/10">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 text-sm font-light">
            <span className="font-serif text-lg text-white">DFT Consulting LLC</span>
            <span className="hidden md:inline text-dft-bg/30">|</span>
            <span>Accounting, Tax & Small Business Advisors</span>
          </div>
          
          <div className="text-sm font-light flex items-center gap-6">
            <span>Saint Paul, Minnesota</span>
            <span className="text-dft-bg/30">|</span>
            <span>&copy; {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
