import type { MultiPlatformSnapshot, SyncedBadgePayload } from "../services/github";

export type BadgeCategory =
  | "Coding Platforms"
  | "AWS & Cloud"
  | "Developer Community"
  | "Other Verified Achievements";

export type BadgeFilter = "All" | BadgeCategory;

export const BADGE_FILTER_CATEGORIES: readonly BadgeFilter[] = [
  "All",
  "Coding Platforms",
  "AWS & Cloud",
  "Developer Community",
  "Other Verified Achievements",
] as const;

export interface FeaturedAchievement {
  id: string;
  role: string;
  organization: string;
  program: string;
  year: string;
  description: string;
  logoUrl: string;
}

export const featuredAmbassadorAchievement: FeaturedAchievement = {
  id: "google-student-ambassador-2026",
  role: "Google Student Ambassador",
  organization: "Google",
  program: "Google Student Ambassador Program 2026",
  year: "2026",
  description:
    "Selected to be part of Google's student ambassador community, with an opportunity to explore emerging technologies, share knowledge and encourage innovation within the student community.",
  logoUrl: "/logos/google.svg",
};

export interface EarnedBadge {
  id: string;
  title: string;
  issuer: string;
  issuerType:
    | "Coding Platform"
    | "GitHub Achievement"
    | "AWS Academy Training Badge"
    | "AWS Skill Builder Badge"
    | "AWS Builder Center Badge"
    | "AWS Certification"
    | "Verified Achievement";
  category: BadgeCategory;
  description: string;
  imageUrl?: string | null;
  localIconKey?: "aws-academy" | "aws" | "github" | "leetcode" | "codechef";
  earnedDate?: string | null;
  verificationUrl?: string | null;
  accentColor: string;
  sourceType: "synced" | "verified-local";
  platformKey?: "github" | "leetcode" | "codechef";
}

/**
 * Verified baseline for live-synced coding & developer platform badges.
 * Automatically replaced per platform whenever `portfolio-snapshot.json`
 * provides fresh badge payloads.
 */
export const verifiedSyncedBaselineBadges: EarnedBadge[] = [
  {
    id: "leetcode-11005089",
    title: "100 Days Badge 2026",
    issuer: "LeetCode",
    issuerType: "Coding Platform",
    category: "Coding Platforms",
    description: "Earned LeetCode annual challenge badge (100 Days Badge 2026).",
    imageUrl: "https://assets.leetcode.com/static_assets/others/100_1080_1080.png",
    localIconKey: "leetcode",
    earnedDate: "2026-11-12",
    verificationUrl: "https://leetcode.com/u/SivaHarish_S/",
    accentColor: "#FFA116",
    sourceType: "synced",
    platformKey: "leetcode",
  },
  {
    id: "leetcode-9787365",
    title: "50 Days Badge 2026",
    issuer: "LeetCode",
    issuerType: "Coding Platform",
    category: "Coding Platforms",
    description: "Earned LeetCode annual challenge badge (50 Days Badge 2026).",
    imageUrl: "https://assets.leetcode.com/static_assets/others/50_1080_1080.png",
    localIconKey: "leetcode",
    earnedDate: "2026-03-19",
    verificationUrl: "https://leetcode.com/u/SivaHarish_S/",
    accentColor: "#FFA116",
    sourceType: "synced",
    platformKey: "leetcode",
  },
  {
    id: "codechef-contest-contender-bronze",
    title: "Contest Contender - Bronze Badge",
    issuer: "CodeChef",
    issuerType: "Coding Platform",
    category: "Coding Platforms",
    description: "Received for participating in 5 Contests",
    imageUrl: "https://cdn.codechef.com/images/badges/contest/bronze.svg",
    localIconKey: "codechef",
    earnedDate: null,
    verificationUrl: "https://www.codechef.com/users/sivaharish_31",
    accentColor: "#8B5A2B",
    sourceType: "synced",
    platformKey: "codechef",
  },
  {
    id: "codechef-problem-solver-bronze",
    title: "Problem Solver - Bronze Badge",
    issuer: "CodeChef",
    issuerType: "Coding Platform",
    category: "Coding Platforms",
    description: "Received for solving 50 Problems",
    imageUrl: "https://cdn.codechef.com/images/badges/problem/bronze.svg",
    localIconKey: "codechef",
    earnedDate: null,
    verificationUrl: "https://www.codechef.com/users/sivaharish_31",
    accentColor: "#8B5A2B",
    sourceType: "synced",
    platformKey: "codechef",
  },
  {
    id: "github-starstruck",
    title: "Starstruck",
    issuer: "GitHub",
    issuerType: "GitHub Achievement",
    category: "Developer Community",
    description: "Created a repository that has many stars (sivaharish31/Contest-Compass).",
    imageUrl: "https://github.githubassets.com/assets/starstruck-default-b6610abad518.png",
    localIconKey: "github",
    earnedDate: "2026-11-09",
    verificationUrl: "https://github.com/sivaharish31?achievement=starstruck&tab=achievements",
    accentColor: "#2563EB",
    sourceType: "synced",
    platformKey: "github",
  },
  {
    id: "github-pair-extraordinaire",
    title: "Pair Extraordinaire",
    issuer: "GitHub",
    issuerType: "GitHub Achievement",
    category: "Developer Community",
    description: "Coauthored commits on merged pull requests.",
    imageUrl: "https://github.githubassets.com/assets/pair-extraordinaire-default-579438a20e01.png",
    localIconKey: "github",
    earnedDate: "2026-10-18",
    verificationUrl: "https://github.com/sivaharish31?achievement=pair-extraordinaire&tab=achievements",
    accentColor: "#2563EB",
    sourceType: "synced",
    platformKey: "github",
  },
  {
    id: "github-pull-shark",
    title: "Pull Shark",
    issuer: "GitHub",
    issuerType: "GitHub Achievement",
    category: "Developer Community",
    description: "Opened pull requests that have been merged.",
    imageUrl: "https://github.githubassets.com/assets/pull-shark-default-498c279a747d.png",
    localIconKey: "github",
    earnedDate: "2026-10-12",
    verificationUrl: "https://github.com/sivaharish31?achievement=pull-shark&tab=achievements",
    accentColor: "#2563EB",
    sourceType: "synced",
    platformKey: "github",
  },
];

