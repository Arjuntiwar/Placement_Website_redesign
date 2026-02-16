"use client";

import React from "react"

import { useState } from "react";

// ============================================
// STYLES - Color System
// ============================================
const colors = {
  background: "hsl(30, 20%, 96%)",
  foreground: "hsl(150, 30%, 15%)",
  card: "hsl(0, 0%, 100%)",
  cardForeground: "hsl(150, 30%, 15%)",
  primary: "hsl(150, 35%, 28%)",
  primaryForeground: "hsl(0, 0%, 100%)",
  muted: "hsl(30, 10%, 92%)",
  mutedForeground: "hsl(150, 10%, 40%)",
  accent: "hsl(45, 80%, 55%)",
  accentForeground: "hsl(150, 30%, 15%)",
  border: "hsl(30, 15%, 85%)",
};

// ============================================
// ICONS - SVG Components
// ============================================
const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const XIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const ArrowRightIcon = ({ style }: { style?: React.CSSProperties }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const PlayIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);

const UsersIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const GlobeIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const LightbulbIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 18h6" />
    <path d="M10 22h4" />
    <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
  </svg>
);

const Building2Icon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
    <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
    <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
    <path d="M10 6h4" />
    <path d="M10 10h4" />
    <path d="M10 14h4" />
    <path d="M10 18h4" />
  </svg>
);

const HandshakeIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m11 17 2 2a1 1 0 1 0 3-3" />
    <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
    <path d="m21 3 1 11h-2" />
    <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
    <path d="M3 4h8" />
  </svg>
);

const SproutIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 20h10" />
    <path d="M10 20c5.5-2.5.8-6.4 3-10" />
    <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
    <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
  </svg>
);

const MapPinIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const BookOpenIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
);

const MailIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

// ============================================
// BUTTON COMPONENT
// ============================================
interface ButtonProps {
  children: React.ReactNode;
  variant?: "default" | "outline";
  size?: "sm" | "lg" | "default";
  onClick?: () => void;
  type?: "button" | "submit";
  style?: React.CSSProperties;
}

function Button({ children, variant = "default", size = "default", onClick, type = "button", style }: ButtonProps) {
  const baseStyle: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "8px",
    fontWeight: 500,
    cursor: "pointer",
    transition: "all 0.2s ease",
    border: "none",
    fontFamily: "inherit",
  };

  const sizeStyles: Record<string, React.CSSProperties> = {
    sm: { padding: "8px 16px", fontSize: "14px" },
    default: { padding: "10px 20px", fontSize: "14px" },
    lg: { padding: "14px 28px", fontSize: "16px" },
  };

  const variantStyles: Record<string, React.CSSProperties> = {
    default: { backgroundColor: colors.primary, color: colors.primaryForeground },
    outline: { backgroundColor: "transparent", color: colors.foreground, border: `1px solid ${colors.border}` },
  };

  return (
    <button type={type} onClick={onClick} style={{ ...baseStyle, ...sizeStyles[size], ...variantStyles[variant], ...style }}>
      {children}
    </button>
  );
}

// ============================================
// INPUT COMPONENT
// ============================================
function Input({ id, type = "text", placeholder, value, onChange, required }: {
  id?: string; type?: string; placeholder?: string; value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; required?: boolean;
}) {
  return (
    <input id={id} type={type} placeholder={placeholder} value={value} onChange={onChange} required={required}
      style={{ width: "100%", padding: "12px 16px", borderRadius: "8px", border: `1px solid ${colors.border}`,
        backgroundColor: colors.card, color: colors.foreground, fontSize: "14px", outline: "none", fontFamily: "inherit" }} />
  );
}

// ============================================
// TEXTAREA COMPONENT
// ============================================
function Textarea({ id, placeholder, rows = 4, value, onChange, required }: {
  id?: string; placeholder?: string; rows?: number; value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; required?: boolean;
}) {
  return (
    <textarea id={id} placeholder={placeholder} rows={rows} value={value} onChange={onChange} required={required}
      style={{ width: "100%", padding: "12px 16px", borderRadius: "8px", border: `1px solid ${colors.border}`,
        backgroundColor: colors.card, color: colors.foreground, fontSize: "14px", outline: "none", resize: "vertical", fontFamily: "inherit" }} />
  );
}

