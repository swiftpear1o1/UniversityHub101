export type ShortlistAssessment = {
  id: string; university: string; country: string; degrees: string; fit: string;
  ib: string; test: string; teaching: string; cost: string; aid: string;
  outcomes: string; sources: string[];
};
export const shortlistAssessment: ShortlistAssessment[] = [
  {
    "id": "imperial-college-london",
    "university": "Imperial College London",
    "country": "United Kingdom",
    "degrees": "Mechanical Engineering MEng; Physics BSc/MSci",
    "fit": "Reach at 36–38",
    "ib": "Mechanical Engineering: 40 IB points (2027 typical offer); Physics is also a high-score course. The 36–38 target is below the published Mechanical Engineering offer.",
    "test": "ESAT is mandatory for both Mechanical Engineering and Physics; Mechanical Engineering modules are Mathematics 1, Mathematics 2 and Physics. This conflicts with the no-extra-test preference.",
    "teaching": "English. Strong engineering and physics, but these routes include practical/laboratory work.",
    "cost": "High-cost London option. Use the official 2027 course fee and a separate London living budget; the old imported total is not verified.",
    "aid": "Competitive awards may exist; do not include an award in the budget unless offered.",
    "outcomes": "Strong engineering/physics training; course-specific first-job rates and salary claims are not comparable or verified. Physics research careers commonly need further study.",
    "sources": [
      "https://www.imperial.ac.uk/study/courses/undergraduate/mechanical-engineering/",
      "https://www.imperial.ac.uk/study/apply/undergraduate/process/admissions-tests/esat/",
      "https://www.imperial.ac.uk/study/courses/undergraduate/physics/"
    ]
  },
  {
    "id": "university-college-london-ucl",
    "university": "University College London (UCL)",
    "country": "United Kingdom",
    "degrees": "Physics BSc; Mechanical Engineering BEng",
    "fit": "Reach for Physics at 36–38",
    "ib": "Physics BSc 2027: 39 points, 19 HL points including grades 7 and 6 in Mathematics and Physics, no HL below 5. At 36–38, below the published typical offer.",
    "test": "No extra admissions test listed for the direct IB Physics route. Check Mechanical Engineering requirements separately before applying.",
    "teaching": "English. Physics includes lab and practical study; not a pure-theory degree.",
    "cost": "Physics international fee £44,400 per year for 2027/28; London living is extra. Fee is course-specific and may change under stated conditions.",
    "aid": "UCL Global Undergraduate Scholarship is competitive/need-linked; award not assumed.",
    "outcomes": "Large research environment and broad career options; salary and placement claims in the old file were unsupported.",
    "sources": [
      "https://www.ucl.ac.uk/study/prospective-students/undergraduate/courses/physics-bsc"
    ]
  },
  {
    "id": "university-of-warwick",
    "university": "University of Warwick",
    "country": "United Kingdom",
    "degrees": "Mechanical Engineering BEng; Physics BSc; Data Science BSc",
    "fit": "Physics is a near-fit at 38; Engineering and Data Science are upper-end or reach",
    "ib": "Mechanical Engineering typical offer 38. Physics typical 38 with 6 in HL Mathematics AA and Physics; contextual typical offer 36 with those subjects/grades only if eligible. Data Science typical 39 with HL Mathematics AA 7; 38 requires HL6 plus STEP/TMUA/AEA. No test-free 36–38 route for the standard Data Science offer.",
    "test": "Mechanical Engineering and Physics pages list no extra test. Data Science at 38 needs STEP, TMUA or AEA; at 39/HL7 no additional test is listed.",
    "teaching": "English. Physics is mathematically strong but includes experimental learning.",
    "cost": "UK international tuition and Coventry living costs need programme-specific 2027 confirmation; do not carry forward old estimates.",
    "aid": "Competitive international scholarships may be available; confirm cycle eligibility and value before budgeting.",
    "outcomes": "Engineering and Data Science have clearer applied job routes; Physics research usually needs postgraduate study. No course-specific salary guarantee.",
    "sources": [
      "https://warwick.ac.uk/study/undergraduate/courses/beng-mechanical-engineering/",
      "https://warwick.ac.uk/study/undergraduate/courses/bsc-physics/",
      "https://warwick.ac.uk/study/undergraduate/courses/bsc-data-science/"
    ]
  },
  {
    "id": "university-of-manchester",
    "university": "University of Manchester",
    "country": "United Kingdom",
    "degrees": "Mechanical Engineering BEng; Physics BSc; Physics with Theoretical Physics",
    "fit": "Upper-end fit for Engineering/Physics at 38; 36–37 below standard offer",
    "ib": "Mechanical Engineering 2027: 38 overall with 7,7,6 at HL, including Mathematics and Physics. Physics 2027 course page lists a high typical offer; verify exact subject grades for the chosen route.",
    "test": "No additional test listed for the cited Mechanical Engineering IB route. Admissions interview/test may apply only to other qualifications or circumstances.",
    "teaching": "English. Physics has a theoretical-physics route, but expect experimental/laboratory requirements.",
    "cost": "Manchester international tuition is course-specific; verify the 2027 fee and living estimate before comparing full-degree cost.",
    "aid": "Global Futures and other awards are competitive and not guaranteed.",
    "outcomes": "Applied engineering course with project work and employer-facing activities. Course-specific outcomes are not a promise of a job.",
    "sources": [
      "https://www.manchester.ac.uk/study/undergraduate/courses/2027/03389/beng-mechanical-engineering/",
      "https://www.manchester.ac.uk/study/undergraduate/courses/2027/00638/bsc-physics/"
    ]
  },
  {
    "id": "university-of-bristol",
    "university": "University of Bristol",
    "country": "United Kingdom",
    "degrees": "Mechanical Engineering BEng; Physics with Computing BSc; Data Science BSc",
    "fit": "Engineering and Data Science are stretch/upper-end at 36–38; computational Physics is a strong subject-fit to explore",
    "ib": "Mechanical Engineering 2027: 38 overall, 18 HL points including 7 and 6 in Mathematics and a relevant science. Data Science 2027: 38 overall, 18 HL including HL Mathematics 7 and 6 in another mathematics-related subject. Confirm the exact Physics with Computing offer on the chosen course page.",
    "test": "No mandatory admissions test listed for the cited IB routes; course-specific selection may still be competitive.",
    "teaching": "English. Physics with Computing combines physics, programming, machine learning and data science; Physics degrees include practical/lab work.",
    "cost": "Bristol 2027 international fees and Bristol living costs should be checked per course. Old imported cost ranges are unverified.",
    "aid": "Think Big awards are competitive; assume no scholarship in the base budget.",
    "outcomes": "Physics with Computing is a useful bridge toward computational work; engineering placement options are course-dependent. No reliable comparable salary figure found.",
    "sources": [
      "https://www.bristol.ac.uk/study/undergraduate/2027/mechanical-engineering/beng-mechanical-engineering/",
      "https://www.bristol.ac.uk/study/undergraduate/2027/physics-computing/bsc-physics-with-computing/",
      "https://www.bristol.ac.uk/study/undergraduate/2027/maths/bsc-data-science/"
    ]
  },
  {
    "id": "university-of-bath",
    "university": "University of Bath",
    "country": "United Kingdom",
    "degrees": "Mechanical Engineering BEng; Physics with Theoretical Physics BSc",
    "fit": "Best UK published-score fit in this list at 36, subject to HL grades and selection",
    "ib": "Mechanical Engineering BEng 2027: 36 overall and 6,6,6 or 7,6,5 at HL, including 6 in HL Mathematics and Physics. Theoretical Physics BSc: 36 overall and 7,6,6 at HL including Physics and HL Mathematics.",
    "test": "No extra admissions test listed for the direct IB route.",
    "teaching": "English. Theoretical Physics emphasizes modelling/computing, but remains a Physics degree with practical/laboratory components.",
    "cost": "Course-specific 2027 international fees plus Bath living/placement-year costs; recheck official finance page. Old totals not verified.",
    "aid": "Scholarships are competitive and not included in the base-cost plan.",
    "outcomes": "Strong placement orientation in engineering and a theoretical pathway in Physics. A placement is not an employment guarantee.",
    "sources": [
      "https://www.bath.ac.uk/courses/undergraduate-2027/mechanical-engineering/beng-mechanical-engineering/",
      "https://www.bath.ac.uk/courses/undergraduate-2027/physics/bsc-physics-with-theoretical-physics/"
    ]
  },
  {
    "id": "university-of-toronto",
    "university": "University of Toronto",
    "country": "Canada",
    "degrees": "Engineering BASc; Physics BSc; Computer Science/Data Science route",
    "fit": "Reach/competitive for Engineering at 36–38; do not translate the IB total into a probability",
    "ib": "Engineering publishes prerequisite and minimum guidance rather than a guaranteed offer score; Mathematics, Physics and Chemistry preparation matters. A 36–38 total is not enough to infer admission.",
    "test": "Engineering Online Student Profile required; this is a supplemental application, not a standardized entrance exam. No SAT/JEE/BITSAT required for IB route in the cited guidance.",
    "teaching": "English. Co-op/Professional Experience Year availability depends on program and placement; a job placement is not guaranteed.",
    "cost": "Official Engineering finance page currently shows 2025/26 international tuition CAD 70,060, incidental fees CAD 2,203.84 and UHIP CAD 792; 2026/27 figures are subject to change. Residence/meal plan is CAD 13,645–37,848 and books CAD 1,500–2,000+; 2027 cost is not confirmed.",
    "aid": "International awards exist but are highly competitive; do not include in base budget.",
    "outcomes": "PEY can provide work experience, improving practical readiness. PGWP eligibility is conditional, not automatic.",
    "sources": [
      "https://discover.engineering.utoronto.ca/how-to-apply/outofcanada/",
      "https://discover.engineering.utoronto.ca/finances/",
      "https://www.artsci.utoronto.ca/future/ready-apply/admission-categories/international"
    ]
  },
  {
    "id": "university-of-british-columbia",
    "university": "University of British Columbia",
    "country": "Canada",
    "degrees": "Applied Science Engineering; Physics BSc; Statistics/Data Science route",
    "fit": "Competitive; 36–38 is plausible academically but not a reliable admissions forecast",
    "ib": "No guaranteed IB cutoff for Applied Science; required subjects include Mathematics, Chemistry and Physics. Personal profile and full academic record matter.",
    "test": "Personal Profile required; not a standardized entrance exam. No SAT/JEE/BITSAT listed as required for IB applicants.",
    "teaching": "English. Co-op options are competitive and placements are not guaranteed.",
    "cost": "International Applied Science tuition CAD 66,199.66 for 2026/27; living costs vary. Update to 2027/28 when published.",
    "aid": "International Scholars awards are selective; no award assumed.",
    "outcomes": "Co-op can support practical experience. PGWP remains subject to federal rules and future policy.",
    "sources": [
      "https://you.ubc.ca/ubc_programs/engineering/",
      "https://you.ubc.ca/financial-planning/tuition-fees/",
      "https://students.ubc.ca/ubc-life/campus-community/co-op/"
    ]
  },
  {
    "id": "university-of-waterloo",
    "university": "University of Waterloo",
    "country": "Canada",
    "degrees": "Engineering BASc; Engineering Physics/Physics; Data Science BMath",
    "fit": "Reach/competitive for Engineering; Data Science is another competitive route",
    "ib": "Engineering IB minimum in current admissions guidance: six courses, minimum 4 each and a minimum total 31 excluding bonus points; this is eligibility, not a competitive cutoff. Prerequisites and individual course profile matter.",
    "test": "Engineering AIF and online interview are required supplemental steps; neither is a standardized entrance exam. No SAT/JEE/BITSAT needed for IB route.",
    "teaching": "English. Co-op is a major feature but work terms are not guaranteed; international students must meet work authorization rules.",
    "cost": "Engineering international tuition estimate about CAD 75,000 per study year for 2026 entrant; co-op terms differ and fees/living are additional.",
    "aid": "Entrance awards exist but are limited/competitive; co-op earnings are not guaranteed in advance.",
    "outcomes": "Structured co-op offers the clearest Canadian practical experience in the original list if placements are secured.",
    "sources": [
      "https://uwaterloo.ca/engineering/future-students/applying/admission-requirements",
      "https://uwaterloo.ca/future-students/financing/tuition",
      "https://uwaterloo.ca/co-operative-education/"
    ]
  },
  {
    "id": "mcmaster-university",
    "university": "McMaster University",
    "country": "Canada",
    "degrees": "Engineering BEng; Physics BSc; Data Science BSc",
    "fit": "Competitive target/upper-end; requirements differ by exact program and cycle",
    "ib": "Applicants must meet course prerequisites; IB total alone does not predict admission. Engineering applicants should verify current 2027 IB and subject requirements.",
    "test": "Engineering supplemental application with written/video responses; this is an application assessment, not a standardized entrance test. No SAT/JEE/BITSAT required for the IB route found.",
    "teaching": "English. Engineering has common first-year structure; co-op/internship participation depends on selection and placement.",
    "cost": "Use McMaster's 2026/27 international cost estimator for a course-specific total; estimates change by program and residence choice.",
    "aid": "International scholarships are limited; do not assume aid.",
    "outcomes": "Engineering co-op is helpful if placed; physics and data-science paths need projects/internships to demonstrate work-ready skills.",
    "sources": [
      "https://future.mcmaster.ca/apply/requirements/",
      "https://future.mcmaster.ca/supplementary-applications/",
      "https://registrar.mcmaster.ca/fees/undergraduate/"
    ]
  },
  {
    "id": "queens-university",
    "university": "Queen's University",
    "country": "Canada",
    "degrees": "Engineering BASc; Physics BSc; Computing/Data Analytics route",
    "fit": "Possible academic fit at 36–38; admission remains program- and applicant-dependent",
    "ib": "Queen's general IB policy lists 28 points excluding bonus, six subjects with at least three HL and required subjects; this is a minimum, not an admission guarantee.",
    "test": "No standardized entrance test shown for the cited IB route. Confirm any current supplementary program form.",
    "teaching": "English. Four-year degree with optional work-integrated learning routes depending on program.",
    "cost": "2026/27 Engineering tuition, required fees and UHIP total about CAD 61,867.57; residence/food/books extra.",
    "aid": "International awards may be available but are competitive; not included in base budget.",
    "outcomes": "Reasonable cost relative to other Canadian engineering choices in this set; employment depends on experience and post-study status.",
    "sources": [
      "https://www.queensu.ca/admission/applying/admission-requirements/international-baccalaureat",
      "https://www.queensu.ca/registrar/tuition-fees/undergraduate",
      "https://www.queensu.ca/registrar/tuition-fees/expenses-budgets"
    ]
  },
  {
    "id": "western-university",
    "university": "Western University",
    "country": "Canada",
    "degrees": "Engineering BESc; Physics BSc; Data Science BSc",
    "fit": "Possible/competitive academic fit; 36–38 alone cannot predict an offer",
    "ib": "Check current Western IB course prerequisites and program-specific competitive averages; total points are not a published admission probability.",
    "test": "No standardized test requirement identified for the direct IB route; verify any program-specific supplemental materials.",
    "teaching": "English. Engineering internship/co-op availability varies by program and is not guaranteed.",
    "cost": "2026/27 published international Engineering tuition/fees around CAD 67,384; current page says draft/subject to change. Living extra.",
    "aid": "Scholarships are competitive and not assumed.",
    "outcomes": "Physics/Data Science require practical projects or further study for stronger first-job pathways; no course-specific salary claim retained.",
    "sources": [
      "https://welcome.uwo.ca/next-steps/requirements/international.html",
      "https://registrar.uwo.ca/student_finances/fees_refunds/fees_refunds.html"
    ]
  },
  {
    "id": "national-university-of-singapore-nus",
    "university": "National University of Singapore (NUS)",
    "country": "Singapore",
    "degrees": "Engineering; Physics; Data Science and Analytics",
    "fit": "Highly competitive reach at 36–38; a fixed IB cutoff is not published",
    "ib": "IB applicants are assessed on subject prerequisites and grades; admission is competitive, with no guaranteed score band that predicts an offer.",
    "test": "No general additional written admissions exam identified for standard IB route; check course-specific/selection requirements. Do not confuse the MOE grant with an entrance waiver.",
    "teaching": "English. Singapore work experience and graduate job access depend on future work pass rules.",
    "cost": "For 2026/27, non-ASEAN international tuition with MOE Tuition Grant is about S$21,400/year for Engineering/Science; without grant, fees are higher. Grant has a 3-year work bond with a Singapore entity.",
    "aid": "MOE Tuition Grant is a subsidy with a service obligation, not a scholarship; separate awards are competitive.",
    "outcomes": "Strong STEM options, but only choose subsidized route if the work bond fits family plans and the current terms.",
    "sources": [
      "https://nus.edu.sg/oam/apply-to-nus/international-qualifications/international-baccalaureate",
      "https://nus.edu.sg/registrar/administrative-policies-procedures/tuition-fees/tuition-fees",
      "https://www.moe.gov.sg/financial-matters/tuition-grant-scheme/bond-obligation"
    ]
  },
  {
    "id": "nanyang-technological-university-ntu",
    "university": "Nanyang Technological University (NTU)",
    "country": "Singapore",
    "degrees": "Engineering; Physics/Applied Physics; Data Science and Artificial Intelligence",
    "fit": "Highly competitive reach at 36–38; no single IB cutoff guarantees admission",
    "ib": "Published subject prerequisites apply; competitive selection varies by course and applicant pool.",
    "test": "No general extra standardized exam identified for IB admissions; check special-programme requirements.",
    "teaching": "English. International graduates' employment depends on hiring and Singapore work authorization.",
    "cost": "2026/27 non-ASEAN tuition with MOE grant about S$21,400/year for most listed STEM routes; no-grant rate is much higher. Grant brings a 3-year employment bond in Singapore.",
    "aid": "MOE grant has a bond; scholarships are competitive and may add separate conditions.",
    "outcomes": "Strong applied STEM; work bond and future job/pass conditions should be treated as part of total ROI.",
    "sources": [
      "https://www.ntu.edu.sg/admissions/undergraduate/admission-guide/international-qualifications/ib-diploma",
      "https://www.ntu.edu.sg/admissions/undergraduate/financial-matters/tuition-fees",
      "https://www.moe.gov.sg/financial-matters/tuition-grant-scheme/bond-obligation"
    ]
  },
  {
    "id": "technical-university-of-munich-tum",
    "university": "Technical University of Munich (TUM)",
    "country": "Germany",
    "degrees": "Mechanical Engineering BSc (German); Physics/Data Science options are course- and language-specific",
    "fit": "Conditional on German language and subject recognition; not a direct English-language match for Mechanical Engineering",
    "ib": "IB recognition and subject combination need a preliminary check through the official recognition route; no safe simple total-score prediction.",
    "test": "Aptitude assessment for Mechanical Engineering; uni-assist/VPD and other document checks apply. German proficiency required for the German-taught course.",
    "teaching": "Mechanical Engineering is German-taught. Strong science/engineering ecosystem but workplace language matters for jobs.",
    "cost": "Third-country tuition currently €3,000/semester at TUM for this programme, plus student fees and Munich living costs. Verify fee exemptions and future rates.",
    "aid": "Scholarships are limited; high living costs make aid uncertain.",
    "outcomes": "Germany offers up to 18 months after graduation to seek qualified work subject to permit rules; German language improves job prospects.",
    "sources": [
      "https://www.tum.de/en/studies/degree-programs/detail/mechanical-engineering-bachelor-of-science-bsc",
      "https://www.tum.de/en/studies/fees/tuition",
      "https://www.make-it-in-germany.com/en/staying-in-germany-after-studies"
    ]
  },
  {
    "id": "karlsruhe-institute-of-technology-kit-carl-benz-school",
    "university": "Karlsruhe Institute of Technology (KIT) – Carl Benz School",
    "country": "Germany",
    "degrees": "International Mechanical Engineering BSc",
    "fit": "English-language route exists, but fails the no-extra-test preference",
    "ib": "IB recognition must be checked; programme is limited capacity and application requirements are separate from score alone.",
    "test": "English Mechanical Engineering International route requires one accepted aptitude certificate (SAT/ACT/TestAS); an additional KIT assessment may apply. This is a clear mismatch with IB-only preference.",
    "teaching": "English in the international programme. Confirm language/placement details and exact degree award/campus arrangements.",
    "cost": "Non-EU tuition applies in Baden-Württemberg; add programme and living costs. Recheck current KIT fee schedule instead of assuming public means tuition-free.",
    "aid": "Scholarships/aid need individual confirmation; do not count on a waiver.",
    "outcomes": "Engineering internships and industry links may help, but cannot offset the admissions-test mismatch by themselves.",
    "sources": [
      "https://www.carlbenzschool.kit.edu/mechanical-engineering-international.php",
      "https://www.mach.kit.edu/english/4714.php",
      "https://www.intl.kit.edu/guests/12591.php",
      "https://www.mach.kit.edu/english/4669.php"
    ]
  },
  {
    "id": "rwth-aachen-university",
    "university": "RWTH Aachen University",
    "country": "Germany",
    "degrees": "Mechanical Engineering BSc; Physics BSc",
    "fit": "Conditional on German fluency and IB eligibility; public tuition does not mean zero cost",
    "ib": "Check the exact IB recognition, subject prerequisites and any Studienkolleg requirement through uni-assist/official international admissions.",
    "test": "No general JEE/SAT-style test identified for these routes, but aptitude/qualification checks and possible preparatory study may apply.",
    "teaching": "German-taught bachelor's routes. German language is a major study and employment gate.",
    "cost": "No conventional tuition for many standard programmes, but semester contribution, health insurance and living funds are required; exceptions must be checked.",
    "aid": "Limited scholarships; plan funding without assumed award.",
    "outcomes": "Germany post-study job-search residence up to 18 months is current policy for eligible graduates; German ability matters for employment.",
    "sources": [
      "https://www.ika.rwth-aachen.de/en/studies/study-programs/mechanical-engineering-bsc.html",
      "https://www.daad.de/en/studying-in-germany/requirements/admission-database/",
      "https://www.make-it-in-germany.com/en/staying-in-germany-after-studies"
    ]
  },
  {
    "id": "tu-dresden",
    "university": "TU Dresden",
    "country": "Germany",
    "degrees": "Physics BSc; engineering/science programmes vary by subject and language",
    "fit": "Conditional on German-language level and confirmed programme availability",
    "ib": "Check exact subject recognition, IB Diploma validity and subject-specific prerequisites; old file's direct-entry claim was too simple.",
    "test": "No specific competitive test verified; qualification recognition/possible preparatory route must be confirmed.",
    "teaching": "Physics bachelor's is German-taught. Confirm each course's teaching language before treating it as an English option.",
    "cost": "Public tuition may be low, but semester contribution, insurance and living costs remain; do not use the old blocked-account figure as full cost.",
    "aid": "Scholarships are competitive and not guaranteed.",
    "outcomes": "Germany's graduate job-search period can be useful if the language and role match are strong.",
    "sources": [
      "https://tu-dresden.de/studium/vor-dem-studium/studienangebot/sins/sins_studiengang?autoid=327&set_language=en",
      "https://tu-dresden.de/mn/physik/studium/studiengaenge/bachelor-physik",
      "https://www.make-it-in-germany.com/en/staying-in-germany-after-studies"
    ]
  },
  {
    "id": "ashoka-university",
    "university": "Ashoka University",
    "country": "India",
    "degrees": "BSc (Hons) Physics; Computer Science/AI options and Data Science minor",
    "fit": "Academically worth considering; no IB-only admission because mandatory university assessments apply",
    "ib": "IB Diploma/other IB routes are accepted; no single cutoff guarantees admission.",
    "test": "Mandatory Ashoka Aptitude Assessment or Ashoka Mathematics Challenge plus On-the-Spot Essay and interview. No JEE/CUET is required by the listed international route, but it is not test-free.",
    "teaching": "English-medium liberal arts/sciences. Physics includes lab and broad curriculum; theoretical interest can be paired with computing.",
    "cost": "Residential university; verify current 2027 tuition, residence and annual increases. Do not use the old ₹12.7 lakh total without rechecking.",
    "aid": "Need-based/merit aid exists but depends on offer and aid assessment; do not assume full funding.",
    "outcomes": "Strong for broad study and research preparation; a Physics research career normally needs postgraduate study. Data Science minor is not the same as standalone DS degree.",
    "sources": [
      "https://application.ashoka.edu.in/undergraduate-programmes-b-a-b-sc-2025-intake",
      "https://www.ashoka.edu.in/undergraduate-programme-holistic-admissions-and-process/",
      "https://www.ashoka.edu.in/undergraduate-programme/"
    ]
  },
  {
    "id": "shiv-nadar-institution-of-eminence",
    "university": "Shiv Nadar Institution of Eminence (SNU)",
    "country": "India",
    "degrees": "BTech Mechanical Engineering; BSc (Research) Physics; BS Computer Science",
    "fit": "Strong subject options but poor IB-only fit under current published admissions route",
    "ib": "IB eligibility is published, but score eligibility does not waive the entrance requirements.",
    "test": "SNUSAT applies to UG routes; BTech also requires APT in Mathematics and Physics unless applying through another accepted route. No 32+ IB waiver found; old claim was incorrect.",
    "teaching": "English. BTech includes labs/projects; Physics is a research degree.",
    "cost": "2026 fee examples: BTech Mechanical ₹4.25 lakh tuition + ₹2.435 lakh residence; BSc Physics ₹4 lakh + ₹2.435 lakh. Annual increases up to 8% stated; 2027 fees pending.",
    "aid": "Merit awards use specified marks/test criteria; 2027 eligibility should be checked. Do not assume scholarship.",
    "outcomes": "Potentially lower cost than overseas options, but its required test path conflicts with the stated application preference.",
    "sources": [
      "https://ugapplications.snu.edu.in/",
      "https://snu.edu.in/site/assets/files/24802/shivnadaruniversity_delhincr_ugbrochure_26_27.pdf"
    ]
  },
  {
    "id": "plaksha-university",
    "university": "Plaksha University",
    "country": "India",
    "degrees": "BTech Robotics & Autonomous Systems; AI/ML; Data Science, Economics & Business",
    "fit": "Best India option in this shortlist for a board-score route, subject to affordability and holistic selection",
    "ib": "IB Diploma is accepted. Published policy allows Class 12/equivalent board score as the qualifying score; Mathematics prerequisites matter for most majors. Meeting eligibility does not ensure an offer.",
    "test": "JEE/SAT/ACT are alternative scores; board score can satisfy score requirement. Check the 2027 application process for any interview/assessment step. This can be a no-national-exam route, not an admission guarantee.",
    "teaching": "English. Interdisciplinary, project-led technology curriculum; check major map and physics/research depth.",
    "cost": "2026 BTech tuition ₹8.4 lakh/year; add hostel ₹1.55 lakh and meals ₹0.72 lakh/year, plus one-time/other charges and annual revisions.",
    "aid": "Need-based aid and merit scholarships exist; award amounts vary and 100% aid is not a baseline assumption.",
    "outcomes": "Technology degrees provide a direct portfolio route, but the university is young and public comparable graduate outcome data are limited.",
    "sources": [
      "https://resources.plaksha.edu.in/media/originals/Undergraduate_Admissions_Policy.pdf",
      "https://plaksha.edu.in/scholarships",
      "https://plaksha.edu.in/programs/undergraduate/pre-registration"
    ]
  },
  {
    "id": "flame-university",
    "university": "FLAME University",
    "country": "India",
    "degrees": "BSc Physics; Data Science/Computer Science options",
    "fit": "Not IB-only in current admissions route; evaluate only if willing to take FEAT",
    "ib": "IB Diploma is accepted; no published fixed cutoff guarantees admission.",
    "test": "Current 2027 process requires FEAT unless submitting valid SAT/ACT; also essay and interview. JEE/CUET may be accepted routes under some policies, but are not needed if taking FEAT.",
    "teaching": "English, residential and broad curriculum. Physics includes lab/practical work.",
    "cost": "2026 cohort published annual residential cost about ₹11.45 lakh (tuition, lodging/boarding and other fee); expect annual increases. Confirm 2027 schedule.",
    "aid": "Merit and need-based aid exists; not guaranteed and should not be deducted from base cost.",
    "outcomes": "Generalist education can build communication skills; verify major-specific placement data and internships before assuming immediate Physics employment.",
    "sources": [
      "https://2027.flame.edu.in/admissions/ug/",
      "https://www.flame.edu.in/admissions/ug/minimum-eligibility",
      "https://2026.flame.edu.in/admissions/ug/fees"
    ]
  },
  {
    "id": "trinity-college-dublin",
    "university": "Trinity College Dublin",
    "country": "Ireland",
    "degrees": "Engineering; Theoretical Physics; Computer Science/Statistics/Data Science pathways",
    "fit": "Good subject-level fit if HL requirements are met; 36–38 is not an offer probability",
    "ib": "2027 prospectus course requirements: Engineering HL5 Mathematics; Theoretical Physics HL6 Mathematics and HL6 Physics. International point conversion/selection is course- and applicant-specific.",
    "test": "No separate course test identified for these direct IB routes; check programme-specific requirements and direct application deadlines.",
    "teaching": "English. Theoretical Physics has mathematical focus, but Physics course still has experimental/lab work.",
    "cost": "2027/28 non-EU first-year tuition for Physics/Theoretical Physics/Science listed at €30,450; Engineering may differ. Dublin living costs are extra.",
    "aid": "International scholarships are competitive and not assumed.",
    "outcomes": "Research-rich option; bachelor-level employability depends on technical experience, while research careers commonly need postgraduate study. Ireland Level 8 graduates currently may get 12 months under Stamp 1G, subject to eligibility.",
    "sources": [
      "https://www.tcd.ie/study/apply/admission-requirements/undergraduate/",
      "https://www.tcd.ie/courses/undergraduate/fees/",
      "https://www.tcd.ie/courses/undergraduate/courses/engineering/",
      "https://www.tcd.ie/study/assets/PDF/Trinity-Undergraduate-Prospectus-2027.pdf"
    ]
  },
  {
    "id": "university-college-dublin",
    "university": "University College Dublin (UCD)",
    "country": "Ireland",
    "degrees": "Engineering; Physics; Computer Science with Data Science & AI",
    "fit": "Promising breadth; confirm 2027 IB equivalence, prerequisites, fees and direct international route",
    "ib": "2026 international prospectus shows IB 33 as a general entry point for Science/CS; this is not a 2027 course-level guarantee. HL Mathematics prerequisites differ by programme.",
    "test": "No standardized admissions exam identified for direct IB entry on the cited general route; confirm exact 2027 course page.",
    "teaching": "English. Dublin housing is a major part of cost; verify placement options on each course.",
    "cost": "2027 tuition not fully verified here. UCD's 2026 living-cost guideline is about €2,318/month; use as a planning estimate, not a quote.",
    "aid": "UCD scholarships are competitive; don't assume an award.",
    "outcomes": "Computer Science/Data Science and Engineering have more direct first-job routes than theoretical Physics; no course-level salary guarantee retained.",
    "sources": [
      "https://www.ucd.ie/global/t4media/UCD%20International%20Prospectus%202026.pdf",
      "https://hub.ucd.ie/usis/%21W_HU_MENU.P_PUBLISH?AUDIENCE=Int&MAJR=SAS3&p_tag=COURSE"
    ]
  },
  {
    "id": "university-college-cork",
    "university": "University College Cork (UCC)",
    "country": "Ireland",
    "degrees": "Engineering; Physics and Astrophysics; Data Science and Artificial Intelligence",
    "fit": "Strongest verified Ireland match across all three degree interests at 36–38, subject to prerequisites and capacity",
    "ib": "Published 2026–27 IB minimum points: Engineering 31, Data Science & Analytics 31, Physics and Astrophysics 36. These are minima/eligibility, not guaranteed offers; 2027–28 course scoring still needs confirmation.",
    "test": "No separate standardized test identified for these IB routes; apply directly as international non-EU and check any course-specific requirement.",
    "teaching": "English. Physics includes practical/lab work; Data Science & AI is a direct undergraduate degree.",
    "cost": "2027/28 international annual fee €28,314 for Engineering, Physics and Data Science & AI.",
    "aid": "2026/27 SEFS scholarship listed at €2,000/year for eligible non-EU students in Engineering/Physics/Data Science; 2027/28 continuation not verified, so budget without it.",
    "outcomes": "Balanced cost/programme fit in Ireland, but compare housing, and do not assume one-year Stamp 1G yields a job.",
    "sources": [
      "https://www.ucc.ie/en/media/studyatucc/international/documentation/undergraduatenon-eustudents/UGMinimumIBPoints2026-2027WebsiteVersion.pdf",
      "https://www.ucc.ie/en/financeoffice/fees/schedules/internationalundergraduatefees202728/",
      "https://www.ucc.ie/en/scholarships/internationaltable/sefsinternatugsch/",
      "https://www.ucc.ie/en/international/studyatucc/undergraduateprogrammes/"
    ]
  },
  {
    "id": "university-of-galway",
    "university": "University of Galway",
    "country": "Ireland",
    "degrees": "Engineering; Physics; Computer Science & IT (adjacent to Data Science)",
    "fit": "Good potential fit for Engineering/Physics; direct undergraduate Data Science option not verified",
    "ib": "Check exact 2027 entry requirements for non-EU IB applicants and each course; do not infer admission chance from minimum entry.",
    "test": "No standardized direct-IB test identified; verify application route and any course-specific requirements.",
    "teaching": "English. Physics and Engineering bachelor programmes include practical work.",
    "cost": "2027/28 non-EU fee €29,550/year for Physics and Electronic & Computer Engineering; confirm the chosen course fee.",
    "aid": "Global Galway scholarships vary; competitive/partial reductions only, not assumed.",
    "outcomes": "Engineering/Physics choices are clear; computer science is an adjacent route, not a verified Data Science degree. Level 8 Irish graduates currently may get 12 months Stamp 1G if eligible.",
    "sources": [
      "https://eee.universityofgalway.ie/science-engineering/school-of-natural-sciences/undergraduatecourses/physics-with-options.html",
      "https://universityofgalway.ie/courses/fees-and-funding/fees.html",
      "https://www.universityofgalway.ie/global-galway/globalscholarships/collegeofscienceandengineeringglobalscholarships/"
    ]
  }
];
