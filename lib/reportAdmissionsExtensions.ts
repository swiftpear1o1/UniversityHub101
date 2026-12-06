import { shortlistAssessment } from "@/lib/shortlistAssessment";

export type ReportAdmissionsExtension = {
  name: string;
  reportSection: number;
  degreeOptions: string;
  fitAt36To38: string;
  publishedIBAndPrerequisites: string;
  admissionsTests: string;
  sources: string[];
};

/** Current research view retained for older imports; source data lives in shortlistAssessment. */
export const REPORT_ADMISSIONS_EXTENSIONS: ReportAdmissionsExtension[] = shortlistAssessment.map((item, index) => ({
  name: item.university,
  reportSection: index + 1,
  degreeOptions: item.degrees,
  fitAt36To38: item.fit,
  publishedIBAndPrerequisites: item.ib,
  admissionsTests: item.test,
  sources: item.sources,
}));

export const REPORT_ADMISSIONS_BY_NAME = Object.fromEntries(
  REPORT_ADMISSIONS_EXTENSIONS.map((item) => [item.name.toLowerCase(), item])
);