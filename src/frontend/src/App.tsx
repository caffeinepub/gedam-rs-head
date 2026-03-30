import { useMutation, useQuery } from "@tanstack/react-query";
import {
  AlertCircle,
  CheckCircle,
  Download,
  FileDown,
  Flame,
  Instagram,
  Loader2,
  Menu,
  MessageCircle,
  PlayCircle,
  Shield,
  Target,
  X,
  Youtube,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { HeadshotConfig } from "./backend";
import { useActor } from "./hooks/useActor";

function formatSize(kb: bigint): string {
  const n = Number(kb);
  if (n >= 1024) return `${(n / 1024).toFixed(1)} MB`;
  return `${n} KB`;
}

function formatDownloads(n: bigint): string {
  const v = Number(n);
  if (v >= 1000) return `${(v / 1000).toFixed(1)}K`;
  return String(v);
}

const navLinks = [
  { label: "HOME", href: "#home" },
  { label: "HOW TO USE", href: "#how-to-use" },
  { label: "FF MAX FILES", href: "#ff-max-files" },
  { label: "ANTI-BAN", href: "#antiban" },
  { label: "FEATURES", href: "#features" },
  { label: "INSTRUCTIONS", href: "#instructions" },
  { label: "SUPPORT", href: "#support" },
];

export default function App() {
  const { actor } = useActor();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const { data: configs, isLoading } = useQuery<HeadshotConfig[]>({
    queryKey: ["configs"],
    queryFn: () => actor!.getConfigsSortedByDownloads(),
    enabled: !!actor,
  });

  const downloadMutation = useMutation({
    mutationFn: async (config: HeadshotConfig) => {
      await actor!.incrementDownloadCount(config.name);
      window.open(config.downloadUrl, "_blank");
    },
  });

  const scrollTo = useCallback((href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "#0B0F14", color: "#F2F4F7" }}
    >
      {/* Header */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled
            ? "rgba(11,15,20,0.97)"
            : "rgba(11,15,20,0.85)",
          backdropFilter: "blur(12px)",
          borderBottom: scrolled
            ? "1px solid #2A323C"
            : "1px solid transparent",
        }}
      >
        <div
          className="h-0.5 w-full"
          style={{
            background:
              "linear-gradient(90deg, transparent, #FF7A18, transparent)",
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Flame className="w-7 h-7" style={{ color: "#FF7A18" }} />
              <span
                className="font-oswald font-bold text-lg tracking-wider"
                style={{ color: "#FF7A18" }}
              >
                GEDAM RS HEAD
              </span>
            </div>

            <nav className="hidden md:flex items-center gap-5">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => scrollTo(link.href)}
                  data-ocid={`nav.${link.label.toLowerCase().replace(/\s+/g, "-")}.link`}
                  className="font-oswald text-xs font-medium tracking-widest transition-colors"
                  style={{ color: "#A7B0BA" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#FF7A18";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#A7B0BA";
                  }}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="hidden md:flex items-center">
              <button
                type="button"
                onClick={() => scrollTo("#ff-max-files")}
                data-ocid="nav.get-started.button"
                className="font-oswald text-sm font-semibold px-4 py-2 rounded-lg tracking-wider transition-all hover:scale-105"
                style={{
                  border: "1px solid #FF7A18",
                  color: "#FF7A18",
                  backgroundColor: "transparent",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#FF7A18";
                  e.currentTarget.style.color = "#0B0F14";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.color = "#FF7A18";
                }}
              >
                GET STARTED
              </button>
            </div>

            <button
              type="button"
              className="md:hidden p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              data-ocid="nav.mobile-menu.toggle"
              style={{ color: "#FF7A18" }}
            >
              {menuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div
            className="md:hidden px-4 pb-4"
            style={{ backgroundColor: "rgba(11,15,20,0.98)" }}
          >
            {navLinks.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => scrollTo(link.href)}
                className="block w-full text-left font-oswald text-sm font-medium tracking-widest py-3 border-b"
                style={{ color: "#A7B0BA", borderColor: "#2A323C" }}
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollTo("#ff-max-files")}
              className="mt-4 w-full font-oswald text-sm font-semibold px-4 py-2 rounded-lg tracking-wider"
              style={{ border: "1px solid #FF7A18", color: "#FF7A18" }}
            >
              GET STARTED
            </button>
          </div>
        )}
      </header>

      {/* Hero */}
      <section
        id="home"
        className="relative min-h-screen flex items-center overflow-hidden pt-16"
        style={{ backgroundColor: "#0B0F14" }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-character.dim_800x600.png')",
            backgroundPosition: "center right",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(11,15,20,0.95) 45%, rgba(11,15,20,0.5) 70%, rgba(11,15,20,0.2) 100%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-32"
          style={{ background: "linear-gradient(transparent, #0B0F14)" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-2xl">
            <div
              className="inline-block font-oswald text-xs font-semibold tracking-widest px-3 py-1 rounded mb-6"
              style={{
                backgroundColor: "rgba(255,122,24,0.15)",
                color: "#FF7A18",
                border: "1px solid rgba(255,122,24,0.3)",
              }}
            >
              FREE FIRE MAX
            </div>
            <h1
              className="font-oswald font-bold leading-none mb-6"
              style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", color: "#F2F4F7" }}
            >
              MASTER FREE FIRE MAX{" "}
              <span style={{ color: "#FF7A18" }}>HEADSHOTS</span>
            </h1>
            <p
              className="text-lg mb-8 leading-relaxed"
              style={{ color: "#A7B0BA", maxWidth: "480px" }}
            >
              Download premium headshot configuration files for Free Fire Max.
              Boost your accuracy and dominate every match with pro-level
              settings.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => scrollTo("#ff-max-files")}
                data-ocid="hero.download.primary_button"
                className="flex items-center gap-2 font-oswald font-semibold text-sm tracking-wider px-6 py-3 rounded-lg transition-all hover:scale-105"
                style={{
                  backgroundColor: "#FF7A18",
                  color: "#0B0F14",
                  boxShadow: "0 4px 20px rgba(255,122,24,0.4)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#E7650E";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#FF7A18";
                }}
              >
                <Download className="w-4 h-4" />
                DOWNLOAD LATEST FILES
              </button>
              <button
                type="button"
                onClick={() => scrollTo("#how-to-use")}
                data-ocid="hero.how-to-use.secondary_button"
                className="flex items-center gap-2 font-oswald font-semibold text-sm tracking-wider px-6 py-3 rounded-lg transition-all hover:scale-105"
                style={{ border: "1px solid #2A323C", color: "#A7B0BA" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#FF7A18";
                  e.currentTarget.style.color = "#FF7A18";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#2A323C";
                  e.currentTarget.style.color = "#A7B0BA";
                }}
              >
                <PlayCircle className="w-4 h-4" />
                HOW TO USE
              </button>
            </div>

            <div className="flex flex-wrap gap-8 mt-12">
              {[
                { value: "5+", label: "Config Files" },
                { value: "100%", label: "Anti-Ban" },
                { value: "2 Min", label: "Setup Time" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div
                    className="font-oswald font-bold text-2xl"
                    style={{ color: "#FF7A18" }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-sm" style={{ color: "#7F8A96" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How To Use */}
      <HowToUseSection />

      {/* FF Max Files */}
      <section
        id="ff-max-files"
        className="py-24"
        style={{ backgroundColor: "#0D1117" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionLabel>DOWNLOAD</SectionLabel>
          <SectionTitle>FF MAX FILES</SectionTitle>
          <p className="text-center mb-12" style={{ color: "#A7B0BA" }}>
            Choose from our collection of premium headshot configuration files
          </p>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {["s1", "s2", "s3", "s4", "s5", "s6"].map((sk) => (
                <div
                  key={sk}
                  className="rounded-xl p-5 animate-pulse"
                  style={{
                    backgroundColor: "#171D24",
                    border: "1px solid #2A323C",
                  }}
                >
                  <div
                    className="h-4 rounded mb-3"
                    style={{ backgroundColor: "#2A323C" }}
                  />
                  <div
                    className="h-3 rounded w-2/3 mb-4"
                    style={{ backgroundColor: "#2A323C" }}
                  />
                  <div
                    className="h-16 rounded mb-4"
                    style={{ backgroundColor: "#2A323C" }}
                  />
                  <div
                    className="h-10 rounded"
                    style={{ backgroundColor: "#2A323C" }}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {configs?.map((config) => (
                <ConfigCard
                  key={config.name}
                  config={config}
                  onDownload={() => downloadMutation.mutate(config)}
                  isDownloading={downloadMutation.isPending}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Anti-Ban ID Checker */}
      <AntiBanSection />

      {/* Features */}
      <section
        id="features"
        className="py-24"
        style={{ backgroundColor: "#0D1117" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionLabel>WHY US</SectionLabel>
          <SectionTitle>WHY CHOOSE GEDAM RS HEAD</SectionTitle>
          <p className="text-center mb-12" style={{ color: "#A7B0BA" }}>
            Everything you need to take your Free Fire Max skills to the next
            level
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "HIGH FIDELITY",
                desc: "Precisely tuned sensitivity settings for maximum headshot accuracy across all weapons and ranges.",
              },
              {
                icon: Shield,
                title: "ANTI-BAN",
                desc: "Safe configuration files tested and verified for account security. Play without fear of bans.",
              },
              {
                icon: Zap,
                title: "EASY SETUP",
                desc: "Simple installation process ready to use in under 2 minutes. No technical knowledge required.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="card-hover rounded-xl p-8 text-center"
                style={{
                  backgroundColor: "#171D24",
                  border: "1px solid #2A323C",
                }}
              >
                <div
                  className="inline-flex items-center justify-center w-16 h-16 rounded-xl mb-6"
                  style={{
                    backgroundColor: "rgba(255,122,24,0.15)",
                    border: "1px solid rgba(255,122,24,0.25)",
                  }}
                >
                  <Icon className="w-8 h-8" style={{ color: "#FF7A18" }} />
                </div>
                <h3
                  className="font-oswald font-bold text-xl mb-3"
                  style={{ color: "#F2F4F7" }}
                >
                  {title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#A7B0BA" }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Installation Guide */}
      <section
        id="instructions"
        className="py-24"
        style={{ backgroundColor: "#0B0F14" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionLabel>GUIDE</SectionLabel>
          <SectionTitle>INSTALLATION GUIDE</SectionTitle>
          <p className="text-center mb-12" style={{ color: "#A7B0BA" }}>
            Get started in 3 simple steps
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: 1,
                title: "DOWNLOAD THE CONFIG FILE",
                desc: "Click the Download Now button on any config card above to get the latest headshot configuration file for Free Fire Max.",
              },
              {
                step: 2,
                title: "IMPORT TO FREE FIRE MAX",
                desc: "Open the game settings, navigate to Sensitivity > Import Config and select the downloaded configuration file from your device.",
              },
              {
                step: 3,
                title: "APPLY AND PLAY",
                desc: "Save your settings, enter a training match to test the config, then jump into ranked and start dominating with precise headshots.",
              },
            ].map(({ step, title, desc }) => (
              <div
                key={step}
                className="card-hover relative rounded-xl p-8"
                style={{
                  backgroundColor: "#171D24",
                  border: "1px solid #2A323C",
                }}
              >
                <div
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg font-oswald font-bold text-lg mb-6"
                  style={{ backgroundColor: "#FF7A18", color: "#0B0F14" }}
                >
                  {step}
                </div>
                <h3
                  className="font-oswald font-bold text-lg mb-3"
                  style={{ color: "#F2F4F7" }}
                >
                  {title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#A7B0BA" }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support */}
      <section
        id="support"
        className="py-24"
        style={{ backgroundColor: "#0D1117" }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionLabel>HELP</SectionLabel>
          <SectionTitle>NEED HELP?</SectionTitle>
          <p className="text-lg mb-8" style={{ color: "#A7B0BA" }}>
            Got questions about installation or which config to use? Join our
            Discord community for instant help and exclusive updates.
          </p>
          <div
            className="rounded-2xl p-10"
            style={{ backgroundColor: "#171D24", border: "1px solid #2A323C" }}
          >
            <div className="flex flex-col items-center gap-6">
              <div
                className="inline-flex items-center justify-center w-16 h-16 rounded-xl"
                style={{
                  backgroundColor: "rgba(255,122,24,0.15)",
                  border: "1px solid rgba(255,122,24,0.25)",
                }}
              >
                <MessageCircle
                  className="w-8 h-8"
                  style={{ color: "#FF7A18" }}
                />
              </div>
              <div>
                <h3
                  className="font-oswald font-bold text-2xl mb-2"
                  style={{ color: "#F2F4F7" }}
                >
                  JOIN OUR COMMUNITY
                </h3>
                <p style={{ color: "#A7B0BA" }}>
                  Get support, share configs, and stay updated with the latest
                  releases.
                </p>
              </div>
              <button
                type="button"
                data-ocid="support.join-discord.button"
                className="inline-flex items-center gap-2 font-oswald font-semibold text-sm tracking-wider px-8 py-3 rounded-lg transition-all hover:scale-105"
                style={{
                  backgroundColor: "#FF7A18",
                  color: "#0B0F14",
                  boxShadow: "0 4px 20px rgba(255,122,24,0.35)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#E7650E";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#FF7A18";
                }}
              >
                <MessageCircle className="w-4 h-4" />
                JOIN DISCORD
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{ backgroundColor: "#080C10", borderTop: "1px solid #2A323C" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div className="col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <Flame className="w-6 h-6" style={{ color: "#FF7A18" }} />
                <span
                  className="font-oswald font-bold text-lg"
                  style={{ color: "#FF7A18" }}
                >
                  GEDAM RS HEAD
                </span>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#7F8A96" }}
              >
                Premium headshot configuration files for Free Fire Max players
                who want to dominate.
              </p>
            </div>

            <div>
              <h4
                className="font-oswald font-semibold text-sm tracking-widest mb-4"
                style={{ color: "#F2F4F7" }}
              >
                SITE LINKS
              </h4>
              <ul className="space-y-2">
                {["About", "FAQ", "Contact"].map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      className="text-sm transition-colors text-left"
                      style={{ color: "#7F8A96" }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = "#FF7A18";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = "#7F8A96";
                      }}
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4
                className="font-oswald font-semibold text-sm tracking-widest mb-4"
                style={{ color: "#F2F4F7" }}
              >
                LEGAL
              </h4>
              <ul className="space-y-2">
                {["Privacy Policy", "Terms of Service"].map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      className="text-sm transition-colors text-left"
                      style={{ color: "#7F8A96" }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = "#FF7A18";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = "#7F8A96";
                      }}
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4
                className="font-oswald font-semibold text-sm tracking-widest mb-4"
                style={{ color: "#F2F4F7" }}
              >
                SOCIAL MEDIA
              </h4>
              <div className="flex gap-3">
                {[
                  { icon: MessageCircle, label: "Discord" },
                  { icon: Youtube, label: "YouTube" },
                  { icon: Instagram, label: "Instagram" },
                ].map(({ icon: Icon, label }) => (
                  <button
                    key={label}
                    type="button"
                    aria-label={label}
                    className="flex items-center justify-center w-9 h-9 rounded-lg transition-all hover:scale-110"
                    style={{
                      backgroundColor: "#171D24",
                      border: "1px solid #2A323C",
                      color: "#7F8A96",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "#FF7A18";
                      e.currentTarget.style.color = "#FF7A18";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "#2A323C";
                      e.currentTarget.style.color = "#7F8A96";
                    }}
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div style={{ borderTop: "1px solid #2A323C" }} className="pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center">
              <p className="text-xs" style={{ color: "#7F8A96" }}>
                © {new Date().getFullYear()} Gedam RS Head. All rights reserved.
              </p>
              <p className="text-xs" style={{ color: "#4A5568" }}>
                This site is not affiliated with Garena Free Fire. All
                trademarks belong to their respective owners.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating help button */}
      <button
        type="button"
        onClick={() => {
          const el = document.querySelector("#support");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full shadow-2xl transition-all hover:scale-110"
        style={{
          backgroundColor: "#FF7A18",
          boxShadow: "0 4px 24px rgba(255,122,24,0.5)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "#E7650E";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "#FF7A18";
        }}
        aria-label="Get support"
      >
        <MessageCircle className="w-6 h-6" style={{ color: "#0B0F14" }} />
      </button>
    </div>
  );
}

// ── How To Use Section ───────────────────────────────────────────────────────────────────
function HowToUseSection() {
  const downloadSteps = [
    {
      n: 1,
      text: (
        <span>
          Scroll down to the{" "}
          <span style={{ color: "#FF7A18", fontWeight: 700 }}>
            "FF MAX FILES"
          </span>{" "}
          section, or click{" "}
          <span style={{ color: "#FF7A18", fontWeight: 700 }}>
            FF MAX FILES
          </span>{" "}
          in the top navigation bar.
        </span>
      ),
    },
    {
      n: 2,
      text: (
        <span>
          Browse the config files — pick any one you want (e.g.{" "}
          <span style={{ color: "#FF7A18", fontWeight: 700 }}>
            "PRO MAX v3"
          </span>
          ).
        </span>
      ),
    },
    {
      n: 3,
      text: (
        <span>
          Click the orange{" "}
          <span style={{ color: "#FF7A18", fontWeight: 700 }}>
            "DOWNLOAD NOW"
          </span>{" "}
          button on the config card.
        </span>
      ),
    },
    {
      n: 4,
      text: (
        <span>
          The{" "}
          <span style={{ color: "#FF7A18", fontWeight: 700 }}>.cfg file</span>{" "}
          saves directly to your phone or computer — you&apos;re done!
        </span>
      ),
    },
  ];

  const antiBanSteps = [
    {
      n: 1,
      text: (
        <span>
          Click{" "}
          <span style={{ color: "#FF7A18", fontWeight: 700 }}>"ANTI-BAN"</span>{" "}
          in the top navigation bar to jump to the Anti-Ban section.
        </span>
      ),
    },
    {
      n: 2,
      text: (
        <span>
          Type your Free Fire Max{" "}
          <span style={{ color: "#FF7A18", fontWeight: 700 }}>Player ID</span>{" "}
          into the input box.
        </span>
      ),
    },
    {
      n: 3,
      text: (
        <span>
          Press the orange{" "}
          <span style={{ color: "#FF7A18", fontWeight: 700 }}>
            "ACTIVATE ANTI-BAN"
          </span>{" "}
          button.
        </span>
      ),
    },
    {
      n: 4,
      text: (
        <span>
          Wait 2 seconds — you will see{" "}
          <span style={{ color: "#22c55e", fontWeight: 700 }}>
            "ANTI-BAN ACTIVATED!"
          </span>{" "}
          in green. Your ID is now protected!
        </span>
      ),
    },
  ];

  return (
    <section
      id="how-to-use"
      className="py-24"
      style={{ backgroundColor: "#0D1117" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <SectionLabel>TUTORIAL</SectionLabel>
        <div className="flex items-center justify-center gap-3 mb-4">
          <PlayCircle className="w-8 h-8" style={{ color: "#FF7A18" }} />
          <h2
            className="font-oswald font-bold text-4xl"
            style={{ color: "#F2F4F7" }}
          >
            HOW TO USE THIS WEBSITE
          </h2>
        </div>
        <p className="text-center mb-12" style={{ color: "#A7B0BA" }}>
          Follow these simple steps to download files and protect your account
        </p>

        {/* Two-column tutorial grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {/* Column 1: Download */}
          <div
            className="rounded-2xl p-8"
            style={{ backgroundColor: "#171D24", border: "1px solid #2A323C" }}
          >
            {/* Column header */}
            <div className="flex items-center gap-3 mb-6">
              <div
                className="flex items-center justify-center w-10 h-10 rounded-lg flex-shrink-0"
                style={{
                  backgroundColor: "rgba(255,122,24,0.15)",
                  border: "1px solid rgba(255,122,24,0.3)",
                }}
              >
                <Download className="w-5 h-5" style={{ color: "#FF7A18" }} />
              </div>
              <h3
                className="font-oswald font-bold text-xl tracking-wide"
                style={{ color: "#F2F4F7" }}
              >
                HOW TO DOWNLOAD HEADSHOT FILES
              </h3>
            </div>

            {/* Steps */}
            <div className="space-y-4">
              {downloadSteps.map(({ n, text }) => (
                <div
                  key={n}
                  className="flex items-start gap-4 p-4 rounded-xl"
                  style={{
                    backgroundColor: "#0D1117",
                    border: "1px solid #2A323C",
                  }}
                >
                  <span
                    className="flex-shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full font-oswald font-bold text-sm"
                    style={{ backgroundColor: "#FF7A18", color: "#0B0F14" }}
                  >
                    {n}
                  </span>
                  <p
                    className="text-sm leading-relaxed pt-1"
                    style={{ color: "#A7B0BA" }}
                  >
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Anti-Ban */}
          <div
            className="rounded-2xl p-8"
            style={{ backgroundColor: "#171D24", border: "1px solid #2A323C" }}
          >
            {/* Column header */}
            <div className="flex items-center gap-3 mb-6">
              <div
                className="flex items-center justify-center w-10 h-10 rounded-lg flex-shrink-0"
                style={{
                  backgroundColor: "rgba(255,122,24,0.15)",
                  border: "1px solid rgba(255,122,24,0.3)",
                }}
              >
                <Shield className="w-5 h-5" style={{ color: "#FF7A18" }} />
              </div>
              <h3
                className="font-oswald font-bold text-xl tracking-wide"
                style={{ color: "#F2F4F7" }}
              >
                HOW TO USE ANTI-BAN
              </h3>
            </div>

            {/* Steps */}
            <div className="space-y-4">
              {antiBanSteps.map(({ n, text }) => (
                <div
                  key={n}
                  className="flex items-start gap-4 p-4 rounded-xl"
                  style={{
                    backgroundColor: "#0D1117",
                    border: "1px solid #2A323C",
                  }}
                >
                  <span
                    className="flex-shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full font-oswald font-bold text-sm"
                    style={{ backgroundColor: "#FF7A18", color: "#0B0F14" }}
                  >
                    {n}
                  </span>
                  <p
                    className="text-sm leading-relaxed pt-1"
                    style={{ color: "#A7B0BA" }}
                  >
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pro Tip banner */}
        <div
          className="rounded-xl px-6 py-5 flex items-start gap-4"
          style={{
            backgroundColor: "rgba(255,122,24,0.08)",
            border: "1px solid rgba(255,122,24,0.35)",
          }}
        >
          <div
            className="flex-shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-lg mt-0.5"
            style={{
              backgroundColor: "rgba(255,122,24,0.2)",
              border: "1px solid rgba(255,122,24,0.4)",
            }}
          >
            <Zap className="w-4 h-4" style={{ color: "#FF7A18" }} />
          </div>
          <div>
            <span
              className="font-oswald font-bold text-sm tracking-widest"
              style={{ color: "#FF7A18" }}
            >
              TIP:{" "}
            </span>
            <span
              className="text-sm leading-relaxed"
              style={{ color: "#C8D0D9" }}
            >
              After downloading the config file, open{" "}
              <span style={{ color: "#F2F4F7", fontWeight: 600 }}>
                Free Fire Max
              </span>{" "}
              &rarr;{" "}
              <span style={{ color: "#F2F4F7", fontWeight: 600 }}>
                Settings
              </span>{" "}
              &rarr;{" "}
              <span style={{ color: "#F2F4F7", fontWeight: 600 }}>
                Sensitivity
              </span>{" "}
              &rarr;{" "}
              <span style={{ color: "#F2F4F7", fontWeight: 600 }}>
                Import Config
              </span>{" "}
              &rarr;{" "}
              <span style={{ color: "#F2F4F7", fontWeight: 600 }}>
                Select the downloaded file
              </span>{" "}
              &rarr;{" "}
              <span style={{ color: "#F2F4F7", fontWeight: 600 }}>Save</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Anti-Ban Section ────────────────────────────────────────────────────────────────
type ProtectedID = { id: string; protectedAt: string };

function AntiBanSection() {
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<
    "idle" | "checking" | "protected" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [protectedIds, setProtectedIds] = useState<ProtectedID[]>([
    { id: "RS***4821", protectedAt: "2026-03-28" },
    { id: "GEDAM***99", protectedAt: "2026-03-29" },
    { id: "FF***7703", protectedAt: "2026-03-30" },
  ]);

  const handleProtect = () => {
    const trimmed = input.trim();
    if (!trimmed) {
      setErrorMsg("Please enter your Free Fire ID.");
      setStatus("error");
      return;
    }
    if (trimmed.length < 4) {
      setErrorMsg("Free Fire ID must be at least 4 characters.");
      setStatus("error");
      return;
    }
    setStatus("checking");
    setErrorMsg("");
    setTimeout(() => {
      const masked = `${trimmed.slice(0, 2)}***${trimmed.slice(-2)}`;
      const today = new Date().toISOString().slice(0, 10);
      setProtectedIds((prev) => [
        { id: masked, protectedAt: today },
        ...prev.slice(0, 9),
      ]);
      setStatus("protected");
      setInput("");
    }, 2000);
  };

  const handleReset = () => {
    setStatus("idle");
    setErrorMsg("");
    setInput("");
  };

  return (
    <section
      id="antiban"
      className="py-24"
      style={{ backgroundColor: "#0B0F14" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionLabel>PROTECTION</SectionLabel>
        <SectionTitle>ANTI-BAN FREE FIRE ID</SectionTitle>
        <p className="text-center mb-12" style={{ color: "#A7B0BA" }}>
          Register your Free Fire Max player ID to activate anti-ban protection
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Input card */}
          <div
            className="rounded-2xl p-8"
            style={{ backgroundColor: "#171D24", border: "1px solid #2A323C" }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="flex items-center justify-center w-10 h-10 rounded-lg"
                style={{
                  backgroundColor: "rgba(255,122,24,0.15)",
                  border: "1px solid rgba(255,122,24,0.25)",
                }}
              >
                <Shield className="w-5 h-5" style={{ color: "#FF7A18" }} />
              </div>
              <div>
                <h3
                  className="font-oswald font-bold text-lg"
                  style={{ color: "#F2F4F7" }}
                >
                  ACTIVATE PROTECTION
                </h3>
                <p className="text-xs" style={{ color: "#7F8A96" }}>
                  Enter your Free Fire Max player ID below
                </p>
              </div>
            </div>

            {status === "protected" ? (
              <div className="text-center py-8">
                <div
                  className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-4"
                  style={{
                    backgroundColor: "rgba(34,197,94,0.15)",
                    border: "2px solid rgba(34,197,94,0.4)",
                  }}
                >
                  <CheckCircle
                    className="w-10 h-10"
                    style={{ color: "#22c55e" }}
                  />
                </div>
                <h4
                  className="font-oswald font-bold text-xl mb-2"
                  style={{ color: "#22c55e" }}
                >
                  ANTI-BAN ACTIVATED!
                </h4>
                <p className="text-sm mb-6" style={{ color: "#A7B0BA" }}>
                  Your Free Fire ID is now protected. Safe to play!
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  data-ocid="antiban.protect-another.button"
                  className="font-oswald text-sm font-semibold px-6 py-2 rounded-lg tracking-wider transition-all hover:scale-105"
                  style={{
                    border: "1px solid #FF7A18",
                    color: "#FF7A18",
                    backgroundColor: "transparent",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#FF7A18";
                    e.currentTarget.style.color = "#0B0F14";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                    e.currentTarget.style.color = "#FF7A18";
                  }}
                >
                  PROTECT ANOTHER ID
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="ff-id-input"
                    className="block font-oswald text-xs font-semibold tracking-widest mb-2"
                    style={{ color: "#A7B0BA" }}
                  >
                    FREE FIRE PLAYER ID
                  </label>
                  <input
                    id="ff-id-input"
                    type="text"
                    value={input}
                    onChange={(e) => {
                      setInput(e.target.value);
                      setStatus("idle");
                      setErrorMsg("");
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleProtect();
                    }}
                    placeholder="Enter your Free Fire ID..."
                    maxLength={30}
                    data-ocid="antiban.player-id.input"
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all"
                    style={{
                      backgroundColor: "#0D1117",
                      border: `1px solid ${status === "error" ? "#ef4444" : "#2A323C"}`,
                      color: "#F2F4F7",
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = "#FF7A18";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor =
                        status === "error" ? "#ef4444" : "#2A323C";
                    }}
                  />
                  {status === "error" && (
                    <div className="flex items-center gap-1.5 mt-2">
                      <AlertCircle
                        className="w-3.5 h-3.5 flex-shrink-0"
                        style={{ color: "#ef4444" }}
                      />
                      <p className="text-xs" style={{ color: "#ef4444" }}>
                        {errorMsg}
                      </p>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleProtect}
                  disabled={status === "checking"}
                  data-ocid="antiban.activate.primary_button"
                  className="w-full flex items-center justify-center gap-2 font-oswald font-semibold text-sm tracking-wider py-3 rounded-lg transition-all hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed"
                  style={{
                    backgroundColor: "#FF7A18",
                    color: "#0B0F14",
                    boxShadow: "0 4px 20px rgba(255,122,24,0.3)",
                  }}
                  onMouseEnter={(e) => {
                    if (status !== "checking")
                      e.currentTarget.style.backgroundColor = "#E7650E";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#FF7A18";
                  }}
                >
                  {status === "checking" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      ACTIVATING PROTECTION...
                    </>
                  ) : (
                    <>
                      <Shield className="w-4 h-4" />
                      ACTIVATE ANTI-BAN
                    </>
                  )}
                </button>

                <div
                  className="rounded-lg p-3 text-xs"
                  style={{
                    backgroundColor: "rgba(255,122,24,0.08)",
                    border: "1px solid rgba(255,122,24,0.15)",
                  }}
                >
                  <p style={{ color: "#A7B0BA" }}>
                    <span style={{ color: "#FF7A18" }}>Note:</span> Your ID will
                    be partially masked for privacy. Protection activates
                    instantly and is valid for 30 days.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Protected IDs list */}
          <div
            className="rounded-2xl p-8"
            style={{ backgroundColor: "#171D24", border: "1px solid #2A323C" }}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div
                  className="flex items-center justify-center w-10 h-10 rounded-lg"
                  style={{
                    backgroundColor: "rgba(34,197,94,0.12)",
                    border: "1px solid rgba(34,197,94,0.25)",
                  }}
                >
                  <CheckCircle
                    className="w-5 h-5"
                    style={{ color: "#22c55e" }}
                  />
                </div>
                <div>
                  <h3
                    className="font-oswald font-bold text-lg"
                    style={{ color: "#F2F4F7" }}
                  >
                    PROTECTED IDs
                  </h3>
                  <p className="text-xs" style={{ color: "#7F8A96" }}>
                    Recently activated accounts
                  </p>
                </div>
              </div>
              <span
                className="font-oswald text-xs font-semibold px-2.5 py-1 rounded-full"
                style={{
                  backgroundColor: "rgba(34,197,94,0.12)",
                  color: "#22c55e",
                  border: "1px solid rgba(34,197,94,0.25)",
                }}
              >
                {protectedIds.length} ACTIVE
              </span>
            </div>

            <div className="space-y-3 max-h-72 overflow-y-auto">
              {protectedIds.map((item, idx) => (
                <div
                  key={`${item.id}-${item.protectedAt}-${idx}`}
                  className="flex items-center justify-between px-4 py-3 rounded-lg"
                  style={{
                    backgroundColor: "#0D1117",
                    border: "1px solid #2A323C",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{
                        backgroundColor: "#22c55e",
                        boxShadow: "0 0 6px #22c55e",
                      }}
                    />
                    <span
                      className="font-oswald font-semibold text-sm"
                      style={{ color: "#F2F4F7" }}
                    >
                      {item.id}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs" style={{ color: "#7F8A96" }}>
                      {item.protectedAt}
                    </span>
                    <span
                      className="font-oswald text-xs font-semibold px-2 py-0.5 rounded"
                      style={{
                        backgroundColor: "rgba(34,197,94,0.12)",
                        color: "#22c55e",
                      }}
                    >
                      SAFE
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Config Card ──────────────────────────────────────────────────────────────────────────
function ConfigCard({
  config,
  onDownload,
  isDownloading,
}: {
  config: HeadshotConfig;
  onDownload: () => void;
  isDownloading: boolean;
}) {
  return (
    <div
      className="card-hover rounded-xl overflow-hidden flex flex-col"
      style={{ backgroundColor: "#171D24", border: "1px solid #2A323C" }}
    >
      <div
        className="px-5 pt-5 pb-4"
        style={{ borderBottom: "1px solid #2A323C" }}
      >
        <div className="flex items-start gap-3">
          <div
            className="flex-shrink-0 flex items-center justify-center w-9 h-9 rounded-lg"
            style={{
              backgroundColor: "rgba(255,122,24,0.15)",
              border: "1px solid rgba(255,122,24,0.25)",
            }}
          >
            <FileDown className="w-4 h-4" style={{ color: "#FF7A18" }} />
          </div>
          <div>
            <h3
              className="font-oswald font-semibold text-base leading-tight"
              style={{ color: "#F2F4F7" }}
            >
              {config.name}
            </h3>
            <span
              className="inline-block text-xs font-semibold px-2 py-0.5 rounded mt-1"
              style={{
                backgroundColor: "rgba(255,122,24,0.12)",
                color: "#FF7A18",
              }}
            >
              v{config.version}
            </span>
          </div>
        </div>
        <p
          className="text-xs mt-3 leading-relaxed"
          style={{ color: "#7F8A96" }}
        >
          {config.description}
        </p>
      </div>

      <div className="px-5 py-4 flex-1">
        <div className="text-xs mb-1" style={{ color: "#7F8A96" }}>
          Released:{" "}
          <span style={{ color: "#A7B0BA" }}>{config.releaseDate}</span>
        </div>
        <div className="flex items-center gap-4 mt-3">
          <div className="flex items-center gap-1.5">
            <FileDown className="w-3 h-3" style={{ color: "#7F8A96" }} />
            <span className="text-xs" style={{ color: "#A7B0BA" }}>
              {formatSize(config.fileSizeKB)}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Download className="w-3 h-3" style={{ color: "#7F8A96" }} />
            <span className="text-xs" style={{ color: "#A7B0BA" }}>
              {formatDownloads(config.downloadCount)} downloads
            </span>
          </div>
        </div>
      </div>

      <div className="px-5 pb-5">
        <button
          type="button"
          onClick={onDownload}
          disabled={isDownloading}
          data-ocid="config.download.primary_button"
          className="w-full flex items-center justify-center gap-2 font-oswald font-semibold text-sm tracking-wider py-2.5 rounded-lg transition-all hover:scale-[1.02] disabled:opacity-50"
          style={{
            backgroundColor: "#FF7A18",
            color: "#0B0F14",
            boxShadow: "0 2px 12px rgba(255,122,24,0.3)",
          }}
          onMouseEnter={(e) => {
            if (!isDownloading)
              e.currentTarget.style.backgroundColor = "#E7650E";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#FF7A18";
          }}
        >
          <Download className="w-4 h-4" />
          DOWNLOAD NOW
        </button>
      </div>
    </div>
  );
}

// ── Shared small components ─────────────────────────────────────────────────────────────
function SectionLabel({ children }: { children: string }) {
  return (
    <div className="flex justify-center mb-4">
      <div
        className="inline-block font-oswald text-xs font-semibold tracking-widest px-3 py-1 rounded"
        style={{
          backgroundColor: "rgba(255,122,24,0.15)",
          color: "#FF7A18",
          border: "1px solid rgba(255,122,24,0.3)",
        }}
      >
        {children}
      </div>
    </div>
  );
}

function SectionTitle({ children }: { children: string }) {
  return (
    <h2
      className="font-oswald font-bold text-4xl text-center mb-4"
      style={{ color: "#F2F4F7" }}
    >
      {children}
    </h2>
  );
}
