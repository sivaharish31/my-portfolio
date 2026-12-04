import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import {
  ArrowUpRight,
  Award,
  Calendar,
  CheckCircle2,
  ExternalLink,
  RefreshCw,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  BADGE_FILTER_CATEGORIES,
  featuredAmbassadorAchievement,
  mergeEarnedBadges,
  type BadgeFilter,
  type EarnedBadge,
} from "../data/badges";
import { useGitHubSnapshot } from "../hooks/useGitHubSnapshot";
import { useReducedMotion } from "../hooks/useReducedMotion";
import {
  AWSIcon,
  CodeChefIcon,
  GitHubIcon,
  LeetCodeIcon,
} from "./icons";
import { SectionWatermark, SpotlightCard } from "./MotionPrimitives";

function PlatformMiniIcon({
  iconKey,
  className = "w-3.5 h-3.5",
}: {
  iconKey?: EarnedBadge["localIconKey"];
  className?: string;
}) {
  switch (iconKey) {
    case "aws-academy":
    case "aws":
      return <AWSIcon className={`${className} text-[#FF9900]`} />;
    case "github":
      return <GitHubIcon className={className} />;
    case "leetcode":
      return <LeetCodeIcon className={className} />;
    case "codechef":
      return <CodeChefIcon className={className} />;
    default:
      return <Award className={`${className} text-blue-600 dark:text-blue-400`} />;
  }
}

function BadgeFallbackVisual({
  badge,
  size = "card",
}: {
  badge: EarnedBadge;
  size?: "card" | "modal";
}) {
  const isModal = size === "modal";

  if (badge.localIconKey === "aws-academy" || badge.localIconKey === "aws") {
    return (
      <div
        className={`w-full h-full rounded-[28px] bg-gradient-to-br from-[#232F3E] via-[#1B2531] to-[#111822] flex flex-col items-center justify-center p-3 border border-[#FF9900]/45 ring-1 ring-inset ring-white/10 shadow-[0_18px_36px_-10px_rgba(255,153,0,0.28)] relative overflow-hidden`}
      >
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            background: "radial-gradient(circle at 50% 28%, rgba(255,153,0,0.5), transparent 70%)",
          }}
        />
        <AWSIcon
          className={`${
            isModal ? "w-18 h-18 sm:w-20 sm:h-20" : "w-13 h-13 sm:w-16 sm:h-16"
          } text-[#FF9900] relative z-10`}
        />
        <span
          className={`relative z-10 mt-1.5 font-mono font-bold tracking-[0.16em] uppercase text-amber-200/95 ${
            isModal ? "text-[11px]" : "text-[9.5px] sm:text-[10.5px]"
          }`}
        >
          AWS Academy
        </span>
      </div>
    );
  }

  return (
    <PlatformMiniIcon
      iconKey={badge.localIconKey}
      className={isModal ? "w-24 h-24" : "w-20 h-20 sm:w-24 sm:h-24"}
    />
  );
}

function BadgeArtwork({
  badge,
  size = "card",
}: {
  badge: EarnedBadge;
  size?: "card" | "modal";
}) {
  const [imgError, setImgError] = useState(false);
  const isModal = size === "modal";
  // 112px on mobile, 144px on desktop cards; 160-176px in detail modal
  const artworkSize = isModal
    ? "w-40 h-40 sm:w-44 sm:h-44"
    : "w-28 h-28 sm:w-36 sm:h-36";

  return (
    <div className="relative flex items-center justify-center">
      {/* Noticeable issuer-colored ambient glow */}
      <div
        aria-hidden="true"
        className={`absolute rounded-full blur-2xl transition-all duration-500 pointer-events-none ${
          isModal
            ? "w-52 h-52 opacity-70"
            : "w-36 h-36 sm:w-44 sm:h-44 opacity-50 group-hover:opacity-90 group-hover:scale-110"
        }`}
        style={{ backgroundColor: `${badge.accentColor}45` }}
      />

      {/* Soft secondary rim halo */}
      <div
        aria-hidden="true"
        className={`absolute rounded-full blur-md transition-opacity duration-500 pointer-events-none ${
          isModal
            ? "w-40 h-40 opacity-50"
            : "w-28 h-28 sm:w-36 sm:h-36 opacity-30 group-hover:opacity-65"
        }`}
        style={{ backgroundColor: `${badge.accentColor}30` }}
      />

      <div
        className={`relative ${artworkSize} flex items-center justify-center transition-transform duration-300 ease-out ${
          isModal ? "" : "group-hover:scale-[1.07] group-hover:-translate-y-1.5"
        }`}
      >
        {badge.imageUrl && !imgError ? (
          <img
            src={badge.imageUrl}
            alt={`${badge.title} — ${badge.issuer}`}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain select-none drop-shadow-[0_14px_26px_rgba(15,23,42,0.18)] dark:drop-shadow-[0_16px_30px_rgba(0,0,0,0.65)]"
          />
        ) : (
          <BadgeFallbackVisual badge={badge} size={size} />
        )}
      </div>
    </div>
  );
}

