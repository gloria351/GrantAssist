import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Target,
  Clock,
  BarChart3,
  Menu,
  X,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

// ── Navigation ────────────────────────────────────────────────────────────────
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-100 shadow-sm">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1B3D6E] text-white font-bold text-sm select-none">
            GA
          </div>
          <span className="font-serif font-bold text-xl text-[#1B3D6E] tracking-tight">
            Grant<span className="text-[#1A7F5A]">Assist</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#home"
            className="text-sm font-medium text-slate-600 hover:text-[#1B3D6E] transition-colors"
          >
            Home
          </a>
          <a
            href="#about"
            className="text-sm font-medium text-slate-600 hover:text-[#1B3D6E] transition-colors"
          >
            About
          </a>
          <Button variant="default" size="sm" asChild>
            <a href="/login">Log In</a>
          </Button>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-md text-slate-600 hover:text-[#1B3D6E]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-6 py-4 flex flex-col gap-4">
          <a
            href="#home"
            className="text-sm font-medium text-slate-700 hover:text-[#1B3D6E]"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </a>
          <a
            href="#about"
            className="text-sm font-medium text-slate-700 hover:text-[#1B3D6E]"
            onClick={() => setMenuOpen(false)}
          >
            About
          </a>
          <Button variant="default" size="sm" asChild>
            <a href="/login" onClick={() => setMenuOpen(false)}>
              Log In
            </a>
          </Button>
        </div>
      )}
    </header>
  );
}

// ── Hero ──────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="home"
      className="relative pt-16 overflow-hidden bg-[#1B3D6E]"
    >
      {/* Decorative circles */}
      <div className="absolute -top-32 -right-32 h-[520px] w-[520px] rounded-full bg-[#1A7F5A]/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 h-[380px] w-[380px] rounded-full bg-white/5 blur-2xl pointer-events-none" />

      <div className="container relative z-10 py-24 md:py-32 text-center">
        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 mb-6">
          <CheckCircle2 size={14} className="text-[#4dd9a0]" />
          <span className="text-xs font-semibold uppercase tracking-widest text-white/80">
            Find your best-fit grants in 30 minutes
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-serif font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1] tracking-tight mb-6 max-w-4xl mx-auto">
          Stop Searching.{" "}
          <span className="text-[#4dd9a0]">Start Winning</span>{" "}
          Grants.
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-white/75 leading-relaxed max-w-2xl mx-auto mb-10">
          GrantAssist pulls live federal and private funding data, scores every
          opportunity against your mission, and hands you a ranked shortlist—so
          you spend time applying, not searching.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="accent" size="xl" asChild>
            <a href="/signup" className="flex items-center gap-2">
              Get My Grant Matches
              <ArrowRight size={18} />
            </a>
          </Button>
          <Button variant="white" size="xl" asChild>
            <a href="#about">See How It Works</a>
          </Button>
        </div>

        {/* Social proof strip */}
        <div className="mt-14 flex flex-wrap justify-center gap-x-10 gap-y-3">
          {[
            "Grants.gov live data",
            "Candid private awards",
            "State & local sources",
          ].map((item) => (
            <span
              key={item}
              className="flex items-center gap-2 text-sm text-white/60 font-medium"
            >
              <CheckCircle2 size={13} className="text-[#4dd9a0]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Wave divider */}
      <div className="relative -mb-px">
        <svg
          viewBox="0 0 1440 72"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,32 C360,72 1080,0 1440,40 L1440,72 L0,72 Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}

// ── Benefit cards ─────────────────────────────────────────────────────────────
const benefits = [
  {
    icon: Target,
    iconBg: "bg-[#1B3D6E]/10",
    iconColor: "text-[#1B3D6E]",
    title: "Pinpoint Eligibility—Instantly",
    description:
      "Our plain-language rules engine cross-references your sector, location, legal structure, and mission against every opportunity, so only the grants you actually qualify for make the list.",
    bullets: [
      "No more reading 30-page RFPs to find the disqualifier",
      "Ranked by best fit, deadline, and award size",
      "Refreshed nightly from federal and private databases",
    ],
  },
  {
    icon: Clock,
    iconBg: "bg-[#1A7F5A]/10",
    iconColor: "text-[#1A7F5A]",
    title: "From Scattered to Shortlist in 30 Minutes",
    description:
      "Answer a quick onboarding quiz once. GrantAssist does the heavy lifting—delivering your top 20 matches before your next coffee break.",
    bullets: [
      "5-minute onboarding quiz captures your profile",
      "Deadline tracker keeps you on schedule",
      "Built-in 'Apply' checklist for each opportunity",
    ],
  },
  {
    icon: BarChart3,
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-600",
    title: "Know Your Odds Before You Apply",
    description:
      "Win-rate benchmarks show how peers in your sector and region have performed with each funder, so you prioritize applications with the highest chance of success.",
    bullets: [
      "Peer win-rate data by sector and geography",
      "Award history and typical funding ranges",
      "Export to Excel grant tracker with one click",
    ],
  },
];

function BenefitCards() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="container">
        {/* Section header */}
        <div className="text-center mb-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#1A7F5A] mb-3">
            Why GrantAssist
          </p>
          <h2 className="font-serif font-black text-3xl md:text-4xl lg:text-5xl text-[#1B3D6E] leading-tight max-w-2xl mx-auto">
            Everything a first-time grant seeker needs
          </h2>
          <p className="mt-4 text-slate-500 text-lg max-w-xl mx-auto">
            No dedicated grant team? No problem. GrantAssist is built for
            founders and executive directors who wear every hat.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <Card
                key={benefit.title}
                className="group border border-slate-100 hover:border-[#1B3D6E]/20 hover:shadow-xl transition-all duration-300 rounded-2xl overflow-hidden"
              >
                <CardHeader className="pb-4">
                  {/* Icon badge */}
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${benefit.iconBg} mb-4`}
                  >
                    <Icon size={24} className={benefit.iconColor} />
                  </div>
                  <CardTitle className="text-[#1B3D6E] text-xl leading-snug">
                    {benefit.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                  <ul className="space-y-2">
                    {benefit.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-sm text-slate-600"
                      >
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-[#1A7F5A]"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── Bottom CTA banner ─────────────────────────────────────────────────────────
function CtaBanner() {
  return (
    <section className="bg-[#1A7F5A] py-16">
      <div className="container text-center">
        <h2 className="font-serif font-black text-3xl md:text-4xl text-white mb-4">
          Ready to find your next grant?
        </h2>
        <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
          Join nonprofit founders and small-business owners who use GrantAssist
          to turn grant searching into grant winning.
        </p>
        <Button variant="white" size="xl" asChild>
          <a href="/signup" className="flex items-center gap-2 mx-auto w-fit">
            Get Started Free
            <ArrowRight size={18} />
          </a>
        </Button>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-[#0b1a3d] text-white/50 py-10">
      <div className="container flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded bg-[#1B3D6E] text-white font-bold text-xs">
            GA
          </div>
          <span className="font-semibold text-white/70">GrantAssist</span>
        </div>
        <p>© {new Date().getFullYear()} GrantAssist. All rights reserved.</p>
        <div className="flex gap-5">
          <a href="/privacy" className="hover:text-white transition-colors">
            Privacy
          </a>
          <a href="/terms" className="hover:text-white transition-colors">
            Terms
          </a>
          <a href="/contact" className="hover:text-white transition-colors">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}

// ── Page assembly ─────────────────────────────────────────────────────────────
export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <BenefitCards />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