// ============================================
// HEADER COMPONENT
// ============================================
const navLinks = [
  { href: "#about", label: "About" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#network", label: "Our Network" },
  { href: "#get-involved", label: "Get Involved" },
];

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, backgroundColor: "rgba(255, 255, 255, 0.8)",
      backdropFilter: "blur(12px)", borderBottom: `1px solid ${colors.border}` }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "72px" }}>
          <a href="/" style={{ display: "flex", alignItems: "center", gap: "8px", textDecoration: "none" }}>
            <div style={{ width: "40px", height: "40px", backgroundColor: colors.primary, borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: colors.primaryForeground, fontWeight: "bold", fontSize: "18px" }}>C</span>
            </div>
            <span style={{ fontFamily: "Georgia, serif", fontSize: "24px", color: colors.foreground }}>CEC</span>
          </a>

          <nav style={{ display: "flex", alignItems: "center", gap: "32px" }} className="desktop-nav">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} style={{ fontSize: "14px", fontWeight: 500, color: colors.mutedForeground, textDecoration: "none" }}>
                {link.label}
              </a>
            ))}
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: "16px" }} className="desktop-nav">
            <Button variant="outline" size="sm">Contact</Button>
            <Button size="sm">Take Action</Button>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="mobile-menu-btn" aria-label="Toggle menu"
            style={{ padding: "8px", color: colors.foreground, background: "none", border: "none", cursor: "pointer" }}>
            {isMenuOpen ? <XIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div style={{ backgroundColor: colors.card, borderBottom: `1px solid ${colors.border}`, padding: "16px 24px" }} className="mobile-menu">
          <nav style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)}
                style={{ fontSize: "14px", fontWeight: 500, color: colors.mutedForeground, textDecoration: "none", padding: "8px 0" }}>
                {link.label}
              </a>
            ))}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", paddingTop: "16px", borderTop: `1px solid ${colors.border}`, marginTop: "8px" }}>
              <Button variant="outline" size="sm" style={{ width: "100%" }}>Contact</Button>
              <Button size="sm" style={{ width: "100%" }}>Take Action</Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

