import { useState, useEffect, useRef } from "react";
import { Mail, Phone, Play, ArrowRight, Eye, Heart, TrendingUp, Clock, Users, Zap, MessageCircle, ChevronDown, Sparkles, Target, Rocket, BarChart3, ThumbsUp, Megaphone, Globe, Video, Ticket } from "lucide-react";

/* ── Animation Primitives ── */
const useInView = (threshold = 0.12) => {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsInView(true); obs.unobserve(el); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, isInView];
};

const FadeInUp = ({ children, delay = 0, className = "" }) => {
  const [ref, isInView] = useInView(0.08);
  return (
    <div ref={ref} className={className} style={{
      opacity: isInView ? 1 : 0,
      transform: isInView ? "translateY(0)" : "translateY(60px)",
      transition: `all 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
    }}>{children}</div>
  );
};

const FadeIn = ({ children, delay = 0, className = "" }) => {
  const [ref, isInView] = useInView(0.08);
  return (
    <div ref={ref} className={className} style={{
      opacity: isInView ? 1 : 0,
      transition: `opacity 1s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
    }}>{children}</div>
  );
};

const ScaleIn = ({ children, delay = 0, className = "" }) => {
  const [ref, isInView] = useInView(0.08);
  return (
    <div ref={ref} className={className} style={{
      opacity: isInView ? 1 : 0,
      transform: isInView ? "scale(1)" : "scale(0.92)",
      transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
    }}>{children}</div>
  );
};

const SlideInLeft = ({ children, delay = 0, className = "" }) => {
  const [ref, isInView] = useInView(0.08);
  return (
    <div ref={ref} className={className} style={{
      opacity: isInView ? 1 : 0,
      transform: isInView ? "translateX(0)" : "translateX(-50px)",
      transition: `all 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
    }}>{children}</div>
  );
};

/* ── Design Tokens ── */
const PINK = "#F4A7B9";

const GlowOrb = ({ className }) => (
  <div className={`absolute rounded-full blur-3xl pointer-events-none ${className}`}
    style={{ background: "radial-gradient(circle, rgba(244,167,185,0.1) 0%, transparent 70%)" }} />
);

/* ── Reusable Components ── */
const SectionLabel = ({ children }) => (
  <div className="flex items-center gap-3 mb-6">
    <div className="w-8 h-px" style={{ background: PINK }} />
    <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: PINK, fontFamily: "'Outfit', sans-serif" }}>
      {children}
    </span>
  </div>
);

const StatCard = ({ value, label, sublabel, icon: Icon, delay }) => (
  <FadeInUp delay={delay}>
    <div className="group relative h-full">
      <div className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(135deg, ${PINK}4D, transparent 60%)` }} />
      <div className="relative rounded-2xl p-8 h-full border border-white/5 backdrop-blur-sm"
        style={{ background: "rgba(255,255,255,0.02)" }}>
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: `${PINK}1A` }}>
            <Icon size={18} style={{ color: PINK }} />
          </div>
          <span className="text-xs font-medium tracking-widest uppercase" style={{ color: `${PINK}99` }}>{label}</span>
        </div>
        <div className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>{value}</div>
        <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>{sublabel}</p>
      </div>
    </div>
  </FadeInUp>
);

