import { Mountain, Users, Thermometer, Plus } from "lucide-react";

/* ==========================================
   NORTHHIKE DESIGN SYSTEM - DEMO PAGE
   ========================================== */

// Logo Mark Component - Stylized 'A' forming a mountain peak
const LogoMark = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 60 60"
    fill="currentColor"
    className={className}
    aria-label="Northhike Logo"
  >
    <path d="M30 5L5 55h15l10-20 10 20h15L30 5zm0 20l-5 10h10l-5-10z" />
  </svg>
);

// Header Section with Logo
const HeaderSection = () => (
  <section
    aria-label="Brand Header"
    className="relative overflow-hidden bg-soft-blue p-8 md:p-12 rounded-[32px] h-full"
  >
    {/* Corner markers */}
    <div className="absolute top-6 left-6 text-white/40 text-xs">×</div>
    <div className="absolute top-6 right-6 text-white/40 text-xs">×</div>
    <div className="absolute bottom-6 left-6 text-white/40 text-xs">×</div>
    <div className="absolute bottom-6 right-6 text-white/40 text-xs">×</div>

    {/* Dashed border effect */}
    <div className="absolute inset-12 border-2 border-dashed border-white/30 rounded-2xl pointer-events-none" />

    <div className="flex items-center justify-center gap-4 py-12 md:py-16">
      <LogoMark className="w-16 h-16 md:w-24 md:h-24 text-white" />
      <span className="text-white text-4xl md:text-6xl font-bold tracking-tight">
        Northhike
      </span>
    </div>
  </section>
);