// ============================================
// HERO SECTION
// ============================================
function HeroSection() {
  return (
    <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      paddingTop: "72px", overflow: "hidden", backgroundColor: colors.background }}>
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to bottom, ${colors.background}80, ${colors.background})` }} />

      <div style={{ position: "relative", zIndex: 10, maxWidth: "1280px", margin: "0 auto", padding: "80px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "48px", alignItems: "center" }} className="hero-grid">
          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "8px 16px",
              backgroundColor: `${colors.primary}15`, borderRadius: "9999px", width: "fit-content" }}>
              <span style={{ width: "8px", height: "8px", backgroundColor: colors.accent, borderRadius: "50%", animation: "pulse 2s infinite" }} />
              <span style={{ fontSize: "14px", fontWeight: 500, color: colors.primary }}>300+ UK Councils have declared climate emergency</span>
            </div>

            <h1 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(36px, 6vw, 72px)", color: colors.foreground, lineHeight: 1.1 }}>
              Community Hubs for <span style={{ color: colors.primary }}>Climate Action</span>
            </h1>

            <p style={{ fontSize: "18px", color: colors.mutedForeground, lineHeight: 1.7, maxWidth: "560px" }}>
              Transforming vacant properties into inspirational centres where communities connect, share resources, and build resilience for a sustainable future.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
              <Button size="lg">Get Involved <ArrowRightIcon style={{ marginLeft: "8px" }} /></Button>
              <Button size="lg" variant="outline"><PlayIcon size={16} /><span style={{ marginLeft: "8px" }}>Watch Our Story</span></Button>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "32px", paddingTop: "16px", flexWrap: "wrap" }}>
              <div>
                <p style={{ fontSize: "30px", fontWeight: "bold", color: colors.foreground }}>30+</p>
                <p style={{ fontSize: "14px", color: colors.mutedForeground }}>Years Experience</p>
              </div>
              <div style={{ width: "1px", height: "48px", backgroundColor: colors.border }} className="stat-divider" />
              <div>
                <p style={{ fontSize: "30px", fontWeight: "bold", color: colors.foreground }}>UK-Wide</p>
                <p style={{ fontSize: "14px", color: colors.mutedForeground }}>Network</p>
              </div>
              <div style={{ width: "1px", height: "48px", backgroundColor: colors.border }} className="stat-divider" />
              <div>
                <p style={{ fontSize: "30px", fontWeight: "bold", color: colors.foreground }}>100%</p>
                <p style={{ fontSize: "14px", color: colors.mutedForeground }}>Self-Funded</p>
              </div>
            </div>
          </div>

          <div style={{ position: "relative" }} className="hero-visual">
            <div style={{ position: "relative", aspectRatio: "4/3", borderRadius: "16px", overflow: "hidden", backgroundColor: colors.muted }}>
              <div style={{ position: "absolute", inset: 0, backgroundColor: `${colors.primary}20`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ textAlign: "center", padding: "32px" }}>
                  <div style={{ width: "80px", height: "80px", backgroundColor: colors.card, borderRadius: "50%", display: "flex",
                    alignItems: "center", justifyContent: "center", margin: "0 auto 16px", boxShadow: "0 10px 40px rgba(0,0,0,0.1)" }}>
                    <PlayIcon size={32} />
                  </div>
                  <p style={{ color: colors.foreground, fontWeight: 500 }}>Watch the CEC Introduction</p>
                </div>
              </div>
            </div>
            <div style={{ position: "absolute", bottom: "-24px", left: "-24px", backgroundColor: colors.card, padding: "24px",
              borderRadius: "12px", boxShadow: "0 10px 40px rgba(0,0,0,0.1)", border: `1px solid ${colors.border}`, maxWidth: "280px" }} className="hero-quote">
              <p style={{ fontSize: "14px", fontStyle: "italic", color: colors.mutedForeground }}>
                "The establishment of vacant properties as inspirational community hubs for the benefit of people and planet."
              </p>
              <p style={{ fontSize: "12px", color: colors.primary, fontWeight: 500, marginTop: "8px" }}>Our Mission</p>
            </div>
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", bottom: "32px", left: "50%", transform: "translateX(-50%)", animation: "bounce 2s infinite" }}>
        <div style={{ width: "24px", height: "40px", border: `2px solid ${colors.mutedForeground}`, borderRadius: "9999px",
          display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "4px" }}>
          <div style={{ width: "6px", height: "12px", backgroundColor: colors.mutedForeground, borderRadius: "9999px" }} />
        </div>
      </div>
    </section>
  );
}

// ============================================
// ABOUT SECTION
// ============================================
const principles = [
  { icon: LightbulbIcon, number: "01", title: "Solutions Focus", description: "Centered on practical solutions for people and planet, addressing both social and environmental challenges." },
  { icon: UsersIcon, number: "02", title: "Local & Inclusive", description: "Focused on meeting community needs with accessible spaces that welcome everyone." },
  { icon: GlobeIcon, number: "03", title: "Network Connected", description: "Part of a wider network for mutual aid, cooperation, and shared learning across the UK." },
];

function AboutSection() {
  return (
    <section id="about" style={{ padding: "96px 0", backgroundColor: colors.card }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "64px", alignItems: "center" }} className="about-grid">
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <p style={{ fontSize: "14px", fontWeight: 500, color: colors.primary, textTransform: "uppercase", letterSpacing: "0.1em" }}>About Us</p>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(28px, 4vw, 48px)", color: colors.foreground, lineHeight: 1.2 }}>
              Building Community Resilience Through Shared Spaces
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", color: colors.mutedForeground, lineHeight: 1.7 }}>
              <p>The Climate Emergency Centres (CECs) project enables the development of self-funding Eco Centres that bring together diverse alliances of groups and individuals in local communities to build solutions, relationships and resilience in the face of the Climate Emergency.</p>
              <p>Each centre is autonomous but interconnected with a broader network of Centres across the UK that support each other, sharing skills, resources and knowledge. Growing out of 30 years of grassroots environmental community centre projects since the Rio Earth Summit.</p>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {principles.map((principle, index) => (
              <div key={index} style={{ display: "flex", gap: "24px", padding: "24px", backgroundColor: colors.background,
                borderRadius: "12px", border: `1px solid ${colors.border}` }}>
                <div style={{ flexShrink: 0 }}>
                  <div style={{ width: "56px", height: "56px", backgroundColor: `${colors.primary}15`, borderRadius: "12px",
                    display: "flex", alignItems: "center", justifyContent: "center", color: colors.primary }}>
                    <principle.icon size={24} />
                  </div>
                </div>
                <div>
                  <p style={{ fontSize: "12px", fontWeight: 500, color: colors.primary, marginBottom: "4px" }}>{principle.number}</p>
                  <h3 style={{ fontSize: "18px", fontWeight: 600, color: colors.foreground, marginBottom: "8px" }}>{principle.title}</h3>
                  <p style={{ fontSize: "14px", color: colors.mutedForeground }}>{principle.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// HOW IT WORKS SECTION
// ============================================
const steps = [
  { icon: UsersIcon, title: "Form Your Team", description: "Local communities create a team of passionate individuals ready to drive positive change in their area." },
  { icon: Building2Icon, title: "Identify a Property", description: "Find a vacant building owned by the Council or private developer that can be transformed into a community hub." },
  { icon: HandshakeIcon, title: "Meanwhile Lease", description: "Property owners reduce Business Rates by up to 100% through leasing to your not-for-profit CEC." },
  { icon: SproutIcon, title: "Launch & Grow", description: "Open your centre, connect with the network, and start building community resilience through sustainable activities." },
];

function HowItWorksSection() {
  return (
    <section id="how-it-works" style={{ padding: "96px 0", backgroundColor: colors.background }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", maxWidth: "768px", margin: "0 auto 64px" }}>
          <p style={{ fontSize: "14px", fontWeight: 500, color: colors.primary, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "16px" }}>How It Works</p>
          <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(28px, 4vw, 48px)", color: colors.foreground, lineHeight: 1.2, marginBottom: "24px" }}>
            From Vacant Property to Thriving Community Hub
          </h2>
          <p style={{ fontSize: "18px", color: colors.mutedForeground }}>Our self-funding model transforms empty buildings into vibrant spaces for climate action and community connection.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "32px" }}>
          {steps.map((step, index) => (
            <div key={index} style={{ backgroundColor: colors.card, padding: "32px", borderRadius: "16px", border: `1px solid ${colors.border}`, height: "100%" }}>
              <div style={{ width: "48px", height: "48px", backgroundColor: `${colors.accent}30`, borderRadius: "12px",
                display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "24px", color: colors.accentForeground }}>
                <step.icon size={24} />
              </div>
              <div style={{ fontSize: "12px", fontWeight: "bold", color: colors.primary, marginBottom: "8px" }}>Step {index + 1}</div>
              <h3 style={{ fontSize: "20px", fontWeight: 600, color: colors.foreground, marginBottom: "12px" }}>{step.title}</h3>
              <p style={{ color: colors.mutedForeground, fontSize: "14px", lineHeight: 1.7 }}>{step.description}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: "64px", backgroundColor: `${colors.primary}08`, borderRadius: "16px", padding: "32px" }} className="self-funding-box">
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "32px", alignItems: "center" }} className="self-funding-grid">
            <div>
              <h3 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(20px, 3vw, 30px)", color: colors.foreground, marginBottom: "16px" }}>The Self-Funding Model</h3>
              <p style={{ color: colors.mutedForeground, lineHeight: 1.7 }}>Property owners can reduce their Business Rates payments by up to 100% through meanwhile leasing to a not-for-profit CEC. This enables the project to acquire vacant properties and generate income through activities that meet local community needs in a sustainable way.</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div style={{ backgroundColor: colors.card, padding: "24px", borderRadius: "12px", textAlign: "center" }}>
                <p style={{ fontSize: "30px", fontWeight: "bold", color: colors.primary }}>100%</p>
                <p style={{ fontSize: "14px", color: colors.mutedForeground, marginTop: "4px" }}>Business Rates Reduction</p>
              </div>
              <div style={{ backgroundColor: colors.card, padding: "24px", borderRadius: "12px", textAlign: "center" }}>
                <p style={{ fontSize: "30px", fontWeight: "bold", color: colors.primary }}>Win-Win</p>
                <p style={{ fontSize: "14px", color: colors.mutedForeground, marginTop: "4px" }}>For Owners & Community</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// NETWORK SECTION
// ============================================
const stats = [
  { value: "300+", label: "Councils Declared Emergency" },
  { value: "30", label: "Years of Experience" },
  { value: "UK", label: "Wide Network" },
  { value: "1992", label: "Started After Rio Summit" },
];

function NetworkSection() {
  return (
    <section id="network" style={{ padding: "96px 0", backgroundColor: colors.primary, color: colors.primaryForeground }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "64px", alignItems: "center" }} className="network-grid">
          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            <p style={{ fontSize: "14px", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.1em", opacity: 0.8 }}>Our Network</p>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(28px, 4vw, 48px)", lineHeight: 1.2 }}>Connected Across the UK for Greater Impact</h2>
            <p style={{ fontSize: "18px", opacity: 0.8, lineHeight: 1.7 }}>Over 300 Councils in the UK have declared a climate emergency. Local communities can come together to set up self-funding Climate Emergency Centres that meet local needs in a sustainable way, supported by our nationwide network.</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
              {stats.map((stat, index) => (
                <div key={index} style={{ borderLeft: "2px solid rgba(255,255,255,0.3)", paddingLeft: "16px" }}>
                  <p style={{ fontSize: "30px", fontWeight: "bold" }}>{stat.value}</p>
                  <p style={{ fontSize: "14px", opacity: 0.7 }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ position: "relative" }}>
            <div style={{ aspectRatio: "1/1", backgroundColor: "rgba(255,255,255,0.1)", borderRadius: "16px", padding: "32px", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: 0.2 }}>
                <svg viewBox="0 0 400 400" style={{ width: "100%", height: "100%" }} fill="none" stroke="currentColor" strokeWidth="0.5">
                  <ellipse cx="200" cy="200" rx="180" ry="120" />
                  <ellipse cx="200" cy="200" rx="140" ry="90" />
                  <ellipse cx="200" cy="200" rx="100" ry="60" />
                  <line x1="20" y1="200" x2="380" y2="200" />
                  <line x1="200" y1="80" x2="200" y2="320" />
                </svg>
              </div>
              <div style={{ position: "relative", zIndex: 10, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
                <MapPinIcon size={64} />
                <h3 style={{ fontSize: "24px", fontWeight: 600, margin: "24px 0 8px" }}>UK Network Map</h3>
                <p style={{ opacity: 0.7, maxWidth: "280px" }}>Climate Emergency Centres are being established across the country, creating a connected network of community hubs.</p>
              </div>
              <div style={{ position: "absolute", top: "25%", left: "25%", width: "12px", height: "12px", backgroundColor: colors.accent, borderRadius: "50%", animation: "pulse 2s infinite" }} />
              <div style={{ position: "absolute", top: "33%", right: "33%", width: "12px", height: "12px", backgroundColor: colors.accent, borderRadius: "50%", animation: "pulse 2s infinite 0.3s" }} />
              <div style={{ position: "absolute", bottom: "33%", left: "50%", width: "12px", height: "12px", backgroundColor: colors.accent, borderRadius: "50%", animation: "pulse 2s infinite 0.5s" }} />
              <div style={{ position: "absolute", bottom: "25%", right: "25%", width: "12px", height: "12px", backgroundColor: colors.accent, borderRadius: "50%", animation: "pulse 2s infinite 0.7s" }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// CTA SECTION
// ============================================
const involvementOptions = [
  { icon: BookOpenIcon, title: "Download the Handbook", description: "Get our comprehensive guide: 'How to set up a Climate Emergency Centre in 10 steps'", cta: "Get the Guide" },
  { icon: MailIcon, title: "Volunteer With Us", description: "Join our network of dedicated volunteers making a difference in their communities.", cta: "Sign Up" },
  { icon: Building2Icon, title: "Property Connection", description: "Have a useful council or property connection? We'd love to hear from you.", cta: "Get in Touch" },
];

function CTASection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <section id="get-involved" style={{ padding: "96px 0", backgroundColor: colors.card }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", maxWidth: "768px", margin: "0 auto 64px" }}>
          <p style={{ fontSize: "14px", fontWeight: 500, color: colors.primary, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "16px" }}>Get Involved</p>
          <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(28px, 4vw, 48px)", color: colors.foreground, lineHeight: 1.2, marginBottom: "24px" }}>Join Us in Building a Sustainable Future</h2>
          <p style={{ fontSize: "18px", color: colors.mutedForeground }}>Whether you want to volunteer, start a centre in your area, or connect us with property opportunities, there are many ways to get involved.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px", marginBottom: "64px" }}>
          {involvementOptions.map((option, index) => (
            <div key={index} style={{ backgroundColor: colors.background, padding: "32px", borderRadius: "16px", border: `1px solid ${colors.border}` }}>
              <div style={{ width: "48px", height: "48px", backgroundColor: `${colors.primary}15`, borderRadius: "12px",
                display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "24px", color: colors.primary }}>
                <option.icon size={24} />
              </div>
              <h3 style={{ fontSize: "20px", fontWeight: 600, color: colors.foreground, marginBottom: "12px" }}>{option.title}</h3>
              <p style={{ color: colors.mutedForeground, fontSize: "14px", marginBottom: "24px", lineHeight: 1.7 }}>{option.description}</p>
              <Button variant="outline">{option.cta} <ArrowRightIcon style={{ marginLeft: "8px" }} /></Button>
            </div>
          ))}
        </div>

        <div style={{ backgroundColor: colors.background, borderRadius: "16px", border: `1px solid ${colors.border}`, overflow: "hidden" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr" }} className="contact-grid">
            <div style={{ padding: "32px", backgroundColor: colors.primary, color: colors.primaryForeground }} className="contact-info">
              <h3 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(20px, 3vw, 30px)", marginBottom: "16px" }}>Ready to Take Action?</h3>
              <p style={{ opacity: 0.8, marginBottom: "32px", lineHeight: 1.7 }}>Fill in the form and we will get back to you. Let us focus our energies on a sustainable future together.</p>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}><MailIcon size={20} /><span>climateec@gmail.com</span></div>
            </div>
            <div style={{ padding: "32px" }} className="contact-form">
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <div>
                  <label htmlFor="name" style={{ display: "block", fontSize: "14px", fontWeight: 500, color: colors.foreground, marginBottom: "8px" }}>Name</label>
                  <Input id="name" placeholder="Your name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                </div>
                <div>
                  <label htmlFor="email" style={{ display: "block", fontSize: "14px", fontWeight: 500, color: colors.foreground, marginBottom: "8px" }}>Email</label>
                  <Input id="email" type="email" placeholder="your@email.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                </div>
                <div>
                  <label htmlFor="message" style={{ display: "block", fontSize: "14px", fontWeight: 500, color: colors.foreground, marginBottom: "8px" }}>Message</label>
                  <Textarea id="message" placeholder="How would you like to get involved?" rows={4} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} required />
                </div>
                <Button type="submit" style={{ width: "100%" }}>Send Message <ArrowRightIcon style={{ marginLeft: "8px" }} /></Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// FOOTER COMPONENT
// ============================================
const footerLinks = {
  explore: [{ href: "#about", label: "About Us" }, { href: "#how-it-works", label: "How It Works" }, { href: "#network", label: "Our Network" }, { href: "#get-involved", label: "Get Involved" }],
  resources: [{ href: "#", label: "CEC Handbook" }, { href: "#", label: "Climate Emergency UK" }, { href: "#", label: "Space Generators" }, { href: "#", label: "News & Updates" }],
  connect: [{ href: "mailto:climateec@gmail.com", label: "Email Us" }, { href: "#", label: "Twitter" }, { href: "#", label: "Facebook" }, { href: "#", label: "Instagram" }],
};

function Footer() {
  return (
    <footer style={{ backgroundColor: colors.foreground, color: colors.background, padding: "64px 0" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "48px", marginBottom: "48px" }}>
          <div>
            <a href="/" style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "24px", textDecoration: "none", color: "inherit" }}>
              <div style={{ width: "40px", height: "40px", backgroundColor: colors.background, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: colors.foreground, fontWeight: "bold", fontSize: "18px" }}>C</span>
              </div>
              <span style={{ fontFamily: "Georgia, serif", fontSize: "24px" }}>CEC</span>
            </a>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", lineHeight: 1.7, maxWidth: "280px" }}>Transforming vacant properties into community hubs for climate action across the UK.</p>
          </div>
          <div>
            <h4 style={{ fontWeight: 600, marginBottom: "16px" }}>Explore</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
              {footerLinks.explore.map((link) => (<li key={link.href}><a href={link.href} style={{ fontSize: "14px", color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>{link.label}</a></li>))}
            </ul>
          </div>
          <div>
            <h4 style={{ fontWeight: 600, marginBottom: "16px" }}>Resources</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
              {footerLinks.resources.map((link) => (<li key={link.label}><a href={link.href} style={{ fontSize: "14px", color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>{link.label}</a></li>))}
            </ul>
          </div>
          <div>
            <h4 style={{ fontWeight: 600, marginBottom: "16px" }}>Connect</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
              {footerLinks.connect.map((link) => (<li key={link.label}><a href={link.href} style={{ fontSize: "14px", color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>{link.label}</a></li>))}
            </ul>
          </div>
        </div>
        <div style={{ paddingTop: "32px", borderTop: "1px solid rgba(255,255,255,0.2)" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px" }}>
            <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.6)" }}>Climate Emergency Centre - UK Registered Charity via Space Generators 1173314</p>
            <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.6)" }}>Est. 1992 | Growing from the Rio Earth Summit</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============================================
// GLOBAL STYLES
// ============================================
function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html { scroll-behavior: smooth; }
      body { background-color: ${colors.background}; color: ${colors.foreground}; }
      @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
      @keyframes bounce { 0%, 100% { transform: translateX(-50%) translateY(0); } 50% { transform: translateX(-50%) translateY(-10px); } }
      @media (max-width: 1024px) { .desktop-nav { display: none !important; } }
      @media (min-width: 1025px) { .mobile-menu-btn { display: none !important; } .mobile-menu { display: none !important; } }
      @media (min-width: 1024px) {
        .hero-grid { grid-template-columns: 1fr 1fr !important; gap: 80px !important; }
        .about-grid { grid-template-columns: 1fr 1fr !important; }
        .self-funding-box { padding: 48px !important; }
        .self-funding-grid { grid-template-columns: 1fr 1fr !important; }
        .network-grid { grid-template-columns: 1fr 1fr !important; }
        .contact-grid { grid-template-columns: 1fr 1fr !important; }
        .contact-info { padding: 48px !important; }
        .contact-form { padding: 48px !important; }
      }
      @media (max-width: 768px) { .stat-divider { display: none !important; } .hero-visual { display: none !important; } .hero-quote { display: none !important; } }
    `}</style>
  );
}

// ============================================
// MAIN PAGE COMPONENT
// ============================================
export default function ClimateEmergencyCentre() {
  return (
    <main style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <GlobalStyles />
      <Header />
      <HeroSection />
      <AboutSection />
      <HowItWorksSection />
      <NetworkSection />
      <CTASection />
      <Footer />
    </main>
  );
}
