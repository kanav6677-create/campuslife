import { OpportunityModel } from "../models/Opportunity";

const CORE_TAGS = ["marketing", "finance", "tech"] as const;
type CoreTag = (typeof CORE_TAGS)[number];

const TAG_KEYWORDS: Array<{ tag: CoreTag; keywords: string[] }> = [
  { tag: "marketing", keywords: ["marketing", "brand", "seo", "growth", "sales", "social"] },
  { tag: "finance", keywords: ["finance", "investment", "equity", "valuation", "accounting", "fintech"] },
  { tag: "tech", keywords: ["tech", "coding", "software", "developer", "hackathon", "ai", "ml", "data"] }
];

const toSafeString = (value: unknown, fallback = "") =>
  typeof value === "string" ? value.trim() : fallback;

const isValidDate = (value: unknown) => {
  const date = new Date(String(value));
  return !Number.isNaN(date.getTime());
};

const sanitizeUrl = (value: string) => {
  try {
    const url = new URL(value);
    url.hash = "";
    url.searchParams.delete("utm_source");
    url.searchParams.delete("utm_medium");
    url.searchParams.delete("utm_campaign");
    return url.toString();
  } catch {
    return value.trim();
  }
};

const toSlug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);

const normalizeTags = (inputTags: unknown, title: string, description: string): CoreTag[] => {
  const tags = Array.isArray(inputTags) ? inputTags : [];
  const normalized = new Set<CoreTag>();

  tags.forEach((tag) => {
    const lower = String(tag).toLowerCase();
    TAG_KEYWORDS.forEach((mapping) => {
      if (mapping.keywords.some((keyword) => lower.includes(keyword))) {
        normalized.add(mapping.tag);
      }
    });
  });

  const searchableText = `${title} ${description}`.toLowerCase();
  TAG_KEYWORDS.forEach((mapping) => {
    if (mapping.keywords.some((keyword) => searchableText.includes(keyword))) {
      normalized.add(mapping.tag);
    }
  });

  if (!normalized.size) normalized.add("tech");
  return Array.from(normalized);
};

const normalizeDeadline = (rawDeadline: unknown) => {
  const now = Date.now();
  const fallback = new Date(now + 7 * 24 * 60 * 60 * 1000);

  if (!isValidDate(rawDeadline)) return fallback;
  const parsed = new Date(String(rawDeadline));
  if (parsed.getTime() <= now) return fallback;
  return parsed;
};

type RawOpportunity = {
  title?: string;
  organizer?: string;
  description?: string;
  deadline?: string | Date;
  prize?: string;
  eligibility?: string;
  registrationLink?: string;
  tags?: string[];
  type?: "internship" | "competition" | "hackathon" | "fellowship" | "job";
  source?: string;
  sourceUrl?: string;
};

export type NormalizedOpportunity = {
  title: string;
  organizer: string;
  description: string;
  deadline: Date;
  prize: string;
  eligibility: string;
  registrationLink: string;
  tags: CoreTag[];
  type: "internship" | "competition" | "hackathon" | "fellowship" | "job";
  source: string;
  sourceUrl: string;
  dedupeKey: string;
};

export const normalizeOpportunityPayload = (payload: RawOpportunity): NormalizedOpportunity => {
  const title = toSafeString(payload.title, "Untitled Opportunity");
  const organizer = toSafeString(payload.organizer, "Independent Organizer");
  const description = toSafeString(payload.description, "Details will be updated soon.");
  const fallbackUrl = "https://example.com/opportunity";
  const sourceUrl = sanitizeUrl(toSafeString(payload.sourceUrl, payload.registrationLink ?? fallbackUrl));
  const registrationLink = sanitizeUrl(toSafeString(payload.registrationLink, sourceUrl || fallbackUrl));

  const dedupeBase = sourceUrl || `${title}-${organizer}-${registrationLink}`;
  const dedupeKey = toSlug(dedupeBase);

  return {
    title,
    organizer,
    description,
    deadline: normalizeDeadline(payload.deadline),
    prize: toSafeString(payload.prize, "Not specified"),
    eligibility: toSafeString(
      payload.eligibility,
      "Open to college students in India (verify detailed rules on source page)."
    ),
    registrationLink,
    tags: normalizeTags(payload.tags, title, description),
    type: payload.type ?? "competition",
    source: toSafeString(payload.source, "manual"),
    sourceUrl: sourceUrl || registrationLink,
    dedupeKey
  };
};

const hasMeaningfulDifference = (dbDoc: any, normalized: NormalizedOpportunity) => {
  return (
    dbDoc.title !== normalized.title ||
    dbDoc.organizer !== normalized.organizer ||
    dbDoc.description !== normalized.description ||
    new Date(dbDoc.deadline).getTime() !== normalized.deadline.getTime() ||
    dbDoc.prize !== normalized.prize ||
    dbDoc.eligibility !== normalized.eligibility ||
    dbDoc.registrationLink !== normalized.registrationLink ||
    JSON.stringify((dbDoc.tags ?? []).sort()) !== JSON.stringify([...normalized.tags].sort()) ||
    dbDoc.type !== normalized.type ||
    dbDoc.source !== normalized.source ||
    dbDoc.sourceUrl !== normalized.sourceUrl ||
    dbDoc.dedupeKey !== normalized.dedupeKey
  );
};

export const cleanupAndNormalizeOpportunities = async () => {
  const rows = await OpportunityModel.find({}).lean();
  const groups = new Map<string, any[]>();
  const stats = {
    totalScanned: rows.length,
    duplicatesRemoved: 0,
    recordsNormalized: 0
  };

  for (const row of rows) {
    const normalized = normalizeOpportunityPayload(row);
    const key = normalized.dedupeKey;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(row);
  }

  for (const [, group] of groups.entries()) {
    const sorted = [...group].sort((a, b) => {
      if (a.isApproved !== b.isApproved) return a.isApproved ? -1 : 1;
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });
    const keep = sorted[0];
    const normalizedKeep = normalizeOpportunityPayload(keep);

    if (hasMeaningfulDifference(keep, normalizedKeep)) {
      await OpportunityModel.updateOne({ _id: keep._id }, { $set: normalizedKeep });
      stats.recordsNormalized += 1;
    }

    const toDelete = sorted.slice(1);
    if (toDelete.length) {
      await OpportunityModel.deleteMany({ _id: { $in: toDelete.map((item) => item._id) } });
      stats.duplicatesRemoved += toDelete.length;
    }
  }

  return stats;
};
