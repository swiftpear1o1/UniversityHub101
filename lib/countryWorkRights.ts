export type CountryWorkRight = {
  country: string;
  summary: string;
  caveat: string;
  source: string;
  extraSource?: string;
  checked: string;
};

export const countryWorkRights: CountryWorkRight[] = [
  {
    country: "United Kingdom",
    summary: "For a bachelor's or master's graduate applying on or after 1 January 2027, the current Graduate route is 18 months. An application made before that date currently receives 2 years.",
    caveat: "This applicant is likely to graduate several years later. Immigration rules may change; recheck eligibility and timing near graduation.",
    source: "https://www.gov.uk/graduate-visa",
    extraSource: "https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-graduate",
    checked: "2026-12-07"
  },
  {
    country: "Canada",
    summary: "Eligible bachelor's graduates can apply for a post-graduation work permit (PGWP); permit length depends on the program and passport validity. Current rules require CLB/NCLC 7 for bachelor's graduates and do not apply a field-of-study requirement to bachelor's degrees.",
    caveat: "The school and program must be PGWP-eligible, and the graduate must meet all current conditions. Rules can change before graduation.",
    source: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation/eligibility.html",
    extraSource: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation/about.html",
    checked: "2026-12-07"
  },
  {
    country: "Singapore",
    summary: "A graduate of an approved Institute of Higher Learning may apply for a one-year, non-renewable Long-Term Visit Pass to look for work after the Student's Pass is cancelled.",
    caveat: "This pass is an application, not an automatic benefit, and it does not replace the work pass needed to take a job.",
    source: "https://www.ica.gov.sg/information-and-e-services/long-term-visit-and-study/long-term-visit-pass/long-term-visit-pass-application-renewal/graduate-from-an-institute-of-higher-learning-seeking-employment-in-singapore",
    checked: "2026-12-07"
  },
  {
    country: "Germany",
    summary: "Graduates of a German university may apply for a residence permit of up to 18 months to seek qualified employment.",
    caveat: "The applicant must meet the residence-permit conditions. Language ability, degree recognition and the job market affect practical options.",
    source: "https://www.make-it-in-germany.com/en/staying-in-germany-after-studies",
    checked: "2026-12-07"
  },
  {
    country: "India",
    summary: "No post-study immigration route is assessed here because the applicant's citizenship and immigration status are not confirmed.",
    caveat: "If the applicant is not an Indian citizen, check their individual visa and work-authorisation conditions before relying on post-study employment.",
    source: "https://indianfrro.gov.in/eservices/home.jsp",
    extraSource: "https://indianvisaonline.gov.in/",
    checked: "2026-12-07"
  },
  {
    country: "Ireland",
    summary: "Eligible graduates with an Irish NFQ Level 8 award can currently receive 12 months on Stamp 1G under the Third Level Graduate Programme.",
    caveat: "Eligibility and aggregate stay limits apply. This is a current policy snapshot; recheck the rules and the specific award's eligibility near graduation.",
    source: "https://www.irishimmigration.ie/my-situation-has-changed-since-i-arrived-in-ireland/third-level-graduate-programme/",
    extraSource: "https://www.irishimmigration.ie/registering-your-immigration-permission/information-on-registering/immigration-permission-stamps/",
    checked: "2026-12-07"
  }
];