function formatDate(dateStr?: string | null): string | null {
  if (!dateStr) return null;
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getCategoryAccent(badge: EarnedBadge) {
  if (badge.category === "AWS & Cloud") {
    return {
      pill: "bg-amber-50/95 dark:bg-amber-950/75 text-amber-800 dark:text-amber-300 border-amber-200/90 dark:border-amber-800/80",
      cardBorder:
        "border-amber-200/75 dark:border-amber-900/50 hover:border-amber-400/80 dark:hover:border-amber-700/80",
      stageBg:
        "bg-gradient-to-b from-amber-50/80 via-slate-50/50 to-white dark:from-amber-950/25 dark:via-slate-900/60 dark:to-slate-900",
    };
  }
  if (badge.category === "Developer Community") {
    return {
      pill: "bg-blue-50/95 dark:bg-blue-950/75 text-blue-700 dark:text-blue-300 border-blue-200/90 dark:border-blue-800/80",
      cardBorder:
        "border-blue-200/70 dark:border-blue-900/50 hover:border-blue-400/80 dark:hover:border-blue-700/80",
      stageBg:
        "bg-gradient-to-b from-blue-50/75 via-slate-50/50 to-white dark:from-blue-950/25 dark:via-slate-900/60 dark:to-slate-900",
    };
  }
  return {
    pill: "bg-slate-100/95 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 border-slate-200/90 dark:border-slate-700",
    cardBorder:
      "border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700",
    stageBg:
      "bg-gradient-to-b from-slate-100/80 via-slate-50/50 to-white dark:from-slate-800/45 dark:via-slate-900/60 dark:to-slate-900",
  };
}

export function Badges() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReduced = useReducedMotion();
  const { multiPlatform } = useGitHubSnapshot();

  const [activeFilter, setActiveFilter] = useState<BadgeFilter>("All");
  const [selectedBadge, setSelectedBadge] = useState<EarnedBadge | null>(null);

  const { badges, syncedAt, isLive } = useMemo(
    () => mergeEarnedBadges(multiPlatform),
    [multiPlatform]
  );

  const availableCategories = useMemo(() => {
    return BADGE_FILTER_CATEGORIES.filter(
      (cat) => cat === "All" || badges.some((b) => b.category === cat)
    );
  }, [badges]);

  const filteredBadges = useMemo(() => {
    if (activeFilter === "All") return badges;
    return badges.filter((b) => b.category === activeFilter);
  }, [badges, activeFilter]);

  useEffect(() => {
    if (!selectedBadge) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedBadge(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedBadge]);

  return (
    <section
      id="badges"
      ref={ref}
      className="pt-16 pb-14 sm:py-16 md:py-20 bg-slate-50/70 dark:bg-slate-950/60 relative overflow-hidden transition-colors duration-300 border-t border-slate-200/60 dark:border-slate-800/80"
      aria-labelledby="badges-heading"
    >
      <SectionWatermark text="07 // BADGES" align="right" direction="left" />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative z-10 min-w-0">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl min-w-0">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="mb-3"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/70 uppercase">
                <Award className="w-3.5 h-3.5" />
                Verified Milestones
              </span>
            </motion.div>

            <motion.h2
              id="badges-heading"
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15] break-words"
            >
              Badges &amp; Achievements
            </motion.h2>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl"
            >
              Earned badges synchronized from public coding profiles alongside verified AWS Academy training badges.
            </motion.p>
          </div>

          {/* Live Sync Indicator */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-xs font-mono text-slate-600 dark:text-slate-400 shadow-2xs self-start lg:self-auto"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLive ? "text-emerald-500" : "text-blue-500"}`} />
            <span>
              {badges.length} verified badges
              {syncedAt ? ` · Synced ${formatDate(syncedAt)}` : ""}
            </span>
          </motion.div>
        </div>

        {/* Featured Achievement: Google Student Ambassador 2026 */}
        <motion.div
          id="featured-ambassador"
          initial={prefersReduced ? false : { opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <SpotlightCard
            spotlightColor="rgba(66, 133, 244, 0.14)"
            tiltStrength={2.5}
            className="rounded-3xl"
          >
            <div className="relative rounded-3xl bg-white dark:bg-slate-900/95 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
              {/* Google Brand 4-Color Accent Bar */}
              <div
                aria-hidden="true"
                className="h-1.5 w-full"
                style={{
                  background:
                    "linear-gradient(90deg, #4285F4 0%, #EA4335 33%, #FBBC05 66%, #34A853 100%)",
                }}
              />

              <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center gap-6 sm:gap-8">
                {/* Clean Typographic & Official Google Emblem Presentation */}
                <div className="relative flex-shrink-0 self-start md:self-center">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-2 rounded-3xl blur-xl opacity-35 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(66,133,244,0.4), rgba(234,67,53,0.28), rgba(251,188,5,0.28), rgba(52,168,83,0.35))",
                    }}
                  />
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-200/90 dark:border-slate-800 shadow-md flex flex-col items-center justify-center p-4">
                    <img
                      src={featuredAmbassadorAchievement.logoUrl}
                      alt={featuredAmbassadorAchievement.organization}
                      className="w-11 h-11 sm:w-12 sm:h-12 object-contain"
                    />
                    <span className="mt-2 font-mono text-[11px] font-bold tracking-wider text-slate-700 dark:text-slate-300">
                      {featuredAmbassadorAchievement.year}
                    </span>
                  </div>
                </div>

                {/* Achievement Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/80 dark:border-blue-800/70">
                      Featured Achievement
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700">
                      {featuredAmbassadorAchievement.organization} · {featuredAmbassadorAchievement.year}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {featuredAmbassadorAchievement.role}
                  </h3>

                  <p className="text-xs sm:text-sm font-semibold text-blue-700 dark:text-blue-400 mt-1 mb-3">
                    {featuredAmbassadorAchievement.program}
                  </p>

                  <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                    {featuredAmbassadorAchievement.description}
                  </p>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Category Filter Pills */}
        <div
          className="flex flex-wrap items-center gap-2 mb-8"
          role="tablist"
          aria-label="Filter badges by category"
        >
          {availableCategories.map((category) => {
            const active = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  active
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950 shadow-sm"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Badge Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredBadges.map((badge, index) => {
            const formattedDate = formatDate(badge.earnedDate);
            const accent = getCategoryAccent(badge);

            return (
              <SpotlightCard
                key={badge.id}
                spotlightColor={`${badge.accentColor}26`}
                tiltStrength={4}
                className="rounded-3xl h-full"
              >
                <motion.button
                  type="button"
                  onClick={() => setSelectedBadge(badge)}
                  initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(index * 0.06, 0.35),
                    ease: "easeOut",
                  }}
                  whileHover={prefersReduced ? undefined : { y: -5 }}
                  className={`w-full text-left rounded-3xl bg-white dark:bg-slate-900/90 border ${accent.cardBorder} transition-all duration-300 flex flex-col justify-between h-full group relative overflow-hidden min-w-0 shadow-xs hover:shadow-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500`}
                >
                  {/* Spacious Upper Showcase Stage */}
                  <div
                    className={`relative w-full min-h-[188px] sm:min-h-[224px] pt-4 pb-6 px-5 ${accent.stageBg} border-b border-slate-100/90 dark:border-slate-800/80 flex flex-col items-center justify-center overflow-hidden`}
                  >
                    {/* Quiet top-right category/type pill that does not compete with artwork */}
                    <span
                      className={`absolute top-3.5 right-3.5 text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full border backdrop-blur-xs whitespace-nowrap z-10 ${accent.pill}`}
                    >
                      {badge.issuerType}
                    </span>

                    {/* Centered High-Resolution Badge Artwork */}
                    <div className="pt-4 pb-1">
                      <BadgeArtwork badge={badge} size="card" />
                    </div>
                  </div>

                  {/* Card Details Footer */}
                  <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between w-full">
                    <div>
                      <h3 className="font-bold text-base sm:text-[17px] text-slate-900 dark:text-white leading-snug mb-1.5 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {badge.title}
                      </h3>

                      {/* Secondary Issuer & Date Row */}
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 dark:text-slate-400 mb-3">
                        <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
                          <PlatformMiniIcon iconKey={badge.localIconKey} className="w-3.5 h-3.5" />
                          <span>{badge.issuer}</span>
                        </span>
                        {formattedDate && (
                          <>
                            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                              ·
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                              <Calendar className="w-3 h-3 text-blue-500" />
                              {formattedDate}
                            </span>
                          </>
                        )}
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                        {badge.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-medium text-[11px]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Verified Earned
                      </span>

                      <span className="inline-flex items-center gap-1 font-semibold text-blue-600 dark:text-blue-400 text-[11px] group-hover:translate-x-0.5 transition-transform">
                        <span>Inspect</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </motion.button>
              </SpotlightCard>
            );
          })}
        </div>
      </div>

      {/* Badge Detail Modal */}
      <AnimatePresence>
        {selectedBadge && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.18 }}
            onClick={() => setSelectedBadge(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="badge-modal-title"
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: prefersReduced ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
            >
              {/* Modal Top Showcase Stage */}
              <div
                className={`relative px-6 pt-5 pb-7 border-b border-slate-100 dark:border-slate-800 ${
                  getCategoryAccent(selectedBadge).stageBg
                }`}
              >
                <div className="flex items-center justify-between mb-5">
                  <span
                    className={`text-[11px] font-mono font-bold px-2.5 py-1 rounded-full border ${
                      getCategoryAccent(selectedBadge).pill
                    }`}
                  >
                    {selectedBadge.issuerType}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedBadge(null)}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white bg-white/80 dark:bg-slate-800/80 hover:bg-slate-200/80 dark:hover:bg-slate-700 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    aria-label="Close badge details"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex justify-center">
                  <motion.div
                    initial={prefersReduced ? false : { scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: prefersReduced ? 0 : 0.25, ease: "easeOut" }}
                  >
                    <BadgeArtwork badge={selectedBadge} size="modal" />
                  </motion.div>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-7">
                <div className="text-center sm:text-left mb-5">
                  <p className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    <PlatformMiniIcon iconKey={selectedBadge.localIconKey} className="w-3.5 h-3.5" />
                    <span>
                      {selectedBadge.issuer} · {selectedBadge.category}
                    </span>
                  </p>
                  <h3
                    id="badge-modal-title"
                    className="text-xl font-extrabold text-slate-900 dark:text-white leading-snug"
                  >
                    {selectedBadge.title}
                  </h3>
                  {formatDate(selectedBadge.earnedDate) && (
                    <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">
                      <Calendar className="w-3.5 h-3.5 text-blue-500" />
                      Earned {formatDate(selectedBadge.earnedDate)}
                    </p>
                  )}
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {selectedBadge.description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <span className="inline-flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                    <ShieldCheck className="w-4 h-4" />
                    {selectedBadge.sourceType === "synced"
                      ? "Synced from public profile"
                      : "Verified training credential"}
                  </span>

                  {selectedBadge.verificationUrl ? (
                    <a
                      href={selectedBadge.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100 text-xs font-semibold shadow-sm transition-colors"
                    >
                      <span>Verify Badge</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      Issued via {selectedBadge.issuer}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
