"use client";

import { useState, useEffect } from "react";

/* ─── SVG Icon Components ─── */
const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

const ChevronUpIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
  </svg>
);

/* ─── Portfolio Data ─── */
const portfolioItems = [
  {
    id: 1,
    title: "Modern Stamped Driveway",
    description: "A beautiful stamped concrete driveway with a natural stone pattern, enhancing the curb appeal of this modern home.",
    category: "Stamped Concrete",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  },
  {
    id: 2,
    title: "Classic Brushed Finish",
    description: "Traditional brushed concrete driveway providing excellent traction and timeless elegance for a suburban residence.",
    category: "Brushed Concrete",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  },
  {
    id: 3,
    title: "Exposed Aggregate Design",
    description: "Stunning exposed aggregate finish revealing beautiful natural stones, creating a unique textured surface.",
    category: "Exposed Aggregate",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
  },
  {
    id: 4,
    title: "Colored Concrete Patio & Driveway",
    description: "Integrated concrete driveway and patio area with custom coloring that complements the home's exterior palette.",
    category: "Colored Concrete",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
  },
  {
    id: 5,
    title: "Wide Format Entrance",
    description: "Expansive concrete driveway designed for a grand entrance, featuring clean lines and a smooth polished finish.",
    category: "Polished Concrete",
    image: "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&q=80",
  },
  {
    id: 6,
    title: "Decorative Border Driveway",
    description: "Elegant driveway featuring decorative stamped borders with a contrasting color scheme for added visual impact.",
    category: "Stamped Concrete",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
  },
];

const services = [
  {
    title: "Stamped Concrete",
    description: "Transform your driveway with patterns that mimic natural stone, brick, or slate at a fraction of the cost.",
    icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
  },
  {
    title: "Brushed Finish",
    description: "Classic textured finish providing excellent slip resistance and a clean, professional appearance.",
    icon: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm0 8a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1v-2zm0 8a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1v-2z",
  },
  {
    title: "Exposed Aggregate",
    description: "Reveal the natural beauty of embedded stones for a unique, decorative, and highly durable surface.",
    icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
  },
  {
    title: "Colored Concrete",
    description: "Custom-tinted concrete to perfectly match your home's exterior and landscaping aesthetic.",
    icon: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01",
  },
  {
    title: "Driveway Extensions",
    description: "Expand your existing driveway seamlessly with matching concrete work that blends perfectly.",
    icon: "M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4",
  },
  {
    title: "Repair & Resurface",
    description: "Restore cracked or worn driveways to like-new condition with expert repair and resurfacing techniques.",
    icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z",
  },
];