/**
 * Structured local registry for manually supplied / verified badges
 * (e.g., AWS Academy Training Badges, AWS Skill Builder, AWS Builder Center).
 * AWS Academy Training Badges are explicitly labeled as Training Badges and
 * never as professional AWS Certifications.
 */
export const verifiedManualBadges: EarnedBadge[] = [
  {
    id: "aws-academy-cloud-operations",
    title: "Graduate - Cloud Operations Training Badge",
    issuer: "AWS Academy",
    issuerType: "AWS Academy Training Badge",
    category: "AWS & Cloud",
    description:
      "AWS Academy graduate training in cloud operations, system administration, and infrastructure provisioning.",
    imageUrl: null,
    localIconKey: "aws-academy",
    earnedDate: null,
    verificationUrl: null,
    accentColor: "#F59E0B",
    sourceType: "verified-local",
  },
  {
    id: "aws-academy-ml-nlp",
    title: "Graduate - Machine Learning for Natural Language Processing Training Badge",
    issuer: "AWS Academy",
    issuerType: "AWS Academy Training Badge",
    category: "AWS & Cloud",
    description:
      "AWS Academy graduate training in machine learning workflows applied to natural language processing.",
    imageUrl: null,
    localIconKey: "aws-academy",
    earnedDate: null,
    verificationUrl: null,
    accentColor: "#F59E0B",
    sourceType: "verified-local",
  },
];

function mapSyncedPayload(
  items: SyncedBadgePayload[],
  meta: Pick<EarnedBadge, "issuer" | "issuerType" | "category" | "localIconKey" | "accentColor" | "platformKey">
): EarnedBadge[] {
  return items
    .filter((item) => Boolean(item?.title))
    .map((item) => ({
      id: item.id,
      title: item.title,
      issuer: meta.issuer,
      issuerType: meta.issuerType,
      category: meta.category,
      description: item.description,
      imageUrl: item.imageUrl || null,
      localIconKey: meta.localIconKey,
      earnedDate: item.earnedDate ?? null,
      verificationUrl: item.verificationUrl ?? null,
      accentColor: meta.accentColor,
      sourceType: "synced" as const,
      platformKey: meta.platformKey,
    }));
}

export function mergeEarnedBadges(multiPlatform: MultiPlatformSnapshot | null): {
  badges: EarnedBadge[];
  syncedAt: string | null;
  isLive: boolean;
} {
  const ghSynced = multiPlatform?.platforms?.github?.data?.achievements;
  const lcSynced = multiPlatform?.platforms?.leetcode?.data?.badges;
  const ccSynced = multiPlatform?.platforms?.codechef?.data?.badges;

  const leetcodeBadges =
    Array.isArray(lcSynced) && lcSynced.length > 0
      ? mapSyncedPayload(lcSynced, {
          issuer: "LeetCode",
          issuerType: "Coding Platform",
          category: "Coding Platforms",
          localIconKey: "leetcode",
          accentColor: "#FFA116",
          platformKey: "leetcode",
        })
      : verifiedSyncedBaselineBadges.filter((b) => b.platformKey === "leetcode");

  const codechefBadges =
    Array.isArray(ccSynced) && ccSynced.length > 0
      ? mapSyncedPayload(ccSynced, {
          issuer: "CodeChef",
          issuerType: "Coding Platform",
          category: "Coding Platforms",
          localIconKey: "codechef",
          accentColor: "#8B5A2B",
          platformKey: "codechef",
        })
      : verifiedSyncedBaselineBadges.filter((b) => b.platformKey === "codechef");

  const githubBadges =
    Array.isArray(ghSynced) && ghSynced.length > 0
      ? mapSyncedPayload(ghSynced, {
          issuer: "GitHub",
          issuerType: "GitHub Achievement",
          category: "Developer Community",
          localIconKey: "github",
          accentColor: "#2563EB",
          platformKey: "github",
        })
      : verifiedSyncedBaselineBadges.filter((b) => b.platformKey === "github");

  const combined = [...leetcodeBadges, ...codechefBadges, ...githubBadges, ...verifiedManualBadges];

  // Strict deduplication by normalized issuer + title
  const seen = new Set<string>();
  const deduped: EarnedBadge[] = [];
  for (const badge of combined) {
    const key = `${badge.issuer.toLowerCase()}::${badge.title.toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    deduped.push(badge);
  }

  const hasLivePlatformBadges =
    (Array.isArray(lcSynced) && lcSynced.length > 0) ||
    (Array.isArray(ccSynced) && ccSynced.length > 0) ||
    (Array.isArray(ghSynced) && ghSynced.length > 0);

  return {
    badges: deduped,
    syncedAt: multiPlatform?.generatedAt ?? null,
    isLive: hasLivePlatformBadges,
  };
}