const IntentCommentCard = ({ text, username, likes, delay }) => (
  <FadeInUp delay={delay}>
    <div className="group relative">
      <div className="rounded-2xl p-6 border border-white/5 backdrop-blur-md hover:border-white/10 transition-all duration-500"
        style={{ background: "rgba(255,255,255,0.03)" }}>
        <div className="flex items-start gap-3">
          <MessageCircle size={16} className="mt-1 flex-shrink-0" style={{ color: "rgba(244,167,185,0.5)" }} />
          <p className="text-white/80 text-sm leading-relaxed italic" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            "{text}"
          </p>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full" style={{ background: `linear-gradient(135deg, ${PINK}, #e8829e)` }} />
            <span className="text-xs font-medium" style={{ color: "rgba(255,255,255,0.4)" }}>@{username}</span>
          </div>
          {likes && (
            <div className="flex items-center gap-1">
              <ThumbsUp size={12} style={{ color: "rgba(244,167,185,0.4)" }} />
              <span className="text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>{likes}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  </FadeInUp>
);

const InsightCard = ({ number, text, icon: Icon, delay }) => (
  <FadeInUp delay={delay}>
    <div className="group relative h-full">
      <div className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(135deg, ${PINK}33, transparent 60%)` }} />
      <div className="relative rounded-2xl p-8 border border-white/5 backdrop-blur-sm h-full"
        style={{ background: "rgba(255,255,255,0.02)" }}>
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold"
            style={{ background: `${PINK}1A`, color: PINK, fontFamily: "'Outfit', sans-serif" }}>
            {number}
          </div>
          <Icon size={18} style={{ color: PINK }} />
        </div>
        <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>{text}</p>
      </div>
    </div>
  </FadeInUp>
);

/* ════════════════════════════════════════════════════════════
   MAIN COMPONENT
════════════════════════════════════════════════════════════ */
export default function MwayyyLanding() {
  const [scrollY, setScrollY] = useState(0);
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setHeroLoaded(true), 200);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen text-white overflow-x-hidden" style={{ background: "#0A0A0A", fontFamily: "'DM Sans', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap" rel="stylesheet" />

      {/* ── Ambient BG ── */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(244,167,185,0.06) 0%, transparent 70%)", transform: `translateY(${scrollY * 0.08}px)` }} />
        <div className="absolute top-1/3 left-0 w-80 h-80 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(244,167,185,0.05) 0%, transparent 70%)", transform: `translateY(${scrollY * -0.04}px)` }} />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(244,167,185,0.04) 0%, transparent 70%)", transform: `translateY(${scrollY * -0.06}px)` }} />
      </div>



      {/* ── Nav Brand ── */}
      <div className="fixed top-0 left-0 right-0 z-50 p-6 md:p-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold tracking-tight" style={{ fontFamily: "'Outfit', sans-serif", color: "#fff" }}>Mwayyy</span>
          <span className="text-sm font-light" style={{ color: `${PINK}99` }}>×</span>
          <span className="text-sm font-bold tracking-tight" style={{ fontFamily: "'Outfit', sans-serif", color: PINK }}>EOS</span>
        </div>
        <div className="flex items-center gap-3">
          <a href="https://www.instagram.com/mwayyytalksfooty/?utm_source=ig_web_button_share_sheet" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-medium tracking-wide transition-all duration-300 hover:scale-105 backdrop-blur-md"
            style={{ borderColor: `${PINK}33`, color: PINK, background: "rgba(10,10,10,0.6)" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            @mwayyytalksfooty
          </a>
          <a href="https://www.tiktok.com/@mwayyy3?is_from_webapp=1&sender_device=pc" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-medium tracking-wide transition-all duration-300 hover:scale-105 backdrop-blur-md"
            style={{ borderColor: `${PINK}33`, color: PINK, background: "rgba(10,10,10,0.6)" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.7a8.18 8.18 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.13z"/></svg>
            @mwayyy3
          </a>
        </div>
      </div>

      <div className="relative" style={{ zIndex: 1 }}>

        {/* ═══════════════════════════════════════════════════════
            SECTION 1: HERO — THE NEW SCENT STANDARD
        ═══════════════════════════════════════════════════════ */}
        <section className="min-h-screen flex items-center relative">
          <div className="w-full max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Video */}
              <div className="order-2 lg:order-1 flex justify-center" style={{
                opacity: heroLoaded ? 1 : 0,
                transform: heroLoaded ? "translateY(0) scale(1)" : "translateY(40px) scale(0.95)",
                transition: "all 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.4s",
              }}>
                <div className="relative">
                  <div className="absolute -inset-4 rounded-3xl blur-2xl" style={{ background: "rgba(244,167,185,0.12)" }} />
                  <div className="absolute -inset-8 rounded-3xl blur-3xl" style={{ background: "rgba(244,167,185,0.06)" }} />
                  <div className="relative rounded-2xl overflow-hidden border border-white/10" style={{ width: "280px", aspectRatio: "9/16", background: "#000" }}>
                    <video
                      className="absolute inset-0 w-full h-full object-cover"
                      src="mwayyy-eos-viral.mp4"
                      playsInline
                      loop
                      muted
                      autoPlay
                      controls
                      preload="auto"
                    />
                    <div className="absolute top-4 left-4 z-10">
                      <div className="px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md border border-white/10"
                        style={{ background: "rgba(0,0,0,0.5)", color: PINK }}>● VIRAL</div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-5 z-10" style={{ background: "linear-gradient(transparent, rgba(0,0,0,0.8))" }}>
                      <div className="text-xs font-medium text-white/60">@mwayyy</div>
                      <div className="text-xs text-white/40 mt-1">EOS Strawberry Sorbet Review</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Copy */}
              <div className="order-1 lg:order-2">
                <div style={{ opacity: heroLoaded ? 1 : 0, transform: heroLoaded ? "translateY(0)" : "translateY(30px)", transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s" }}>
                  <SectionLabel>Long-Term Partnership Vision</SectionLabel>
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[0.95] tracking-tight mb-8" style={{
                  fontFamily: "'Outfit', sans-serif",
                  opacity: heroLoaded ? 1 : 0, transform: heroLoaded ? "translateY(0)" : "translateY(40px)",
                  transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.35s",
                }}>
                  <span className="text-white">THE NEW </span>
                  <span style={{ color: PINK }}>SCENT</span>
                  <span className="text-white"> STANDARD: SCALING AUTHENTICITY FOR THE </span>
                  <span className="relative inline-block">
                    <span style={{ color: PINK }}>GEN-Z MALE</span>
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 rounded-full" style={{
                      background: `linear-gradient(90deg, ${PINK}, transparent)`,
                      opacity: heroLoaded ? 1 : 0, transform: heroLoaded ? "scaleX(1)" : "scaleX(0)",
                      transformOrigin: "left", transition: "all 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.8s",
                    }} />
                  </span><span className="text-white">.</span>
                </h1>
                <p className="text-base md:text-lg leading-relaxed max-w-xl" style={{
                  color: "rgba(255,255,255,0.45)",
                  opacity: heroLoaded ? 1 : 0, transform: heroLoaded ? "translateY(0)" : "translateY(30px)",
                  transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.55s",
                }}>
                  Transforming <span className="font-semibold" style={{ color: PINK }}>16.3M+ organic views</span> into a permanent market expansion for EOS through disruptive content and <span className="font-semibold text-white/80">high-velocity whitelisting</span>.
                </p>
                <div className="mt-10 flex items-center gap-3" style={{ opacity: heroLoaded ? 1 : 0, transition: "opacity 1s cubic-bezier(0.16, 1, 0.3, 1) 0.8s" }}>
                  <ChevronDown size={16} className="animate-bounce" style={{ color: `${PINK}80` }} />
                  <span className="text-xs tracking-widest uppercase" style={{ color: "rgba(255,255,255,0.2)" }}>Scroll to explore</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            SECTION 2: THE PROOF — IMPACT METRICS + WHITELISTING
        ═══════════════════════════════════════════════════════ */}
        <section className="py-24 md:py-36 relative">
          <GlowOrb className="w-64 h-64 top-0 right-1/4" />
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <FadeInUp>
              <SectionLabel>The Proof</SectionLabel>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Data-Driven <span style={{ color: PINK }}>Impact</span>
              </h2>
              <p className="text-sm max-w-lg mb-16" style={{ color: "rgba(255,255,255,0.35)" }}>A single piece of organic content. Zero paid amplification. Built for scale.</p>
            </FadeInUp>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard value="562K+" label="Campaign Reach" sublabel="Organic Views" icon={Eye} delay={0.1} />
              <StatCard value="106K+" label="Social Validation" sublabel="Engagement" icon={Heart} delay={0.2} />
              <StatCard value="19%" label="Conversion Delta" sublabel="Engagement Rate — 6x the industry average" icon={TrendingUp} delay={0.3} />
              <StatCard value="✓" label="Whitelisting Ready" sublabel="Scale Potential: Optimized for Meta and TikTok paid amplification to lower CPC and drive ROAS." icon={Megaphone} delay={0.4} />
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            SECTION 3: THE ENGINE — MWAYYY MULTIPLIER
        ═══════════════════════════════════════════════════════ */}
        <section className="py-24 md:py-36 relative">
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 0%, rgba(244,167,185,0.015) 50%, transparent 100%)" }} />
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
            <FadeInUp>
              <SectionLabel>The Engine</SectionLabel>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6" style={{ fontFamily: "'Outfit', sans-serif" }}>
                THE <span style={{ color: PINK }}>MWAYYY</span> MULTIPLIER
              </h2>
              <p className="text-sm max-w-lg mb-20" style={{ color: "rgba(255,255,255,0.35)" }}>Macro channel statistics demonstrating sustained audience velocity.</p>
            </FadeInUp>
            <ScaleIn>
              <div className="text-center mb-20">
                <div className="text-7xl sm:text-8xl md:text-9xl font-black tracking-tighter" style={{ fontFamily: "'Outfit', sans-serif", color: PINK }}>16.3M+</div>
                <div className="text-xl md:text-2xl font-semibold text-white/70 mt-2" style={{ fontFamily: "'Outfit', sans-serif" }}>TOTAL VIEWS</div>
                <div className="flex items-center justify-center gap-2 mt-4">
                  <div className="w-2 h-2 rounded-full" style={{ background: PINK }} />
                  <span className="text-xs tracking-wider uppercase" style={{ color: "rgba(255,255,255,0.3)" }}>Window: 12/23 – 2/2</span>
                </div>
              </div>
            </ScaleIn>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <FadeInUp delay={0.1}>
                <div className="rounded-2xl p-8 border border-white/5 text-center" style={{ background: "rgba(255,255,255,0.02)" }}>
                  <Users size={20} className="mx-auto mb-4" style={{ color: PINK }} />
                  <div className="text-3xl font-bold mb-1" style={{ fontFamily: "'Outfit', sans-serif" }}>2.4M+</div>
                  <div className="text-xs tracking-wider uppercase" style={{ color: "rgba(255,255,255,0.35)" }}>Total Engagement</div>
                </div>
              </FadeInUp>
              <FadeInUp delay={0.2}>
                <div className="rounded-2xl p-8 border border-white/5 text-center" style={{ background: "rgba(255,255,255,0.02)" }}>
                  <Clock size={20} className="mx-auto mb-4" style={{ color: PINK }} />
                  <div className="text-3xl font-bold mb-1" style={{ fontFamily: "'Outfit', sans-serif" }}>81K+</div>
                  <div className="text-xs tracking-wider uppercase" style={{ color: "rgba(255,255,255,0.35)" }}>Watch Time Hours</div>
                </div>
              </FadeInUp>
              <FadeInUp delay={0.3} className="sm:col-span-2">
                <div className="rounded-2xl p-8 border border-white/5" style={{ background: "rgba(255,255,255,0.02)" }}>
                  <Zap size={20} className="mb-4" style={{ color: PINK }} />
                  <div className="text-lg font-semibold mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>Brand Identity</div>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
                    <span className="font-semibold text-white/80">Mwayyy</span> — Futbol/Reaction Content Creator specializing in <span className="font-semibold" style={{ color: PINK }}>Reaction-as-a-Service</span>. Authentic, unscripted content that converts passive viewers into active consumers.
                  </p>
                </div>
              </FadeInUp>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            SECTION 4: "EOS DEMON" COMMENT WALL
        ═══════════════════════════════════════════════════════ */}
        <section className="py-24 md:py-36 relative">
          <GlowOrb className="w-80 h-80 bottom-0 left-1/3" />
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
            <FadeInUp>
              <SectionLabel>Proof of Intent</SectionLabel>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
                The <span style={{ color: PINK }}>"EOS Demon"</span> Social Proof
              </h2>
              <p className="text-sm max-w-lg mb-16" style={{ color: "rgba(255,255,255,0.35)" }}>
                Verified purchase intent. Real comments. Real conversions waiting to happen.
              </p>
            </FadeInUp>
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
              {[
                { text: "I'm an EOS demon", username: "Marquis Patrick", likes: "+1,300" },
                { text: "Out of pettiness I'm buying that lotion tn", username: "fredliftsiron" },
                { text: "Imma go buy the lotion out of spite now", username: "Pettiusmaximus" },
                { text: "Imma go buy some RIGHT NOW", username: "thekendellfire" },
                { text: "Didn't even know that existed until now, thx for the recommendation tho", username: "k00" },
              ].map((c, i) => (
                <div key={i} className="break-inside-avoid">
                  <IntentCommentCard text={c.text} username={c.username} likes={c.likes || null} delay={0.08 * i} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            SECTION 5: STRATEGIC LOGIC — CMO CASE
        ═══════════════════════════════════════════════════════ */}
        <section className="py-24 md:py-36 relative">
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 0%, rgba(244,167,185,0.01) 50%, transparent 100%)" }} />
          <GlowOrb className="w-72 h-72 top-1/4 right-0" />
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
            <FadeInUp>
              <SectionLabel>Competitive Intelligence</SectionLabel>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
                The <span style={{ color: PINK }}>Strategic</span> Logic
              </h2>
              <p className="text-sm max-w-lg mb-16" style={{ color: "rgba(255,255,255,0.35)" }}>
                The CMO case for EOS × Mwayyy in the 2026 expansion cycle.
              </p>
            </FadeInUp>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <InsightCard number="01" delay={0.1} icon={Target}
                text='Moving beyond the "Lotion Lock" gimmick into a $100B+ male grooming market. EOS has the product — Mwayyy has the audience trust to bridge the gap.' />
              <InsightCard number="02" delay={0.25} icon={BarChart3}
                text="Reaction-as-a-Service: Mwayyy's 17% engagement rate provides the authentic &quot;unpolished&quot; storytelling EOS CMO Soyoung Kang prioritizes for 2026." />
              <InsightCard number="03" delay={0.4} icon={Rocket}
                text='Market Gap: Men are choosing "Vanilla Cashmere" over "Tobacco & Oak" — Mwayyy is the bridge to this scent-layering revolution.' />
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            SECTION 6: STRATEGIC THESIS — REFINED
        ═══════════════════════════════════════════════════════ */}
        <section className="py-24 md:py-36 relative">
          <div className="max-w-4xl mx-auto px-6 md:px-12">
            <FadeInUp><SectionLabel>Strategic Thesis</SectionLabel></FadeInUp>
            <ScaleIn delay={0.15}>
              <div className="relative">
                <div className="absolute -inset-px rounded-3xl" style={{ background: `linear-gradient(135deg, ${PINK}33, transparent 40%, transparent 60%, ${PINK}1A)` }} />
                <div className="relative rounded-3xl p-10 md:p-14 border border-white/5" style={{ background: "rgba(255,255,255,0.02)" }}>
                  <Sparkles size={24} className="mb-6" style={{ color: PINK }} />
                  <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-6" style={{ fontFamily: "'Outfit', sans-serif" }}>The Whitelisting Advantage</h3>
                  <p className="text-base md:text-lg leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
                    Mwayyy has unlocked the high-intent Gen-Z male demographic by erasing the line between "girly" and "masculine." By <span className="font-semibold" style={{ color: PINK }}>whitelisting his authentic reactions</span>, EOS can reach lookalike audiences of his <span className="font-semibold text-white/90">16.3M+ viewers</span> with content that feels native, not like an ad.
                  </p>
                </div>
              </div>
            </ScaleIn>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            SECTION 7: PROJECT — THE AWAY KIT CHRONICLES
        ═══════════════════════════════════════════════════════ */}
        <section className="py-24 md:py-36 relative">
          <GlowOrb className="w-96 h-96 top-0 left-0" />
          <GlowOrb className="w-64 h-64 bottom-0 right-1/4" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 0%, rgba(244,167,185,0.02) 50%, transparent 100%)" }} />
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
            <FadeInUp>
              <SectionLabel>2026 World Cup Activation</SectionLabel>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6" style={{ fontFamily: "'Outfit', sans-serif" }}>
                PROJECT: THE <span style={{ color: PINK }}>AWAY KIT</span> CHRONICLES
              </h2>
              <p className="text-sm max-w-2xl mb-20" style={{ color: "rgba(255,255,255,0.35)" }}>
                A high-stakes content activation tying EOS to the biggest sporting event on American soil. Mwayyy brings the raw energy — EOS owns the cultural moment.
              </p>
            </FadeInUp>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
              {/* The Pitch */}
              <ScaleIn delay={0.1}>
                <div className="relative h-full">
                  <div className="absolute -inset-px rounded-3xl" style={{ background: `linear-gradient(135deg, ${PINK}26, transparent 50%)` }} />
                  <div className="relative rounded-3xl p-10 border border-white/5 h-full" style={{ background: "rgba(255,255,255,0.02)" }}>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: `${PINK}1A` }}>
                        <Ticket size={22} style={{ color: PINK }} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold tracking-widest uppercase" style={{ color: `${PINK}99` }}>The Pitch</div>
                        <div className="text-lg font-bold" style={{ fontFamily: "'Outfit', sans-serif" }}>Creator Access</div>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.5)" }}>
                      Requesting EOS-sponsored <span className="font-semibold text-white/80">'Creator Access'</span> ticket to capture live content from the 2026 FIFA World Cup on American soil:
                    </p>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3 p-4 rounded-xl border border-white/5" style={{ background: "rgba(255,255,255,0.02)" }}>
                        <Globe size={18} className="mt-0.5 flex-shrink-0" style={{ color: PINK }} />
                        <div>
                          <div className="text-sm font-semibold text-white/90">USMNT Opening Match</div>
                          <div className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.35)" }}>SoFi Stadium, Los Angeles — June 12, 2026</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-center py-2">
                        <span className="text-xs tracking-widest uppercase" style={{ color: "rgba(255,255,255,0.2)" }}>— or —</span>
                      </div>
                      <div className="flex items-start gap-3 p-4 rounded-xl border border-white/5" style={{ background: "rgba(255,255,255,0.02)" }}>
                        <Globe size={18} className="mt-0.5 flex-shrink-0" style={{ color: PINK }} />
                        <div>
                          <div className="text-sm font-semibold text-white/90">Atlanta Semifinal</div>
                          <div className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.35)" }}>Mercedes-Benz Stadium, Atlanta — July 15, 2026</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScaleIn>

              {/* The Deliverable */}
              <ScaleIn delay={0.25}>
                <div className="relative h-full">
                  <div className="absolute -inset-px rounded-3xl" style={{ background: `linear-gradient(225deg, ${PINK}26, transparent 50%)` }} />
                  <div className="relative rounded-3xl p-10 border border-white/5 h-full" style={{ background: "rgba(255,255,255,0.02)" }}>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: `${PINK}1A` }}>
                        <Video size={22} style={{ color: PINK }} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold tracking-widest uppercase" style={{ color: `${PINK}99` }}>The Deliverable</div>
                        <div className="text-lg font-bold" style={{ fontFamily: "'Outfit', sans-serif" }}>Reaction-as-a-Service</div>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.5)" }}>
                      High-intensity reaction content filmed <span className="font-semibold text-white/80">live from the stadium</span>, capturing the raw energy of the tournament for use in whitelisted brand ads:
                    </p>
                    <div className="space-y-3">
                      {[
                        "Live unboxing of EOS World Cup limited-edition kit",
                        "In-stadium reaction content — authentic, unscripted, high-energy",
                        "Post-match 'Cleanest Fan Alive' recap with product integration",
                        "Whitelisting-ready assets for Meta & TikTok paid amplification",
                        "Full usage rights for EOS brand channels & retail campaigns",
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: PINK }} />
                          <span className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScaleIn>
            </div>

            {/* Impact Banner */}
            <FadeInUp delay={0.3}>
              <div className="rounded-2xl p-8 border border-white/5 text-center" style={{ background: "rgba(255,255,255,0.02)" }}>
                <p className="text-sm md:text-base leading-relaxed max-w-3xl mx-auto" style={{ color: "rgba(255,255,255,0.5)" }}>
                  The 2026 World Cup is projected to reach <span className="font-semibold text-white/90">5B+ cumulative viewers</span>. Mwayyy's futbol-native audience makes him the ideal conduit to tie EOS to this cultural moment — converting tournament energy into <span className="font-semibold" style={{ color: PINK }}>measurable brand lift</span> and whitelisted ad inventory.
                </p>
              </div>
            </FadeInUp>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            FOOTER — START THE CONVERSATION
        ═══════════════════════════════════════════════════════ */}
        <footer className="py-24 md:py-32 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px"
            style={{ background: `linear-gradient(90deg, transparent, ${PINK}33, transparent)` }} />
          <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
            <FadeInUp>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Ready to <span style={{ color: PINK }}>Scale</span>?
              </h2>
              <p className="text-sm mb-12" style={{ color: "rgba(255,255,255,0.35)" }}>Let's turn virality into a repeatable, measurable engine.</p>
            </FadeInUp>
            <FadeInUp delay={0.2}>
              <a href="mailto:3mwayyy@gmail.com"
                className="group inline-flex items-center gap-3 px-10 py-5 rounded-full font-semibold text-sm tracking-wide transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                style={{
                  background: `linear-gradient(135deg, ${PINK}, #e8829e)`,
                  color: "#0A0A0A",
                  boxShadow: `0 0 40px ${PINK}33`,
                  fontFamily: "'Outfit', sans-serif",
                }}>
                START THE CONVERSATION
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
              </a>
            </FadeInUp>
            <FadeIn delay={0.4}>
              <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
                <a href="mailto:3mwayyy@gmail.com" className="flex items-center gap-2 text-sm transition-colors duration-300 hover:text-white" style={{ color: "rgba(255,255,255,0.35)" }}>
                  <Mail size={14} />3mwayyy@gmail.com
                </a>
                <a href="tel:9154782535" className="flex items-center gap-2 text-sm transition-colors duration-300 hover:text-white" style={{ color: "rgba(255,255,255,0.35)" }}>
                  <Phone size={14} />915-478-2535
                </a>
              </div>
            </FadeIn>
            <FadeIn delay={0.5}>
              <div className="mt-16 text-xs" style={{ color: "rgba(255,255,255,0.15)" }}>
                © {new Date().getFullYear()} Mwayyy. All rights reserved.
              </div>
            </FadeIn>
          </div>
        </footer>
      </div>

      <style>{`
        @keyframes shimmer {
          0%, 100% { opacity: 0; transform: translateX(-100%); }
          50% { opacity: 1; transform: translateX(100%); }
        }
        html { scroll-behavior: smooth; }
        ::selection { background: rgba(244,167,185,0.3); color: white; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0A0A0A; }
        ::-webkit-scrollbar-thumb { background: rgba(244,167,185,0.2); border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(244,167,185,0.4); }
      `}</style>
    </div>
  );
}