/* ─── Main Page Component ─── */
export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* ─── Navigation ─── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3">
              <div className="relative">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-black text-lg ${scrolled ? "bg-primary text-accent" : "bg-white/10 backdrop-blur text-white border border-white/20"}`}>
                  L
                </div>
              </div>
              <div>
                <span className={`text-xl font-bold tracking-tight ${scrolled ? "text-primary" : "text-white"}`}>
                  Lion<span className="text-accent">MB</span>
                </span>
                <p className={`text-[10px] uppercase tracking-[0.2em] ${scrolled ? "text-text-secondary" : "text-white/70"}`}>
                  Concrete Driveways
                </p>
              </div>
            </a>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-accent ${
                    scrolled ? "text-text-secondary" : "text-white/90"
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="tel:+15551234567"
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all hover:shadow-lg hover:shadow-accent/25"
              >
                <PhoneIcon />
                (555) 123-4567
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 rounded-lg ${scrolled ? "text-primary" : "text-white"}`}
            >
              {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t shadow-xl">
            <div className="px-4 py-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 text-text-secondary hover:text-accent hover:bg-surface rounded-lg transition-colors font-medium"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="tel:+15551234567"
                className="flex items-center gap-2 mt-4 bg-accent text-white px-4 py-3 rounded-lg font-semibold justify-center"
              >
                <PhoneIcon />
                (555) 123-4567
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* ─── Hero Section ─── */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80"
            alt="Beautiful home with concrete driveway"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-3xl">
            <div className="animate-fade-in-up opacity-0">
              <span className="inline-block bg-accent/20 text-accent px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide uppercase mb-6 border border-accent/30">
                Premium Concrete Solutions
              </span>
            </div>

            <h1 className="animate-fade-in-up opacity-0 animation-delay-200 text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              Crafting Driveways
              <br />
              <span className="text-accent">That Last a</span>
              <br />
              Lifetime
            </h1>

            <p className="animate-fade-in-up opacity-0 animation-delay-400 mt-6 text-lg sm:text-xl text-white/80 max-w-xl leading-relaxed">
              Professional concrete driveway installation with unmatched quality
              and craftsmanship. Transform your home&apos;s curb appeal with LionMB.
            </p>

            <div className="animate-fade-in-up opacity-0 animation-delay-600 mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all hover:shadow-xl hover:shadow-accent/25 hover:-translate-y-0.5"
              >
                Get Free Estimate
                <ArrowRightIcon />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all border border-white/20"
              >
                View Our Work
              </a>
            </div>

            {/* Stats */}
            <div className="animate-fade-in-up opacity-0 animation-delay-600 mt-16 grid grid-cols-3 gap-8 max-w-lg">
              {[
                { number: "500+", label: "Projects Done" },
                { number: "15+", label: "Years Experience" },
                { number: "100%", label: "Satisfaction" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl sm:text-4xl font-bold text-accent">{stat.number}</p>
                  <p className="text-sm text-white/60 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white/60 rounded-full" />
          </div>
        </div>
      </section>

      {/* ─── Services Section ─── */}
      <section id="services" className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent font-semibold text-sm uppercase tracking-[0.2em]">
              What We Offer
            </span>
            <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-primary" style={{ fontFamily: "'Playfair Display', serif" }}>
              Our Services
            </h2>
            <p className="mt-4 text-text-secondary text-lg">
              From classic brushed finishes to stunning stamped designs, we deliver
              concrete solutions tailored to your vision.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
              >
                <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-7 h-7 text-accent"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d={service.icon} />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Portfolio Section ─── */}
      <section id="portfolio" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent font-semibold text-sm uppercase tracking-[0.2em]">
              Our Work
            </span>
            <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-primary" style={{ fontFamily: "'Playfair Display', serif" }}>
              Featured Projects
            </h2>
            <p className="mt-4 text-text-secondary text-lg">
              Browse through our portfolio of completed concrete driveway projects
              and see the quality of our craftsmanship.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioItems.map((item) => (
              <div
                key={item.id}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-accent text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-primary mb-2">
                    {item.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── About / Why Choose Us ─── */}
      <section id="about" className="py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-accent font-semibold text-sm uppercase tracking-[0.2em]">
                Why Choose Us
              </span>
              <h2 className="mt-4 text-4xl sm:text-5xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                Built on Trust,
                <br />
                <span className="text-accent">Driven by Quality</span>
              </h2>
              <p className="mt-6 text-white/70 text-lg leading-relaxed">
                At LionMB, we take pride in every driveway we build. With over 15 years
                of experience in the concrete industry, our team delivers exceptional
                results that stand the test of time.
              </p>

              <div className="mt-10 space-y-4">
                {[
                  "Licensed, bonded, and fully insured",
                  "Premium quality materials and equipment",
                  "Custom designs tailored to your home",
                  "Transparent pricing with no hidden fees",
                  "Industry-leading warranty on all work",
                  "Timely project completion guaranteed",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckIcon />
                    <span className="text-white/80">{item}</span>
                  </div>
                ))}
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 mt-10 bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all hover:shadow-xl hover:shadow-accent/25"
              >
                Start Your Project
                <ArrowRightIcon />
              </a>
            </div>

            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80"
                  alt="LionMB team at work"
                  className="w-full h-[500px] object-cover"
                />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-6 shadow-2xl max-w-xs">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>
                <p className="text-primary font-bold text-lg">5.0 Rating</p>
                <p className="text-text-secondary text-sm">Based on 200+ customer reviews</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent font-semibold text-sm uppercase tracking-[0.2em]">
              Testimonials
            </span>
            <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-primary" style={{ fontFamily: "'Playfair Display', serif" }}>
              What Our Clients Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Michael R.",
                location: "Austin, TX",
                text: "LionMB transformed our old, cracked driveway into a stunning stamped concrete masterpiece. The team was professional, punctual, and the results exceeded our expectations!",
              },
              {
                name: "Sarah K.",
                location: "Houston, TX",
                text: "From the initial consultation to the final walkthrough, the LionMB team was incredible. Our new driveway is the talk of the neighborhood. Highly recommended!",
              },
              {
                name: "David L.",
                location: "Dallas, TX",
                text: "Outstanding quality and attention to detail. They finished the project on time and within budget. The colored concrete perfectly matches our home's exterior.",
              },
            ].map((testimonial) => (
              <div
                key={testimonial.name}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>
                <p className="text-text-secondary leading-relaxed mb-6">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                    <span className="text-accent font-bold text-lg">
                      {testimonial.name[0]}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-primary">
                      {testimonial.name}
                    </p>
                    <p className="text-text-light text-sm">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Section ─── */}
      <section className="py-20 bg-accent relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
            Ready to Transform Your Driveway?
          </h2>
          <p className="mt-4 text-white/90 text-lg max-w-2xl mx-auto">
            Get a free, no-obligation estimate today. Our experts will work with you
            to design the perfect driveway for your home.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+15551234567"
              className="inline-flex items-center justify-center gap-2 bg-white text-accent-dark hover:bg-gray-50 px-8 py-4 rounded-lg text-lg font-semibold transition-all hover:shadow-xl"
            >
              <PhoneIcon />
              Call (555) 123-4567
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-accent-dark hover:bg-accent-dark/80 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all border-2 border-white/30"
            >
              Request Estimate
            </a>
          </div>
        </div>
      </section>

      {/* ─── Contact Section ─── */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <span className="text-accent font-semibold text-sm uppercase tracking-[0.2em]">
                Get In Touch
              </span>
              <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-primary" style={{ fontFamily: "'Playfair Display', serif" }}>
                Let&apos;s Build Your
                <br />
                <span className="text-accent">Dream Driveway</span>
              </h2>
              <p className="mt-6 text-text-secondary text-lg leading-relaxed">
                Ready to get started? Contact us for a free consultation and estimate.
                We&apos;re here to answer any questions about your project.
              </p>

              <div className="mt-10 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
                    <PhoneIcon />
                  </div>
                  <div>
                    <p className="font-semibold text-primary">Phone</p>
                    <a href="tel:+15551234567" className="text-text-secondary hover:text-accent transition-colors">
                      (555) 123-4567
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-primary">Email</p>
                    <a href="mailto:info@lionmb.com" className="text-text-secondary hover:text-accent transition-colors">
                      info@lionmb.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-primary">Service Area</p>
                    <p className="text-text-secondary">
                      Serving the Greater Texas Area
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-primary">Business Hours</p>
                    <p className="text-text-secondary">Mon - Sat: 7:00 AM - 6:00 PM</p>
                    <p className="text-text-secondary">Sun: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-surface rounded-2xl p-8 lg:p-10">
              <h3 className="text-2xl font-bold text-primary mb-6">
                Request a Free Estimate
              </h3>
              <form className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all bg-white"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all bg-white"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all bg-white"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all bg-white"
                    placeholder="(555) 000-0000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Service Interested In
                  </label>
                  <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all bg-white text-text-secondary">
                    <option>Select a service</option>
                    <option>Stamped Concrete Driveway</option>
                    <option>Brushed Finish Driveway</option>
                    <option>Exposed Aggregate Driveway</option>
                    <option>Colored Concrete Driveway</option>
                    <option>Driveway Extension</option>
                    <option>Repair & Resurface</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Project Details
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all bg-white resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-accent hover:bg-accent-dark text-white py-4 rounded-lg font-semibold text-lg transition-all hover:shadow-lg hover:shadow-accent/25"
                >
                  Get Free Estimate
                </button>
                <p className="text-text-light text-xs text-center">
                  We typically respond within 24 hours.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-16 grid md:grid-cols-3 gap-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center font-black text-lg text-accent">
                  L
                </div>
                <div>
                  <span className="text-xl font-bold tracking-tight text-white">
                    Lion<span className="text-accent">MB</span>
                  </span>
                </div>
              </div>
              <p className="text-white/60 leading-relaxed">
                Premium concrete driveway installation services. Quality
                craftsmanship and stunning designs for your home.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-white/60 hover:text-accent transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold text-lg mb-4">Contact</h4>
              <ul className="space-y-3 text-white/60">
                <li>
                  <a href="tel:+15551234567" className="hover:text-accent transition-colors">
                    (555) 123-4567
                  </a>
                </li>
                <li>
                  <a href="mailto:info@lionmb.com" className="hover:text-accent transition-colors">
                    info@lionmb.com
                  </a>
                </li>
                <li>Serving the Greater Texas Area</li>
                <li>Mon - Sat: 7:00 AM - 6:00 PM</li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">
              &copy; {new Date().getFullYear()} LionMB. All rights reserved.
            </p>
            <a
              href="https://www.nexusglobalsuministros.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-accent text-sm transition-colors"
            >
              Powered by <span className="font-semibold">Nexus Global</span>
            </a>
          </div>
        </div>
      </footer>

      {/* ─── Scroll to Top ─── */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-accent hover:bg-accent-dark text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-all hover:shadow-xl z-50 animate-scale-in"
        >
          <ChevronUpIcon />
        </button>
      )}
    </main>
  );
}
