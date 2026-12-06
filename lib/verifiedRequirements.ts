export type VerifiedRequirement = {
  university: string; ibRequirement?: string; hlRequirements?: string; english?: string;
  entrance?: string; deadline?: string; tuition?: string; internship?: string;
  scholarships?: string; source: string; status: string;
};
export const VERIFIED_REQUIREMENTS: VerifiedRequirement[] = [
  {
    "university": "Imperial College London",
    "ibRequirement": "Mechanical Engineering: 40 IB points (2027 typical offer); Physics is also a high-score course. The 36–38 target is below the published Mechanical Engineering offer.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "English. Strong engineering and physics, but these routes include practical/laboratory work.",
    "entrance": "ESAT is mandatory for both Mechanical Engineering and Physics; Mechanical Engineering modules are Mathematics 1, Mathematics 2 and Physics. This conflicts with the no-extra-test preference.",
    "tuition": "High-cost London option. Use the official 2027 course fee and a separate London living budget; the old imported total is not verified.",
    "internship": "Strong engineering/physics training; course-specific first-job rates and salary claims are not comparable or verified. Physics research careers commonly need further study.",
    "scholarships": "Competitive awards may exist; do not include an award in the budget unless offered.",
    "source": "https://www.imperial.ac.uk/study/courses/undergraduate/mechanical-engineering/",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "University College London (UCL)",
    "ibRequirement": "Physics BSc 2027: 39 points, 19 HL points including grades 7 and 6 in Mathematics and Physics, no HL below 5. At 36–38, below the published typical offer.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "English. Physics includes lab and practical study; not a pure-theory degree.",
    "entrance": "No extra admissions test listed for the direct IB Physics route. Check Mechanical Engineering requirements separately before applying.",
    "tuition": "Physics international fee £44,400 per year for 2027/28; London living is extra. Fee is course-specific and may change under stated conditions.",
    "internship": "Large research environment and broad career options; salary and placement claims in the old file were unsupported.",
    "scholarships": "UCL Global Undergraduate Scholarship is competitive/need-linked; award not assumed.",
    "source": "https://www.ucl.ac.uk/study/prospective-students/undergraduate/courses/physics-bsc",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "University of Warwick",
    "ibRequirement": "Mechanical Engineering typical offer 38. Physics typical 38 with 6 in HL Mathematics AA and Physics; contextual typical offer 36 with those subjects/grades only if eligible. Data Science typical 39 with HL Mathematics AA 7; 38 requires HL6 plus STEP/TMUA/AEA. No test-free 36–38 route for the standard Data Science offer.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "English. Physics is mathematically strong but includes experimental learning.",
    "entrance": "Mechanical Engineering and Physics pages list no extra test. Data Science at 38 needs STEP, TMUA or AEA; at 39/HL7 no additional test is listed.",
    "tuition": "UK international tuition and Coventry living costs need programme-specific 2027 confirmation; do not carry forward old estimates.",
    "internship": "Engineering and Data Science have clearer applied job routes; Physics research usually needs postgraduate study. No course-specific salary guarantee.",
    "scholarships": "Competitive international scholarships may be available; confirm cycle eligibility and value before budgeting.",
    "source": "https://warwick.ac.uk/study/undergraduate/courses/beng-mechanical-engineering/",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "University of Manchester",
    "ibRequirement": "Mechanical Engineering 2027: 38 overall with 7,7,6 at HL, including Mathematics and Physics. Physics 2027 course page lists a high typical offer; verify exact subject grades for the chosen route.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "English. Physics has a theoretical-physics route, but expect experimental/laboratory requirements.",
    "entrance": "No additional test listed for the cited Mechanical Engineering IB route. Admissions interview/test may apply only to other qualifications or circumstances.",
    "tuition": "Manchester international tuition is course-specific; verify the 2027 fee and living estimate before comparing full-degree cost.",
    "internship": "Applied engineering course with project work and employer-facing activities. Course-specific outcomes are not a promise of a job.",
    "scholarships": "Global Futures and other awards are competitive and not guaranteed.",
    "source": "https://www.manchester.ac.uk/study/undergraduate/courses/2027/03389/beng-mechanical-engineering/",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "University of Bristol",
    "ibRequirement": "Mechanical Engineering 2027: 38 overall, 18 HL points including 7 and 6 in Mathematics and a relevant science. Data Science 2027: 38 overall, 18 HL including HL Mathematics 7 and 6 in another mathematics-related subject. Confirm the exact Physics with Computing offer on the chosen course page.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "English. Physics with Computing combines physics, programming, machine learning and data science; Physics degrees include practical/lab work.",
    "entrance": "No mandatory admissions test listed for the cited IB routes; course-specific selection may still be competitive.",
    "tuition": "Bristol 2027 international fees and Bristol living costs should be checked per course. Old imported cost ranges are unverified.",
    "internship": "Physics with Computing is a useful bridge toward computational work; engineering placement options are course-dependent. No reliable comparable salary figure found.",
    "scholarships": "Think Big awards are competitive; assume no scholarship in the base budget.",
    "source": "https://www.bristol.ac.uk/study/undergraduate/2027/mechanical-engineering/beng-mechanical-engineering/",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "University of Bath",
    "ibRequirement": "Mechanical Engineering BEng 2027: 36 overall and 6,6,6 or 7,6,5 at HL, including 6 in HL Mathematics and Physics. Theoretical Physics BSc: 36 overall and 7,6,6 at HL including Physics and HL Mathematics.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "English. Theoretical Physics emphasizes modelling/computing, but remains a Physics degree with practical/laboratory components.",
    "entrance": "No extra admissions test listed for the direct IB route.",
    "tuition": "Course-specific 2027 international fees plus Bath living/placement-year costs; recheck official finance page. Old totals not verified.",
    "internship": "Strong placement orientation in engineering and a theoretical pathway in Physics. A placement is not an employment guarantee.",
    "scholarships": "Scholarships are competitive and not included in the base-cost plan.",
    "source": "https://www.bath.ac.uk/courses/undergraduate-2027/mechanical-engineering/beng-mechanical-engineering/",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "University of Toronto",
    "ibRequirement": "Engineering publishes prerequisite and minimum guidance rather than a guaranteed offer score; Mathematics, Physics and Chemistry preparation matters. A 36–38 total is not enough to infer admission.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "English. Co-op/Professional Experience Year availability depends on program and placement; a job placement is not guaranteed.",
    "entrance": "Engineering Online Student Profile required; this is a supplemental application, not a standardized entrance exam. No SAT/JEE/BITSAT required for IB route in the cited guidance.",
    "tuition": "Official Engineering finance page currently shows 2025/26 international tuition CAD 70,060, incidental fees CAD 2,203.84 and UHIP CAD 792; 2026/27 figures are subject to change. Residence/meal plan is CAD 13,645–37,848 and books CAD 1,500–2,000+; 2027 cost is not confirmed.",
    "internship": "PEY can provide work experience, improving practical readiness. PGWP eligibility is conditional, not automatic.",
    "scholarships": "International awards exist but are highly competitive; do not include in base budget.",
    "source": "https://discover.engineering.utoronto.ca/how-to-apply/outofcanada/",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "University of British Columbia",
    "ibRequirement": "No guaranteed IB cutoff for Applied Science; required subjects include Mathematics, Chemistry and Physics. Personal profile and full academic record matter.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "English. Co-op options are competitive and placements are not guaranteed.",
    "entrance": "Personal Profile required; not a standardized entrance exam. No SAT/JEE/BITSAT listed as required for IB applicants.",
    "tuition": "International Applied Science tuition CAD 66,199.66 for 2026/27; living costs vary. Update to 2027/28 when published.",
    "internship": "Co-op can support practical experience. PGWP remains subject to federal rules and future policy.",
    "scholarships": "International Scholars awards are selective; no award assumed.",
    "source": "https://you.ubc.ca/ubc_programs/engineering/",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "University of Waterloo",
    "ibRequirement": "Engineering IB minimum in current admissions guidance: six courses, minimum 4 each and a minimum total 31 excluding bonus points; this is eligibility, not a competitive cutoff. Prerequisites and individual course profile matter.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "English. Co-op is a major feature but work terms are not guaranteed; international students must meet work authorization rules.",
    "entrance": "Engineering AIF and online interview are required supplemental steps; neither is a standardized entrance exam. No SAT/JEE/BITSAT needed for IB route.",
    "tuition": "Engineering international tuition estimate about CAD 75,000 per study year for 2026 entrant; co-op terms differ and fees/living are additional.",
    "internship": "Structured co-op offers the clearest Canadian practical experience in the original list if placements are secured.",
    "scholarships": "Entrance awards exist but are limited/competitive; co-op earnings are not guaranteed in advance.",
    "source": "https://uwaterloo.ca/engineering/future-students/applying/admission-requirements",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "McMaster University",
    "ibRequirement": "Applicants must meet course prerequisites; IB total alone does not predict admission. Engineering applicants should verify current 2027 IB and subject requirements.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "English. Engineering has common first-year structure; co-op/internship participation depends on selection and placement.",
    "entrance": "Engineering supplemental application with written/video responses; this is an application assessment, not a standardized entrance test. No SAT/JEE/BITSAT required for the IB route found.",
    "tuition": "Use McMaster's 2026/27 international cost estimator for a course-specific total; estimates change by program and residence choice.",
    "internship": "Engineering co-op is helpful if placed; physics and data-science paths need projects/internships to demonstrate work-ready skills.",
    "scholarships": "International scholarships are limited; do not assume aid.",
    "source": "https://future.mcmaster.ca/apply/requirements/",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "Queen's University",
    "ibRequirement": "Queen's general IB policy lists 28 points excluding bonus, six subjects with at least three HL and required subjects; this is a minimum, not an admission guarantee.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "English. Four-year degree with optional work-integrated learning routes depending on program.",
    "entrance": "No standardized entrance test shown for the cited IB route. Confirm any current supplementary program form.",
    "tuition": "2026/27 Engineering tuition, required fees and UHIP total about CAD 61,867.57; residence/food/books extra.",
    "internship": "Reasonable cost relative to other Canadian engineering choices in this set; employment depends on experience and post-study status.",
    "scholarships": "International awards may be available but are competitive; not included in base budget.",
    "source": "https://www.queensu.ca/admission/applying/admission-requirements/international-baccalaureat",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "Western University",
    "ibRequirement": "Check current Western IB course prerequisites and program-specific competitive averages; total points are not a published admission probability.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "English. Engineering internship/co-op availability varies by program and is not guaranteed.",
    "entrance": "No standardized test requirement identified for the direct IB route; verify any program-specific supplemental materials.",
    "tuition": "2026/27 published international Engineering tuition/fees around CAD 67,384; current page says draft/subject to change. Living extra.",
    "internship": "Physics/Data Science require practical projects or further study for stronger first-job pathways; no course-specific salary claim retained.",
    "scholarships": "Scholarships are competitive and not assumed.",
    "source": "https://welcome.uwo.ca/next-steps/requirements/international.html",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "National University of Singapore (NUS)",
    "ibRequirement": "IB applicants are assessed on subject prerequisites and grades; admission is competitive, with no guaranteed score band that predicts an offer.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "English. Singapore work experience and graduate job access depend on future work pass rules.",
    "entrance": "No general additional written admissions exam identified for standard IB route; check course-specific/selection requirements. Do not confuse the MOE grant with an entrance waiver.",
    "tuition": "For 2026/27, non-ASEAN international tuition with MOE Tuition Grant is about S$21,400/year for Engineering/Science; without grant, fees are higher. Grant has a 3-year work bond with a Singapore entity.",
    "internship": "Strong STEM options, but only choose subsidized route if the work bond fits family plans and the current terms.",
    "scholarships": "MOE Tuition Grant is a subsidy with a service obligation, not a scholarship; separate awards are competitive.",
    "source": "https://nus.edu.sg/oam/apply-to-nus/international-qualifications/international-baccalaureate",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "Nanyang Technological University (NTU)",
    "ibRequirement": "Published subject prerequisites apply; competitive selection varies by course and applicant pool.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "English. International graduates' employment depends on hiring and Singapore work authorization.",
    "entrance": "No general extra standardized exam identified for IB admissions; check special-programme requirements.",
    "tuition": "2026/27 non-ASEAN tuition with MOE grant about S$21,400/year for most listed STEM routes; no-grant rate is much higher. Grant brings a 3-year employment bond in Singapore.",
    "internship": "Strong applied STEM; work bond and future job/pass conditions should be treated as part of total ROI.",
    "scholarships": "MOE grant has a bond; scholarships are competitive and may add separate conditions.",
    "source": "https://www.ntu.edu.sg/admissions/undergraduate/admission-guide/international-qualifications/ib-diploma",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "Technical University of Munich (TUM)",
    "ibRequirement": "IB recognition and subject combination need a preliminary check through the official recognition route; no safe simple total-score prediction.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "Mechanical Engineering is German-taught. Strong science/engineering ecosystem but workplace language matters for jobs.",
    "entrance": "Aptitude assessment for Mechanical Engineering; uni-assist/VPD and other document checks apply. German proficiency required for the German-taught course.",
    "tuition": "Third-country tuition currently €3,000/semester at TUM for this programme, plus student fees and Munich living costs. Verify fee exemptions and future rates.",
    "internship": "Germany offers up to 18 months after graduation to seek qualified work subject to permit rules; German language improves job prospects.",
    "scholarships": "Scholarships are limited; high living costs make aid uncertain.",
    "source": "https://www.tum.de/en/studies/degree-programs/detail/mechanical-engineering-bachelor-of-science-bsc",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "Karlsruhe Institute of Technology (KIT) – Carl Benz School",
    "ibRequirement": "IB recognition must be checked; programme is limited capacity and application requirements are separate from score alone.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "English in the international programme. Confirm language/placement details and exact degree award/campus arrangements.",
    "entrance": "English Mechanical Engineering International route requires one accepted aptitude certificate (SAT/ACT/TestAS); an additional KIT assessment may apply. This is a clear mismatch with IB-only preference.",
    "tuition": "Non-EU tuition applies in Baden-Württemberg; add programme and living costs. Recheck current KIT fee schedule instead of assuming public means tuition-free.",
    "internship": "Engineering internships and industry links may help, but cannot offset the admissions-test mismatch by themselves.",
    "scholarships": "Scholarships/aid need individual confirmation; do not count on a waiver.",
    "source": "https://www.carlbenzschool.kit.edu/mechanical-engineering-international.php",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "RWTH Aachen University",
    "ibRequirement": "Check the exact IB recognition, subject prerequisites and any Studienkolleg requirement through uni-assist/official international admissions.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "German-taught bachelor's routes. German language is a major study and employment gate.",
    "entrance": "No general JEE/SAT-style test identified for these routes, but aptitude/qualification checks and possible preparatory study may apply.",
    "tuition": "No conventional tuition for many standard programmes, but semester contribution, health insurance and living funds are required; exceptions must be checked.",
    "internship": "Germany post-study job-search residence up to 18 months is current policy for eligible graduates; German ability matters for employment.",
    "scholarships": "Limited scholarships; plan funding without assumed award.",
    "source": "https://www.ika.rwth-aachen.de/en/studies/study-programs/mechanical-engineering-bsc.html",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "TU Dresden",
    "ibRequirement": "Check exact subject recognition, IB Diploma validity and subject-specific prerequisites; old file's direct-entry claim was too simple.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "Physics bachelor's is German-taught. Confirm each course's teaching language before treating it as an English option.",
    "entrance": "No specific competitive test verified; qualification recognition/possible preparatory route must be confirmed.",
    "tuition": "Public tuition may be low, but semester contribution, insurance and living costs remain; do not use the old blocked-account figure as full cost.",
    "internship": "Germany's graduate job-search period can be useful if the language and role match are strong.",
    "scholarships": "Scholarships are competitive and not guaranteed.",
    "source": "https://tu-dresden.de/studium/vor-dem-studium/studienangebot/sins/sins_studiengang?autoid=327&set_language=en",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "Ashoka University",
    "ibRequirement": "IB Diploma/other IB routes are accepted; no single cutoff guarantees admission.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "English-medium liberal arts/sciences. Physics includes lab and broad curriculum; theoretical interest can be paired with computing.",
    "entrance": "Mandatory Ashoka Aptitude Assessment or Ashoka Mathematics Challenge plus On-the-Spot Essay and interview. No JEE/CUET is required by the listed international route, but it is not test-free.",
    "tuition": "Residential university; verify current 2027 tuition, residence and annual increases. Do not use the old ₹12.7 lakh total without rechecking.",
    "internship": "Strong for broad study and research preparation; a Physics research career normally needs postgraduate study. Data Science minor is not the same as standalone DS degree.",
    "scholarships": "Need-based/merit aid exists but depends on offer and aid assessment; do not assume full funding.",
    "source": "https://application.ashoka.edu.in/undergraduate-programmes-b-a-b-sc-2025-intake",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "Shiv Nadar Institution of Eminence (SNU)",
    "ibRequirement": "IB eligibility is published, but score eligibility does not waive the entrance requirements.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "English. BTech includes labs/projects; Physics is a research degree.",
    "entrance": "SNUSAT applies to UG routes; BTech also requires APT in Mathematics and Physics unless applying through another accepted route. No 32+ IB waiver found; old claim was incorrect.",
    "tuition": "2026 fee examples: BTech Mechanical ₹4.25 lakh tuition + ₹2.435 lakh residence; BSc Physics ₹4 lakh + ₹2.435 lakh. Annual increases up to 8% stated; 2027 fees pending.",
    "internship": "Potentially lower cost than overseas options, but its required test path conflicts with the stated application preference.",
    "scholarships": "Merit awards use specified marks/test criteria; 2027 eligibility should be checked. Do not assume scholarship.",
    "source": "https://ugapplications.snu.edu.in/",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "Plaksha University",
    "ibRequirement": "IB Diploma is accepted. Published policy allows Class 12/equivalent board score as the qualifying score; Mathematics prerequisites matter for most majors. Meeting eligibility does not ensure an offer.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "English. Interdisciplinary, project-led technology curriculum; check major map and physics/research depth.",
    "entrance": "JEE/SAT/ACT are alternative scores; board score can satisfy score requirement. Check the 2027 application process for any interview/assessment step. This can be a no-national-exam route, not an admission guarantee.",
    "tuition": "2026 BTech tuition ₹8.4 lakh/year; add hostel ₹1.55 lakh and meals ₹0.72 lakh/year, plus one-time/other charges and annual revisions.",
    "internship": "Technology degrees provide a direct portfolio route, but the university is young and public comparable graduate outcome data are limited.",
    "scholarships": "Need-based aid and merit scholarships exist; award amounts vary and 100% aid is not a baseline assumption.",
    "source": "https://resources.plaksha.edu.in/media/originals/Undergraduate_Admissions_Policy.pdf",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "FLAME University",
    "ibRequirement": "IB Diploma is accepted; no published fixed cutoff guarantees admission.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "English, residential and broad curriculum. Physics includes lab/practical work.",
    "entrance": "Current 2027 process requires FEAT unless submitting valid SAT/ACT; also essay and interview. JEE/CUET may be accepted routes under some policies, but are not needed if taking FEAT.",
    "tuition": "2026 cohort published annual residential cost about ₹11.45 lakh (tuition, lodging/boarding and other fee); expect annual increases. Confirm 2027 schedule.",
    "internship": "Generalist education can build communication skills; verify major-specific placement data and internships before assuming immediate Physics employment.",
    "scholarships": "Merit and need-based aid exists; not guaranteed and should not be deducted from base cost.",
    "source": "https://2027.flame.edu.in/admissions/ug/",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "Trinity College Dublin",
    "ibRequirement": "2027 prospectus course requirements: Engineering HL5 Mathematics; Theoretical Physics HL6 Mathematics and HL6 Physics. International point conversion/selection is course- and applicant-specific.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "English. Theoretical Physics has mathematical focus, but Physics course still has experimental/lab work.",
    "entrance": "No separate course test identified for these direct IB routes; check programme-specific requirements and direct application deadlines.",
    "tuition": "2027/28 non-EU first-year tuition for Physics/Theoretical Physics/Science listed at €30,450; Engineering may differ. Dublin living costs are extra.",
    "internship": "Research-rich option; bachelor-level employability depends on technical experience, while research careers commonly need postgraduate study. Ireland Level 8 graduates currently may get 12 months under Stamp 1G, subject to eligibility.",
    "scholarships": "International scholarships are competitive and not assumed.",
    "source": "https://www.tcd.ie/study/apply/admission-requirements/undergraduate/",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "University College Dublin (UCD)",
    "ibRequirement": "2026 international prospectus shows IB 33 as a general entry point for Science/CS; this is not a 2027 course-level guarantee. HL Mathematics prerequisites differ by programme.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "English. Dublin housing is a major part of cost; verify placement options on each course.",
    "entrance": "No standardized admissions exam identified for direct IB entry on the cited general route; confirm exact 2027 course page.",
    "tuition": "2027 tuition not fully verified here. UCD's 2026 living-cost guideline is about €2,318/month; use as a planning estimate, not a quote.",
    "internship": "Computer Science/Data Science and Engineering have more direct first-job routes than theoretical Physics; no course-level salary guarantee retained.",
    "scholarships": "UCD scholarships are competitive; don't assume an award.",
    "source": "https://www.ucd.ie/global/t4media/UCD%20International%20Prospectus%202026.pdf",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "University College Cork (UCC)",
    "ibRequirement": "Published 2026–27 IB minimum points: Engineering 31, Data Science & Analytics 31, Physics and Astrophysics 36. These are minima/eligibility, not guaranteed offers; 2027–28 course scoring still needs confirmation.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "English. Physics includes practical/lab work; Data Science & AI is a direct undergraduate degree.",
    "entrance": "No separate standardized test identified for these IB routes; apply directly as international non-EU and check any course-specific requirement.",
    "tuition": "2027/28 international annual fee €28,314 for Engineering, Physics and Data Science & AI.",
    "internship": "Balanced cost/programme fit in Ireland, but compare housing, and do not assume one-year Stamp 1G yields a job.",
    "scholarships": "2026/27 SEFS scholarship listed at €2,000/year for eligible non-EU students in Engineering/Physics/Data Science; 2027/28 continuation not verified, so budget without it.",
    "source": "https://www.ucc.ie/en/media/studyatucc/international/documentation/undergraduatenon-eustudents/UGMinimumIBPoints2026-2027WebsiteVersion.pdf",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  },
  {
    "university": "University of Galway",
    "ibRequirement": "Check exact 2027 entry requirements for non-EU IB applicants and each course; do not infer admission chance from minimum entry.",
    "hlRequirements": "Check linked official course page for exact HL subjects and grades.",
    "english": "English. Physics and Engineering bachelor programmes include practical work.",
    "entrance": "No standardized direct-IB test identified; verify application route and any course-specific requirements.",
    "tuition": "2027/28 non-EU fee €29,550/year for Physics and Electronic & Computer Engineering; confirm the chosen course fee.",
    "internship": "Engineering/Physics choices are clear; computer science is an adjacent route, not a verified Data Science degree. Level 8 Irish graduates currently may get 12 months Stamp 1G if eligible.",
    "scholarships": "Global Galway scholarships vary; competitive/partial reductions only, not assumed.",
    "source": "https://eee.universityofgalway.ie/science-engineering/school-of-natural-sciences/undergraduatecourses/physics-with-options.html",
    "status": "Official source review dated 2026-12-07; requirements and fees are cycle-specific."
  }
];
export function getVerifiedRequirement(name: string) {
  const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");
  const target = normalize(name);
  return VERIFIED_REQUIREMENTS.find((requirement) => normalize(requirement.university) === target);
}