// Phone Mockup Component - Realistic iPhone style
const PhoneMockup = () => (
  <section
    aria-label="Phone Preview"
    className="relative bg-[#B8D4F1] overflow-hidden rounded-[32px] h-full min-h-[288px]"
  >
    {/* iPhone Device */}
    <div className="absolute -right-8 top-1/2 -translate-y-1/2 w-[280px] h-[560px] transform rotate-[8deg]">
      {/* Phone Frame */}
      <div className="relative w-full h-full bg-[#1a1a1a] rounded-[50px] p-3 shadow-2xl border-[3px] border-[#2a2a2a]">
        {/* Dynamic Island */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-8 bg-black rounded-full z-10" />

        {/* Screen */}
        <div className="w-full h-full bg-gradient-to-b from-[#1c1c1e] to-[#2c2c2e] rounded-[42px] overflow-hidden">
          {/* Status Bar */}
          <div className="flex justify-between items-center px-8 pt-4 text-white text-sm font-medium">
            <span>9:41</span>
            <div className="flex items-center gap-1">
              <div className="flex gap-[2px]">
                <div className="w-[3px] h-2 bg-white rounded-sm" />
                <div className="w-[3px] h-3 bg-white rounded-sm" />
                <div className="w-[3px] h-4 bg-white rounded-sm" />
                <div className="w-[3px] h-3 bg-white/50 rounded-sm" />
              </div>
              <div className="w-6 h-3 bg-white rounded-sm ml-1" />
            </div>
          </div>

          {/* App Icons Grid */}
          <div className="grid grid-cols-4 gap-4 p-6 pt-8">
            {/* Northhike App */}
            <div className="flex flex-col items-center gap-1">
              <div className="w-14 h-14 bg-soft-blue rounded-[14px] flex items-center justify-center shadow-lg">
                <LogoMark className="w-8 h-8 text-white" />
              </div>
              <span className="text-white text-[10px]">Northhike</span>
            </div>

            {/* Calendar App */}
            <div className="flex flex-col items-center gap-1">
              <div className="w-14 h-14 bg-white rounded-[14px] flex flex-col items-center justify-center shadow-lg overflow-hidden">
                <div className="w-full bg-red-500 text-white text-[8px] font-bold text-center py-[2px]">MON</div>
                <span className="text-black text-xl font-light">6</span>
              </div>
              <span className="text-white text-[10px]">Calendar</span>
            </div>

            {/* Notes App */}
            <div className="flex flex-col items-center gap-1">
              <div className="w-14 h-14 bg-yellow-400 rounded-[14px] flex items-center justify-center shadow-lg">
                <div className="w-8 h-8 bg-white/90 rounded" />
              </div>
              <span className="text-white text-[10px]">Notes</span>
            </div>

            {/* Mail App */}
            <div className="flex flex-col items-center gap-1">
              <div className="w-14 h-14 bg-blue-500 rounded-[14px] flex items-center justify-center shadow-lg">
                <span className="text-white text-2xl">✉</span>
              </div>
              <span className="text-white text-[10px]">Mail</span>
            </div>
          </div>
        </div>
      </div>

      {/* Side Button */}
      <div className="absolute right-0 top-32 w-1 h-16 bg-[#2a2a2a] rounded-l" />
      <div className="absolute left-0 top-28 w-1 h-8 bg-[#2a2a2a] rounded-r" />
      <div className="absolute left-0 top-40 w-1 h-12 bg-[#2a2a2a] rounded-r" />
      <div className="absolute left-0 top-56 w-1 h-12 bg-[#2a2a2a] rounded-r" />
    </div>
  </section>
);

// Color Palette Component
const ColorPalette = () => {
  const colors = [
    { name: "#262C2D", bg: "bg-dark-charcoal", textColor: "text-white" },
    { name: "#F7F7F7", bg: "bg-off-white", textColor: "text-dark-charcoal" },
    { name: "#7DA9E3", bg: "bg-soft-blue", textColor: "text-white" },
  ];

  return (
    <section
      aria-label="Color Palette"
      className="flex overflow-hidden h-32 rounded-[24px]"
    >
      {colors.map((color) => (
        <div
          key={color.name}
          className={`flex-1 ${color.bg} flex items-center justify-center`}
        >
          <span
            className={`${color.textColor} text-sm font-medium -rotate-90 whitespace-nowrap`}
          >
            {color.name}
          </span>
        </div>
      ))}
    </section>
  );
};

// Typography Showcase Component
const TypographyShowcase = () => (
  <section
    aria-label="Typography"
    className="bg-off-white p-6 md:p-8 rounded-[32px] shadow-card"
  >
    <div className="text-soft-blue text-6xl md:text-7xl font-bold mb-4">Aa</div>
    <h3 className="text-dark-charcoal text-xl font-semibold mb-3">
      Plus Jakarta Sans
    </h3>
    <p className="text-text-secondary text-sm leading-relaxed">
      Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll
      <br />
      Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv
      <br />
      Ww Xx Yy Zz
    </p>
  </section>
);

// Mountain Stats Card Component
const MountainStatsCard = () => {
  const stats = [
    { icon: Mountain, label: "Altitude", value: "2,840m" },
    { icon: Users, label: "Daily Hikers", value: "345" },
    { icon: Thermometer, label: "Temperature", value: "-12°C" },
  ];

  return (
    <section
      aria-label="Mountain Statistics"
      className="relative overflow-hidden h-full min-h-[400px] rounded-[32px]"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80')`,
        }}
        role="img"
        aria-label="Snowy mountain peak"
      />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0.9) 100%)",
        }}
      />

      {/* Stats Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="flex justify-between items-end gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center flex-1">
              <div className="flex items-center justify-center gap-1 text-dark-charcoal/70 text-xs mb-1">
                <stat.icon className="w-3 h-3" aria-hidden="true" />
                <span>{stat.label}</span>
              </div>
              <div className="text-dark-charcoal text-2xl md:text-3xl font-medium">
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Avatar Group Component
const AvatarGroup = () => {
  const avatars = [
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop",
    "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop",
  ];

  return (
    <div className="flex -space-x-3 justify-center" role="group" aria-label="Community members">
      {avatars.map((src, index) => (
        <div
          key={index}
          className="w-12 h-12 rounded-full border-2 border-white overflow-hidden shadow-floating"
        >
          <img
            src={src}
            alt={`Community member ${index + 1}`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );
};

// Referral Card Component
const ReferralCard = () => (
  <section
    aria-label="Referral Program"
    className="bg-white p-6 md:p-8 flex flex-col gap-4 rounded-[32px] shadow-card h-full"
  >
    <h2 className="text-dark-charcoal text-2xl font-semibold">
      Refer a Friend
    </h2>
    <p className="text-text-secondary text-base leading-relaxed">
      Join our growing
      <br />
      community of active
      <br />
      members.
    </p>

    <AvatarGroup />

    <button
      className="w-full bg-off-white text-dark-charcoal py-3 px-6 font-medium flex items-center justify-center gap-2 transition-all duration-200 hover:bg-soft-blue hover:text-white focus:outline-none focus:ring-2 focus:ring-soft-blue focus:ring-offset-2 rounded-full shadow-floating mt-auto"
      type="button"
      aria-label="Invite a friend to join"
    >
      <Plus className="w-4 h-4" aria-hidden="true" />
      Invite
    </button>
  </section>
);

// Main Demo Page
export default function Home() {
  return (
    <main className="min-h-screen bg-primary-background p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Row 1: Logo Header (2 cols) + Phone Mockup (1 col) */}
          <div className="md:col-span-2">
            <HeaderSection />
          </div>
          <div className="md:col-span-1">
            <PhoneMockup />
          </div>

          {/* Row 2: Color Palette + Typography (1 col) | Mountain Stats (1 col) | Referral (1 col) */}
          <div className="md:col-span-1 flex flex-col gap-4">
            <ColorPalette />
            <TypographyShowcase />
          </div>
          <div className="md:col-span-1">
            <MountainStatsCard />
          </div>
          <div className="md:col-span-1">
            <ReferralCard />
          </div>
        </div>
      </div>
    </main>
  );
}
