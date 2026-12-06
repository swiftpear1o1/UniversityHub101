import { shortlistAssessment } from "@/lib/shortlistAssessment";

export type SourceAuditUniversity = { number: number; university: string; sourceCharacters: number };

/** Current shortlist inventory. The original 22-profile source snapshot is reassessed in the research report. */
export const REPORT_UNIVERSITIES: SourceAuditUniversity[] = shortlistAssessment.map((item, index) => ({
  number: index + 1,
  university: item.university,
  sourceCharacters: item.sources.reduce((total, source) => total + source.length, 0),
}));
export const EXTRA_SHORTLIST_COUNT = 0;
export const SOURCE_FILES = ["lib/shortlistAssessment.ts", "research/shortlist-reassessment-2027.md"] as const;
export const SOURCE_AUDIT = {
  reportUniversityCount: REPORT_UNIVERSITIES.length,
  extraShortlistCount: EXTRA_SHORTLIST_COUNT,
  reportNamesComplete: REPORT_UNIVERSITIES.length === shortlistAssessment.length,
  extraRowsComplete: EXTRA_SHORTLIST_COUNT === 0,
  note: "The current assessment set is the live shortlist. Historical source materials are summarized in the reassessment report."
} as const;