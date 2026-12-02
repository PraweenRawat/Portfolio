import type { PortfolioData } from '../types/portfolio';

/**
 * CENTRALIZED PORTFOLIO DATA
 * ---------------------------------------------------------------------------
 * Edit this file ONLY to update your real profile, verified projects,
 * education, certifications, links, and local image/resume paths.
 *
 * Guidelines:
 * - Set `status: 'completed'` once a project is verified and ready to showcase.
 * - Use `status: 'in-progress'` for active builds and `status: 'placeholder'`
 *   for unpopulated template slots.
 * - Leave URLs, dates, or images as `null` until verified documentation or
 *   local assets in `public/assets/` are supplied.
 */
export const portfolioData: PortfolioData = {
  profile: {
    name: 'Praween Singh Rawat',
    initials: 'PSR',
    roleHeadline: 'DATA SCIENCE & MACHINE LEARNING',
    subRole: 'MCA Student | Data Science & Machine Learning',
    secondaryFocus: 'Data Analytics · Business Intelligence · Statistical Analysis',
    locationLabel: 'Bengaluru, Karnataka, India',
    timezone: 'Asia/Kolkata',
    availability: 'Open to Data Analytics & Data Science Internships',
    tagline:
      'MCA Data Science student focused on turning raw data into clear, actionable insights with Python, SQL, Power BI, Excel, Pandas, and NumPy—open to Data Analyst, Data Analytics, and Data Science internships.',
    aboutIntro:
      'MCA Data Science student focused on turning raw data into clear, actionable insights. I work with Python, SQL, Power BI, Excel, Pandas, and NumPy—building end-to-end analytics and machine learning skills through hands-on datasets and applied projects. Open to Data Analyst, Data Analytics, and Data Science internships.',
    email: 'praweensrawat45@gmail.com',
    emailPlaceholderLabel: '[Configure Email in src/data/portfolioData.ts]',
    githubUrl: 'https://github.com/PraweenRawat',
    linkedinUrl: 'https://www.linkedin.com/in/praween-rawat',
    kaggleOrScholarUrl: null,
    resumePdfPath: null,
    portraitImage: './assets/images/portrait.jpg',
  },

  rotatingFocusDisciplines: [
    'Data Analytics',
    'Business Intelligence',
    'Statistical Analysis',
    'Machine Learning',
  ],

  projects: [
    {
      id: 'ev-charging-demand',
      index: '01',
      title: 'EV Charging Demand Prediction & Analytics',
      subtitle: 'End-to-End ML Pipeline · Chronological Leakage-Free Regression & FastAPI',
      domain: 'Forecasting / Tabular · Scikit-learn + FastAPI',
      domainFamily: 'forecasting-tabular',
      status: 'completed',
      statusLabel: 'Completed',
      headlineMetric: 'MAE 10.03 kWh · RMSE 13.21 kWh · 72,422 Sessions',
      datasetScale: '72,856 Raw → 72,422 Cleaned EV Sessions · 14 Locations',
      summary:
        'Full-stack machine learning application analyzing commercial EV charging patterns across 72,422 cleaned sessions and predicting session-level energy demand (kWh) via a leakage-free Random Forest pipeline served over FastAPI and React.',
      pipeline: [
        'CSV Cleaning (72,422 Rows)',
        'Chronological Split',
        'ColumnTransformer + RF',
        'FastAPI + React/Recharts',
      ],
      tags: ['Python', 'Pandas', 'Scikit-learn', 'FastAPI', 'React'],
      problemStatement:
        'Forecast commercial EV charging energy consumption (Demand in kWh) strictly from session-start temporal and station context, while surfacing peak operational hours and location demand patterns.',
      datasetNotes:
        'Cleaned 72,856 raw charging records to 72,422 sessions (removing 17 negative durations, 404 zero-duration sessions, and 13 exact duplicates) across 14 locations, 2,116 chargers, and 2,335 users. Applied chronological split: Train (up to Jul 16, 2022) · Validation (Jul 17 – Aug 13, 2022) · Test (Aug 14 – Sep 30, 2022).',
      methodologyNotes: [
        'Enforced strict target-leakage prevention by excluding Duration, EndDatetime, EndDay, UserID, and ChargerID so inference uses only session-start features (hour, day_of_week, month, is_weekend, ChargerType, ChargerCompany, Location).',
        'Built a scikit-learn Pipeline with ColumnTransformer (OneHotEncoder for Location, numeric passthrough) and compared Linear Regression, Decision Tree Regressor, and Random Forest Regressor on the untouched validation split.',
        'Deployed the serialized RandomForestRegressor pipeline behind FastAPI (/api/predict, /api/analytics/*) with Pydantic validation and a React + Tailwind CSS v4 + Recharts frontend.',
      ],
      validationAndMetrics: [
        'Validation MAE comparison: Linear Regression (10.5485 kWh) vs Decision Tree (10.1315 kWh) vs Random Forest (9.9815 kWh, RMSE 13.1248, R² 0.1361).',
        'Final chronological Test Set evaluation (RandomForestRegressor): MAE = 10.0264 kWh, RMSE = 13.2055 kWh, R² = 0.0747.',
        'Historical Peak Analytics: 18:00 peak total demand (119,276.41 kWh across 6,469 sessions); Sunday highest avg session demand (17.91 kWh).',
      ],
      limitationsAndTradeoffs: [
        'Low R² (0.0747) reflects that most session-level energy variance depends on unobserved vehicle battery State-of-Charge (SoC) and planned travel distance rather than station/time context alone.',
        'No external weather or holiday covariates included in this baseline pipeline.',
      ],
      coverImage: null,
      visualVariant: 'forecast',
      repoUrl: 'https://github.com/PraweenRawat/ADST_FINAL_PROJECT',
      liveUrl: null,
      bentoSpan: 'wide',
    },
    {
      id: 'stocklink-fft-capstone',
      index: '02',
      title: 'StockLink — Hyperlocal B2B Wholesale & Stock Platform',
      subtitle: 'Live Vercel Deployment · Price Discovery Matrix, Tiered MOQ & Split-Cart',
      domain: 'Data Eng & BI · React + Vite SPA',
      domainFamily: 'data-eng-bi',
      status: 'completed',
      statusLabel: 'Live on Vercel',
      headlineMetric: 'Live Vercel App · Interactive Client-Side Demo',
      datasetScale: 'Sample Retail Matrix (5 SKUs) · Wholesaler Panel (6 SKUs)',
      summary:
        'Deployed B2B hyperlocal wholesale procurement and live inventory interface enabling local retailers to compare mandi benchmarks against supplier rates, filter SKU stock in real time, and simulate tiered MOQ workflows.',
      pipeline: ['Pin-Code Discovery', 'Live Price Matrix', 'Tiered MOQ Slabs', 'Split-Cart & Onboarding'],
      tags: ['React', 'Vite', 'Inventory Matrix', 'Vercel'],
      problemStatement:
        'Local Kirana and retail buyers face opaque daily mandi wholesale pricing, fragmented supplier quotes, and stock mismatches when sourcing bulk commodities.',
      datasetNotes:
        'Operates on structured client-side sample data modeling APMC market commodities (5 retail matrix SKUs with Mandi Base vs StockLink rates) and a 6-SKU wholesaler inventory control table with stock thresholds and tiered quantity slabs.',
      methodologyNotes: [
        'Implemented real-time commodity search filtering and split-cart drawer updates across sample regional wholesalers.',
        'Built a Wholesaler Inventory Control view displaying stock-health alerts (Optimal, Low Stock, Critical Alert) and volume-based tiered pricing slabs.',
        'Added interactive 4-step workflow simulators for both Retailer and Wholesaler personas alongside /login demo pre-fill and multi-section onboarding wizards.',
      ],
      validationAndMetrics: [
        'Verified live Vercel deployment across landing sections, commodity table filtering, split-cart item additions, workflow step simulation, /login, /retailer/onboarding, and /wholesaler/onboarding.',
        'All displayed KPI figures and stock counts run as a client-side sample/mock demonstration rather than live production transaction data.',
      ],
      limitationsAndTradeoffs: [
        'Live Vercel deployment currently operates as a client-side sample/mock SPA demo without live database sync; the GitHub repository includes an Express + MongoDB backend with in-memory fallback alongside the frontend.',
      ],
      coverImage: null,
      visualVariant: 'pipeline',
      repoUrl: 'https://github.com/PraweenRawat/FFT_CAPSTONE_PROJECT',
      liveUrl: 'https://fft-capstone-project.vercel.app/',
      bentoSpan: 'standard',
    },
    {
      id: 'job-portal-ai-resume',
      index: '03',
      title: 'Job Portal Seeker with Resume Analyzer',
      subtitle: 'FastAPI + React + MySQL · PyPDF2 Text Extraction & Keyword Overlap Matching',
      domain: 'Text Parsing & Matching · FastAPI + React',
      domainFamily: 'ml-nlp',
      status: 'completed',
      statusLabel: 'Completed',
      headlineMetric: null,
      datasetScale: null,
      summary:
        'Full-stack job portal enabling candidates to upload PDF resumes and inspect keyword-overlap match scores against postings, paired with JWT role authentication, FastAPI + SQLAlchemy (PyMySQL) REST APIs, and admin job CRUD.',
      pipeline: ['React 19 + Vite UI', 'JWT Role Auth (HS256)', 'PyPDF2 Extraction', 'Keyword Match & MySQL'],
      tags: ['React', 'FastAPI', 'SQLAlchemy / MySQL', 'PyPDF2', 'JWT Auth'],
      problemStatement:
        'Job seekers need quick visibility into which job-description keywords appear in or are missing from their resume PDFs, while recruiters need centralized posting and role-separated management in one portal.',
      datasetNotes:
        'Persists User, Job, and Resume records in MySQL via SQLAlchemy (PyMySQL) and extracts text dynamically from user-uploaded .pdf files with PyPDF2.PdfReader; record volume is runtime-dependent.',
      preprocessingNotes: [
        'Enforces .pdf file extension checks on upload, stores UUID-prefixed files on disk, and concatenates page text with PyPDF2.PdfReader.',
        'Normalizes extracted resume content and job descriptions using .lower() and whitespace tokenization (set(job_text.split())) for overlap calculation.',
      ],
      methodologyNotes: [
        'Built FastAPI endpoints with bcrypt password hashing and HS256 JWT authentication separating candidate workflows (/dashboard, /upload-resume, /analysis/:id, /job-matches/:id, /insights/:id) from admin views (/admin).',
        'Implemented POST /resumes/{resume_id}/analyze to compute token-overlap percentages ((len(matched) / len(job_keywords)) * 100) plus matched/missing keyword lists.',
        'Added GET /resumes/{resume_id}/job-matches (sorted descending by overlap %) and GET /resumes/{resume_id}/insights scoring a 10-skill keyword checklist, word count (> 300), and rule-based completeness (0–100).',
      ],
      validationAndMetrics: [
        'Verified complete backend routers (users, jobs, resumes) and React 19 + Vite + React Router frontend routes in the GitHub repository.',
        'Rule-based diagnostics check explicit tech strings (e.g., python, api, machine learning, sql, fastapi, django, react, docker, aws); no supervised ML/NLP accuracy benchmarks are reported.',
      ],
      limitationsAndTradeoffs: [
        'Uses whitespace tokenization and substring checks rather than stemming, semantic embeddings, or fuzzy phrase matching.',
        'Although the FastAPI app is titled "Job Portal AI" and app/Utils/ai_analyzer.py holds a commented-out ResumeAnalyzer draft, all active scoring endpoints run deterministic PyPDF2 parsing and keyword overlap rather than an active LLM or ML model; live demo and screenshots are pending.',
      ],
      coverImage: null,
      visualVariant: 'embedding',
      repoUrl: 'https://github.com/PraweenRawat/job-portal-ai',
      liveUrl: null,
      bentoSpan: 'wide',
    },
    {
      id: 'madhav-ecommerce-powerbi',
      index: '04',
      title: 'Madhav E-commerce Sales Dashboard',
      subtitle: 'Power BI Project · Multi-Table Data Modeling & DAX KPI Analytics',
      domain: 'Data Eng & BI · Power BI',
      domainFamily: 'data-eng-bi',
      status: 'completed',
      statusLabel: 'Completed',
      headlineMetric: '161K Sales · 26K Profit · 2,008 Qty',
      datasetScale: 'Multi-table Relational Model · 2,008 Units',
      summary:
        'End-to-end Power BI dashboard analyzing e-commerce sales trends, payment modes, and regional performance through a structured multi-table data model, custom DAX measures, and interactive slicers.',
      pipeline: ['Multi-Table Join', 'Star/Relational Model', 'Custom DAX Measures', 'Interactive Power BI'],
      tags: ['Power BI', 'DAX', 'Data Modeling', 'KPI Analytics'],
      problemStatement:
        'Enable business stakeholders to inspect revenue streams, profit drivers, category concentration, and payment behavior across regions without manual spreadsheet aggregation.',
      datasetNotes:
        'Established data connections and joined multiple tables into a structured Power BI data model covering orders, categories, states, and payment modes across 2,008 total units sold.',
      methodologyNotes: [
        'Joined multiple source tables into a structured relational model for consistent cross-filtering and reporting accuracy.',
        'Authored custom DAX measures to compute key KPIs: Sum of Amount (161K), Sum of Profit (26K), Sum of Quantity (2008), and ACN (44K).',
        'Designed interactive Slicers, Donut Charts, Clustered Bar Charts, and dynamic filters for user-driven exploration across categories, states, and payment modes.',
      ],
      validationAndMetrics: [
        'Reported KPIs: Sum of Amount = 161K, Sum of Profit = 26K, Sum of Quantity = 2,008, and ACN = 44K.',
        'Key Business Findings: Maharashtra led in sales volume; Clothing accounted for 63% of total quantity sold; Cash on Delivery (COD) remained the preferred payment method at 44%.',
      ],
      limitationsAndTradeoffs: [
        'Power BI report file (.pbix) link, live service embed, and dashboard screenshots are pending attachment.',
      ],
      coverImage: null,
      visualVariant: 'pipeline',
      repoUrl: null,
      liveUrl: null,
      bentoSpan: 'standard',
    },
    {
      id: 'bookvault-python-capstone',
      index: '05',
      title: 'BookVault — Library Management System',
      subtitle: 'Python Capstone Repository · Django MTV, SQLite & Fine Calculation Engine',
      domain: 'Data Eng & BI · Python / Django',
      domainFamily: 'data-eng-bi',
      status: 'completed',
      statusLabel: 'Completed',
      headlineMetric: null,
      datasetScale: 'Relational SQLite Schema · 4 Core Models (User, Profile, Book, BookIssue)',
      summary:
        'Role-aware library operations web application built with Python, Django, and SQLite3 supporting student checkout/return lifecycles, librarian inventory management, and automated ₹5/day overdue fine calculation.',
      pipeline: ['Django MTV Auth', 'SQLite Relational ORM', '14-Day Loan & Fine Engine', 'Role Dashboards'],
      tags: ['Python', 'Django', 'SQLite', 'Pillow'],
      problemStatement:
        'Coordinate catalog inventory, ISBN validation, 14-day borrowing lifecycles, and late-fee tracking across both student readers and library administrators.',
      datasetNotes:
        'Structured around User, Profile (role-based), Book (unique ISBN-13, stock quantities, cover images via Pillow), and BookIssue (issued/due/returned timestamps and computed fine) models in SQLite3.',
      methodologyNotes: [
        'Separated Student/Reader and Librarian/Admin workflows across 17 Django HTML templates and dedicated controller routes.',
        'Implemented 1-click loan confirmation with automatic 14-day due-date assignment and inventory decrement/restoration on return.',
        'Added automated overdue fine computation (₹5/day default) and librarian issue/fine audit views.',
      ],
      validationAndMetrics: [
        'Verified complete Django project structure (bookVault/Books models, views, migrations, and templates) in the repository.',
        'Functional library management build; runtime load/accuracy benchmarks not applicable.',
      ],
      limitationsAndTradeoffs: [
        'Repository README attributes primary authorship to collaborator @AshrajSingh and includes placeholder screenshot paths under docs/screenshots/.',
      ],
      coverImage: null,
      visualVariant: 'manifold',
      repoUrl: 'https://github.com/PraweenRawat/PYTHON_CAPSTONE_PROJECT',
      liveUrl: null,
      bentoSpan: 'wide',
    },
    {
      id: 'claimants-attorney-classifier',
      index: '06',
      title: 'Claimants Attorney Representation Classifier',
      subtitle: 'Logistic Regression Classification · Tabular Insurance Claims & Leakage Audit',
      domain: 'Forecasting / Tabular · Scikit-learn Logistic Regression',
      domainFamily: 'forecasting-tabular',
      status: 'completed',
      statusLabel: 'Completed',
      headlineMetric: '68.82% Accuracy · 0.69 Macro F1 · 263 Test Cases',
      datasetScale: '1,340 Raw → 1,314 Unique Rows · 5 Features (Practice CSV)',
      summary:
        'Supervised binary logistic regression pipeline classifying whether insurance claimants hire legal representation (ATTORNEY) from age, insurance status, seatbelt indicator, and claim loss—paired with a documented preprocessing leakage review.',
      pipeline: [
        'Drop CASENUM & Dupes',
        'Impute + 1.5×IQR Cap',
        'StandardScaler (Audit)',
        'LogisticRegression (80/20)',
      ],
      tags: ['Python', 'Pandas', 'Scikit-learn', 'Logistic Regression', 'Seaborn'],
      problemStatement:
        'Predict binary legal representation (ATTORNEY: 1 vs 0) from claimant attributes and financial loss in tabular motor-injury claims data.',
      datasetNotes:
        'Practice insurance claims CSV (claimants (1).csv): 1,340 raw rows × 7 columns (ATTORNEY 0 = 685, 1 = 655). Dropping CASENUM and 26 feature-identical duplicates left 1,314 unique rows (678 Class 0, 636 Class 1), split 80/20 (random_state=42) into 1,051 training and 263 test records.',
      preprocessingNotes: [
        'Removed identifier column CASENUM and dropped 26 duplicate rows across remaining features (1,340 → 1,314 rows).',
        'Imputed missing categoricals with column mode (CLMSEX: 12, CLMINSUR: 41, SEATBELT: 48 missing) and numerical CLMAGE (189 missing) with median (30.0).',
        'Applied 1.5×IQR whisker outlier capping on CLMAGE and LOSS, cast categorical flags to integer, and standardized numeric features with StandardScaler.',
      ],
      edaNotes: [
        'Audited types and distributions across 1,340 rows: CLMAGE ranged 0–95 (median 30.0, mean 28.41, 14.1% missing) and LOSS was strongly right-skewed from 0.0 to 173.604 (median 1.07, IQR 0.40–3.78).',
        'Observed 90.8% insured claimant rate (CLMINSUR mean 0.91) and 1.7% seatbelt flag rate (SEATBELT mean 0.02) prior to imputation.',
      ],
      methodologyNotes: [
        'Fit sklearn.linear_model.LogisticRegression with default parameters across 5 predictors (CLMSEX, CLMINSUR, SEATBELT, CLMAGE, LOSS).',
        'Learned intercept -0.7847 and coefficients: LOSS (-1.0634), CLMINSUR (+0.4884), SEATBELT (-0.4865), CLMSEX (+0.3342), CLMAGE (+0.1177).',
      ],
      validationAndMetrics: [
        'Holdout test accuracy (n = 263): 0.6882 (68.82%).',
        'Confusion Matrix [[78, 55], [27, 103]]: Class 0 (No Attorney, n = 133) Precision 0.74, Recall 0.59, F1 0.66; Class 1 (Attorney, n = 130) Precision 0.65, Recall 0.79, F1 0.72.',
        'Macro-averaged F1: 0.69 (weighted precision 0.70, recall 0.69, F1 0.69).',
      ],
      visualizationNotes: [
        'Generated a Seaborn confusion matrix heatmap ("No Attorney" vs "Attorney") and sample actual-vs-predicted comparison table in Logistic_Regression_Analysis.ipynb.',
      ],
      findingsNotes: [
        'Standardized LOSS held the largest magnitude coefficient (-1.0634), while CLMINSUR (+0.4884) and CLMSEX (+0.3342) showed positive log-odds weights in the linear classifier.',
        'Recall skewed toward Class 1 (0.79 vs 0.59 on Class 0), yielding 55 false-positive Attorney predictions on the test fold.',
      ],
      limitationsAndTradeoffs: [
        'Preprocessing Leakage Identified: global mode/median imputation, 1.5×IQR outlier bounds, and StandardScaler.fit_transform were all applied to the entire DataFrame before train_test_split—exposing test-set statistics during training transforms. Production refactor should encapsulate SimpleImputer, capping, and StandardScaler inside a Scikit-learn Pipeline fit solely on X_train.',
        'Single random_state=42 split without cross-validation, ROC-AUC computation, or probability threshold calibration; evaluated on a practice dataset.',
      ],
      coverImage: null,
      visualVariant: 'embedding',
      repoUrl: 'https://github.com/PraweenRawat/Advance-Data-Science-Techniques',
      liveUrl: null,
      bentoSpan: 'standard',
    },
    {
      id: 'house-price-regression',
      index: '07',
      title: 'House Price Multiple Linear Regression',
      subtitle: 'Practice Tabular Regression · 8-Feature OLS Model in Scikit-learn',
      domain: 'Forecasting / Tabular · Scikit-learn Linear Regression',
      domainFamily: 'forecasting-tabular',
      status: 'completed',
      statusLabel: 'Completed',
      headlineMetric: 'R² = 0.9724 · 8 Features · 300 Practice Rows',
      datasetScale: '300 Practice CSV Rows × 10 Columns · 240 Train / 60 Test',
      summary:
        'Multiple linear regression workflow modeling residential SalePrice across 8 structural and lot features on a clean 300-row practice CSV using leakage-free train/test splitting.',
      pipeline: [
        'Dtype & Null Audit',
        '8-Feature Selection',
        '80/20 Train-Test Split',
        'LinearRegression + R²',
      ],
      tags: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'OLS Regression'],
      problemStatement:
        'Estimate continuous residential SalePrice values from 8 property quality, size, basement, garage, construction year, bath, bedroom, and lot-area features.',
      datasetNotes:
        'Practice CSV (house_prices_practice.csv) with 300 rows × 10 int64 columns, zero missing values, and zero duplicates. Excluded Id and modeled 8 features against SalePrice (82,494–435,291; median 251,292), split 80/20 (random_state=42) into 240 training and 60 testing samples.',
      preprocessingNotes: [
        'Validated uniform int64 column dtypes, zero null values, and zero duplicate rows prior to feature extraction.',
        'Dropped Id and performed train_test_split before model fitting with no full-dataset scaling or transform leakage.',
      ],
      edaNotes: [
        'Verified feature structure across OverallQual (1–10), GrLivArea (504–3,998 sq ft), GarageCars, TotalBsmtSF, YearBuilt, FullBath, BedroomAbvGr, and LotArea.',
      ],
      methodologyNotes: [
        'Instantiated sklearn.linear_model.LinearRegression and fit ordinary least squares strictly on x_train (240 × 8) and y_train.',
        'Evaluated held-out predictions on x_test (60 × 8) via sklearn.metrics.r2_score.',
      ],
      validationAndMetrics: [
        'Test-set Coefficient of Determination: R² = 0.9724 (0.9724369952260715) across 60 held-out practice rows.',
      ],
      findingsNotes: [
        'Linear combination of the 8 property features accounts for 97.24% of held-out SalePrice variance on this structured practice dataset.',
      ],
      limitationsAndTradeoffs: [
        'Trained on a synthetic/practice 300-row CSV (house_prices_practice.csv), whose clean linear signal explains the high R² relative to real housing markets.',
        'Mini Project 5.ipynb logs R² only—MAE, RMSE, coefficient tables, VIF multicollinearity checks, residual plots, and cross-validation were not run in the notebook.',
      ],
      coverImage: null,
      visualVariant: 'forecast',
      repoUrl: 'https://github.com/PraweenRawat/Advance-Data-Science-Techniques',
      liveUrl: null,
      bentoSpan: 'standard',
    },
    {
      id: 'student-performance-analytics',
      index: '08',
      title: 'Student Performance Analytics Dashboard',
      subtitle: 'FastAPI + Pandas/NumPy + Recharts · Rule-Based Grading & ReportLab PDFs',
      domain: 'Data Eng & BI · FastAPI + React/Recharts',
      domainFamily: 'data-eng-bi',
      status: 'completed',
      statusLabel: 'Completed',
      headlineMetric: 'r = 0.88 Attendance Corr · 85.0% Pass Rate (20-Row Demo)',
      datasetScale: 'Dynamic CSV Upload · 20-Student Synthetic Demo CSV',
      summary:
        'Full-stack analytics application combining FastAPI, Pandas/NumPy statistical computation, ReportLab A4 PDF scorecards, and an interactive Recharts dashboard using deterministic rule-based grading and tier thresholds.',
      pipeline: [
        'CSV Schema Validation',
        'Pandas/NumPy Statistics',
        'Rule Tiers & Risk Flags',
        'Recharts + ReportLab PDF',
      ],
      tags: ['FastAPI', 'Pandas', 'NumPy', 'ReportLab', 'React', 'Recharts'],
      problemStatement:
        'Automate CSV ingestion, subject-wise summary metrics, attendance correlation checks, rule-based student performance tiering, and downloadable A4 PDF reports for academic cohorts.',
      datasetNotes:
        'Processes uploaded CSVs with required columns (Name, Math, Science, English, Attendance) and auto-loads sample_students.csv (20 synthetic student records: overall avg mark 68.32%, avg attendance 81.85%, 17 Pass / 3 Fail) with an identical offline React demo fallback.',
      preprocessingNotes: [
        'validate_csv() matches required columns case-insensitively, coerces numeric inputs via pd.to_numeric(errors="coerce"), fills NaNs with 0.0, clips all scores and attendance values to [0, 100], and filters empty student names.',
      ],
      edaNotes: [
        'On the 20-record sample cohort: Science averages 71.05%, English 67.05%, Math 66.85% (4.2% max subject gap); grade distribution spans A+(3), A(4), B(4), C(3), D(2), E(1), and F(3).',
      ],
      methodologyNotes: [
        'Implemented deterministic academic grading rules (A+ >= 90 down to F < 40, with an individual-subject override assigning Grade F if Math, Science, or English < 33) and rule-based performance tiers: Excellent (>= 85%), Good (70–84.99%), Average (50–69.99%), Needs Improvement (< 50%).',
        'Calculated cohort attendance-vs-average Pearson correlation via np.corrcoef and Top-20% cross-subject consistency via np.std.',
        'Flagged at-risk students via explicit rule filters (Attendance < 75% and Average < 50%), served metrics via FastAPI (/api/upload, /api/dashboard, /api/students), and generated styled A4 PDFs via ReportLab (/api/students/{id}/pdf, /api/export-summary).',
      ],
      validationAndMetrics: [
        'Verified 20-student synthetic cohort output: 85.0% Pass Rate (17 Passed, 3 Failed), highest average 96.67% (A+), lowest average 34.33% (F).',
        'Cohort statistical diagnostics: Attendance–Average Pearson r = 0.88; Top-20% (4 students) subject std deviation = 4.8%; 2 students flagged with both Attendance < 75% and Average < 50%.',
      ],
      visualizationNotes: [
        'Built responsive Recharts views in React: Subject-wise Averages BarChart, Grade Distribution AreaChart, Pass/Fail Ratio Donut PieChart, Topper cards, searchable/filterable StudentRoster, and an Attendance vs Score ScatterChart.',
      ],
      findingsNotes: [
        'Separating single-subject failing overrides (< 33%) from multi-criteria attendance/grade risk rules surfaces struggling students even when cumulative averages reach ~50%.',
      ],
      limitationsAndTradeoffs: [
        'All categorization and narrative insights use explicit deterministic rules and NumPy summary statistics—no machine learning clustering or predictive classifier is used.',
        'FastAPI holds dataset state in memory (STUDENT_DATA) without database persistence, and default figures reflect the 20-row synthetic sample CSV. Public GitHub URL and dashboard screenshots are pending.',
      ],
      coverImage: null,
      visualVariant: 'pipeline',
      repoUrl: null,
      liveUrl: null,
      bentoSpan: 'wide',
    },
    {
      id: 'student-enrollment-cleaning',
      index: '09',
      title: 'Student Enrollment Data Cleaning Pipeline',
      subtitle: 'Pandas Data Hygiene · Deduplication, Mixed Date Parsing & Schema Enforcement',
      domain: 'Data Eng & BI · Python + Pandas',
      domainFamily: 'data-eng-bi',
      status: 'completed',
      statusLabel: 'Completed',
      headlineMetric: '33 Raw → 30 Clean Rows · 8 Quality Issues Fixed',
      datasetScale: '33 Raw → 30 Cleaned Synthetic Rows × 10 Columns',
      summary:
        'Step-by-step Pandas data-cleaning workflow transforming a noisy 33-row student enrollment CSV across 8 structured defect classes—duplicates, mixed dates, non-numeric ages, currency tokens, missing values, and dirty headers—into a typed 30-row dataset.',
      pipeline: [
        'Header snake_case',
        'Deduplication (33→30)',
        'Coerce + Impute Nulls',
        'Type & Date Cast',
      ],
      tags: ['Python', 'Pandas', 'NumPy', 'Jupyter', 'Data Hygiene'],
      problemStatement:
        'Prepare messy enrollment extracts containing malformed headers, duplicated student IDs, non-numeric entries, inconsistent text casing, currency characters, and three mixed date formats for reliable downstream analysis.',
      datasetNotes:
        'Synthetic enrollment table raw_student_data.csv (33 rows × 10 columns) cleaned into cleaned_student_data.csv (30 rows × 10 columns across Data Science, Machine Learning, and Web Development enrollments).',
      preprocessingNotes: [
        'Stripped whitespace from headers and renamed all 10 columns to consistent snake_case (e.g., "student Name" → student_name, "Fee Paid" → fee_paid).',
        'Dropped 3 exact duplicate rows (Student_IDs 101, 107, 112) via drop_duplicates(keep="first"), reducing 33 → 30 rows.',
        'Coerced invalid age token "abc" (Student_ID 113) with pd.to_numeric(errors="coerce") alongside 3 null ages and filled missing values with median age (22 in cleaned_student_data.csv); filled 3 missing grades with "Not Assigned" and 1 missing email with placeholder.',
        'Mapped gender tokens (Male/male/M → Male; Female/female/F → Female), normalized casing/whitespace across city, grade, student_name, and email, removed "$" and "," before int-casting fee_paid, parsed YYYY-MM-DD / DD/MM/YYYY / DD-MM-YYYY dates via parse_mixed_date(), and converted 4 columns to pandas category dtype.',
      ],
      edaNotes: [
        'Cleaned 30-row cohort breakdown in cleaned_student_data.csv: Data Science (13 rows, ₹50,000 fee), Machine Learning (9 rows, ₹45,000 fee), Web Development (8 rows, ₹40,000 fee) across Mumbai (6), Delhi (6), Bangalore (4), Hyderabad (4), Chennai (4), Pune (4), and Kochi (2).',
      ],
      methodologyNotes: [
        'Ordered transformations deterministically—header normalization, primary-key deduplication, numeric coercion & median imputation, categorical canonicalization, currency cleaning, mixed-format date parsing, and type enforcement.',
      ],
      validationAndMetrics: [
        'Final audit on cleaned_student_data.csv confirms 30 × 10 clean records, 0 remaining nulls, 0 duplicate rows, ISO YYYY-MM-DD normalized dates, and integer-typed student_id, age, and fee_paid.',
      ],
      findingsNotes: [
        'Coercing string anomalies ("abc") to NaN before computing the median prevents silent type errors and keeps all numeric downstream aggregations well-typed.',
      ],
      limitationsAndTradeoffs: [
        'Built on a small 33-row synthetic dataset rather than production SIS logs; missing email values use a static placeholder string.',
        'data_cleaning.ipynb in the local Data Cleaning folder matches the generated cleaned_student_data.csv artifact but has unpopulated cell execution outputs, and does not correspond to the separate brand-rankings notebook in Advance-Data-Science-Techniques—so repoUrl stays null until published independently.',
      ],
      coverImage: null,
      visualVariant: 'manifold',
      repoUrl: null,
      liveUrl: null,
      bentoSpan: 'wide',
    },
  ],

  methodologyTile: {
    eyebrow: 'RESEARCH STANDARD // WORKFLOW',
    title: 'Analytical & Engineering Discipline',
    principles: [
      'Clean relational data modeling and explicit metric definitions before visualization',
      'Role-based API design and separation of concerns across frontend, backend, and DB',
      'Probability calibration & cost-sensitive thresholding over raw accuracy',
      'Transparent reporting: verified project numbers separated from practice or synthetic datasets',
    ],
  },

  education: [
    {
      id: 'edu-alliance-mca',
      institution: 'Alliance University',
      degree: 'Master of Computer Applications (MCA)',
      location: 'Bengaluru, Karnataka, India',
      period: '2026–2028 (Expected)',
      enrollmentStatus: 'Currently Pursuing',
      status: 'verified',
      notes: null,
    },
  ],

  credentials: [
    {
      id: 'cert-ibm-data-fundamentals',
      issuer: 'IBM',
      title: 'Data Fundamentals',
      date: null,
      verifyId: null,
      verifyUrl: null,
      status: 'reported',
    },
    {
      id: 'cert-ibm-ds-world',
      issuer: 'IBM',
      title: 'Data Science in Our World',
      date: null,
      verifyId: null,
      verifyUrl: null,
      status: 'reported',
    },
    {
      id: 'cert-ibm-tools-languages',
      issuer: 'IBM',
      title: 'Overview of Data Tools and Languages',
      date: null,
      verifyId: null,
      verifyUrl: null,
      status: 'reported',
    },
    {
      id: 'cert-mslearn-powerbi',
      issuer: 'Microsoft Learn',
      title: 'Get Started Building with Power BI',
      date: null,
      verifyId: null,
      verifyUrl: null,
      status: 'reported',
    },
  ],

  skills: [
    {
      category: 'Programming & Databases',
      icon: 'code',
      items: ['Python', 'SQL'],
    },
    {
      category: 'Data Analysis & Processing',
      icon: 'database',
      items: [
        'Pandas',
        'NumPy',
        'Microsoft Excel',
        'Data Cleaning',
        'Exploratory Data Analysis (EDA)',
      ],
    },
    {
      category: 'Business Intelligence & Visualization',
      icon: 'chart',
      items: ['Microsoft Power BI', 'Matplotlib', 'Data Visualization'],
    },
    {
      category: 'Machine Learning & Statistics',
      icon: 'brain',
      items: [
        'Scikit-learn',
        'Machine Learning Fundamentals',
        'Statistical Analysis',
        'Model Evaluation',
        'Clustering',
      ],
    },
  ],
};
