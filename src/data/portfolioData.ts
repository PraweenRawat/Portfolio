import type { PortfolioData } from '../types/portfolio';

/**
 * Centralized portfolio data.
 * Edit values here to update profile details, projects, education, certificates,
 * local assets (in public/assets/), and external links.
 * Leave unverified or unuploaded links/metrics as `null`.
 */
export const portfolioData: PortfolioData = {
  profile: {
    name: 'Praween Singh Rawat',
    subRole: 'MCA Student · Data Science & Analytics',
    secondaryFocus: 'Data Analytics · Business Intelligence · Machine Learning',
    locationLabel: 'Bengaluru, Karnataka, India',
    availability: 'Open to Data Analytics & Data Science internships',
    tagline:
      'MCA student at Alliance University (2026–2028) building practical projects in Python, SQL, Power BI, Excel, Pandas, and Scikit-learn. Looking for Data Analyst and Data Science internships.',
    aboutIntro:
      'I am pursuing a Master of Computer Applications (MCA) at Alliance University in Bengaluru. Most of my hands-on practice comes from working through datasets—cleaning messy tables with Pandas, writing SQL queries, designing Power BI reports, and building baseline regression and classification models with clear train/test splits. I am open to Data Analyst, Data Analytics, and Data Science internship roles.',
    email: 'praweensrawat45@gmail.com',
    githubUrl: 'https://github.com/PraweenRawat',
    linkedinUrl: 'https://www.linkedin.com/in/praween-rawat',
    kaggleOrScholarUrl: null,
    resumePdfPath: null,
    portraitImage: './assets/images/portrait.jpg',
  },

  projects: [
    {
      id: 'ev-charging-demand',
      index: '01',
      title: 'EV Charging Demand Prediction & Analytics',
      subtitle: 'Chronological regression model, FastAPI service, and Recharts dashboard',
      domain: 'Forecasting / Tabular · Scikit-learn + FastAPI',
      domainFamily: 'forecasting-tabular',
      status: 'completed',
      statusLabel: 'Completed',
      headlineMetric: 'MAE 10.03 kWh · RMSE 13.21 kWh (72,422 sessions)',
      datasetScale: '72,856 raw → 72,422 cleaned sessions across 14 locations',
      summary:
        'Analyzes commercial EV charging records across 72,422 cleaned sessions and predicts session-level energy demand (kWh) using a Random Forest pipeline served behind FastAPI and React.',
      pipeline: [
        'Clean CSV (72,422 rows)',
        'Chronological Split',
        'ColumnTransformer + RF',
        'FastAPI + Recharts UI',
      ],
      tags: ['Python', 'Pandas', 'Scikit-learn', 'FastAPI', 'React'],
      problemStatement:
        'Estimate commercial EV charging energy consumption (kWh) using only session-start time and station attributes, and summarize peak hours and location usage across historical logs.',
      datasetNotes:
        'Cleaned 72,856 raw session records down to 72,422 rows by removing 17 negative durations, 404 zero-duration records, and 13 exact duplicates across 14 locations, 2,116 chargers, and 2,335 users. Split chronologically: Train (up to Jul 16, 2022), Validation (Jul 17 – Aug 13, 2022), and Test (Aug 14 – Sep 30, 2022).',
      methodologyNotes: [
        'Excluded Duration, EndDatetime, EndDay, UserID, and ChargerID so predictions only use session-start inputs (hour, day_of_week, month, is_weekend, ChargerType, ChargerCompany, Location).',
        'Built a scikit-learn Pipeline with ColumnTransformer (OneHotEncoder for Location) and compared Linear Regression, Decision Tree, and Random Forest on the validation split.',
        'Wrapped the trained RandomForestRegressor pipeline in FastAPI (/api/predict, /api/analytics/*) with Pydantic validation and a React + Recharts frontend.',
      ],
      validationAndMetrics: [
        'Validation MAE: Linear Regression (10.5485 kWh), Decision Tree (10.1315 kWh), Random Forest (9.9815 kWh; RMSE 13.1248, R² 0.1361).',
        'Held-out chronological Test Set (RandomForestRegressor): MAE = 10.0264 kWh, RMSE = 13.2055 kWh, R² = 0.0747.',
        'Historical usage summary: 18:00 recorded peak total demand (119,276.41 kWh across 6,469 sessions); Sunday averaged 17.91 kWh per session.',
      ],
      limitationsAndTradeoffs: [
        'Low R² (0.0747) shows that station and time context alone explain only a small fraction of session demand; vehicle battery state-of-charge (SoC) and planned trip distance are not in the data.',
        'No external weather or public holiday variables are included in this baseline.',
      ],
      coverImage: null,
      repoUrl: 'https://github.com/PraweenRawat/ADST_FINAL_PROJECT',
      liveUrl: null,
    },
    {
      id: 'stocklink-fft-capstone',
      index: '02',
      title: 'StockLink — B2B Wholesale & Inventory App',
      subtitle: 'Live Vercel SPA demo comparing mandi rates with tiered supplier slabs',
      domain: 'Data Eng & BI · React + Vite',
      domainFamily: 'data-eng-bi',
      status: 'completed',
      statusLabel: 'Live on Vercel',
      headlineMetric: 'Client-side demo live on Vercel (5 retail SKUs · 6 wholesaler SKUs)',
      datasetScale: 'Sample matrix (5 retail SKUs · 6 wholesaler inventory SKUs)',
      summary:
        'Web interface for local retailers to compare mandi reference rates against supplier prices, filter SKU inventory thresholds, and test tiered minimum-order workflows.',
      pipeline: ['Pin-Code Lookup', 'Price Matrix', 'Tiered MOQ Slabs', 'Split-Cart Demo'],
      tags: ['React', 'Vite', 'Express (repo)', 'MongoDB (repo)'],
      problemStatement:
        'Help small retail shops compare daily wholesale mandi rates against local supplier quotes and review stock availability and bulk pricing tiers in one screen.',
      datasetNotes:
        'Uses structured client-side sample data modeling APMC market commodities (5 retail matrix SKUs comparing Mandi Base vs StockLink rates) and a 6-SKU wholesaler inventory panel with quantity tiers.',
      methodologyNotes: [
        'Added live commodity search filtering and split-cart drawer updates across sample supplier listings.',
        'Built an inventory view showing stock status labels (Optimal, Low Stock, Critical Alert) alongside quantity-based price breaks.',
        'Included 4-step workflow walkthroughs for Retailer and Wholesaler roles plus /login demo pre-fill and onboarding forms.',
      ],
      validationAndMetrics: [
        'Verified routes live on Vercel across the commodity table, split-cart updates, workflow tabs, /login, /retailer/onboarding, and /wholesaler/onboarding.',
        'All displayed figures and stock quantities come from sample mock data rather than live store transactions.',
      ],
      limitationsAndTradeoffs: [
        'The hosted Vercel demo runs purely on client-side sample data without live database sync; the GitHub repository also contains an Express + MongoDB backend with an in-memory fallback.',
      ],
      coverImage: null,
      repoUrl: 'https://github.com/PraweenRawat/FFT_CAPSTONE_PROJECT',
      liveUrl: 'https://fft-capstone-project.vercel.app/',
    },
    {
      id: 'job-portal-ai-resume',
      index: '03',
      title: 'Job Portal with PDF Resume Matcher',
      subtitle: 'FastAPI, React & MySQL · PyPDF2 extraction and keyword overlap scoring',
      domain: 'ML & NLP · FastAPI + React',
      domainFamily: 'ml-nlp',
      status: 'completed',
      statusLabel: 'Completed',
      headlineMetric: null,
      datasetScale: 'Runtime-dependent (MySQL User/Job/Resume tables + PDF uploads)',
      summary:
        'Full-stack job portal with JWT role login, job CRUD, PDF text extraction using PyPDF2, and rule-based keyword overlap checks comparing uploaded resumes against job descriptions.',
      pipeline: ['React + Vite UI', 'JWT Auth (HS256)', 'PyPDF2 Extraction', 'Keyword Match + MySQL'],
      tags: ['React', 'FastAPI', 'SQLAlchemy / MySQL', 'PyPDF2', 'JWT'],
      problemStatement:
        'Let job seekers upload PDF resumes to see which keywords from a job posting match or are missing, while letting admins manage postings behind role-based login.',
      datasetNotes:
        'Stores User, Job, and Resume rows in MySQL via SQLAlchemy (PyMySQL) and reads text from uploaded .pdf files with PyPDF2.PdfReader; volume depends on runtime uploads.',
      preprocessingNotes: [
        'Checks .pdf uploads, writes UUID-prefixed files on disk, and concatenates page text via PyPDF2.PdfReader.',
        'Converts resume text and job descriptions to lowercase and splits on whitespace (set(job_text.split())) before comparing tokens.',
      ],
      methodologyNotes: [
        'Built FastAPI endpoints with bcrypt password hashing and HS256 JWT tokens separating candidate routes (/dashboard, /upload-resume, /analysis/:id, /job-matches/:id, /insights/:id) from admin routes (/admin).',
        'Implemented POST /resumes/{resume_id}/analyze to compute overlap percentage ((len(matched) / len(job_keywords)) * 100) and return matched/missing words.',
        'Added GET /resumes/{resume_id}/job-matches (sorted descending by overlap %) and GET /resumes/{resume_id}/insights checking a 10-skill keyword list, word count (> 300), and completeness score (0–100).',
      ],
      validationAndMetrics: [
        'Backend routers (users, jobs, resumes) and React 19 + Vite pages are implemented in the repository.',
        'Matching relies on deterministic keyword checks (e.g., python, api, machine learning, sql, fastapi, django, react, docker, aws); no NLP benchmark scores have been run.',
      ],
      limitationsAndTradeoffs: [
        'Simple whitespace tokenization and substring checks do not handle punctuation normalization, synonyms, or semantic context.',
        'Although the FastAPI app is named "Job Portal AI" and app/Utils/ai_analyzer.py holds a commented-out ResumeAnalyzer draft, active endpoints use PyPDF2 extraction and keyword overlap rather than an active LLM or ML model. No live demo or screenshots yet.',
      ],
      coverImage: null,
      repoUrl: 'https://github.com/PraweenRawat/job-portal-ai',
      liveUrl: null,
    },
    {
      id: 'madhav-ecommerce-powerbi',
      index: '04',
      title: 'Madhav E-commerce Sales Dashboard',
      subtitle: 'Power BI report · Multi-table relationships and DAX KPI measures',
      domain: 'Data Eng & BI · Power BI',
      domainFamily: 'data-eng-bi',
      status: 'completed',
      statusLabel: 'Completed',
      headlineMetric: '161K Sales · 26K Profit · 2,008 Quantity',
      datasetScale: 'Multi-table relational model · 2,008 units sold',
      summary:
        'Power BI sales and profitability dashboard built with relational table joins, DAX measures, and category/state/payment filters across 2,008 order units.',
      pipeline: ['Multi-Table Join', 'Relational Model', 'DAX Measures', 'Interactive Slicers'],
      tags: ['Power BI', 'DAX', 'Data Modeling'],
      problemStatement:
        'Summarize order revenue, profit margins, top product categories, state demand, and payment preferences without manual spreadsheet pivot tables.',
      datasetNotes:
        'Joined order and detail tables in Power BI covering product categories, Indian states, and payment modes across 2,008 total units sold.',
      methodologyNotes: [
        'Connected source tables into a relational model so category, state, and payment filters cross-filter cleanly.',
        'Wrote DAX measures for Sum of Amount (161K), Sum of Profit (26K), Sum of Quantity (2,008), and ACN (44K).',
        'Built visual cards, donut charts, clustered bar charts, and slicers for interactive filtering.',
      ],
      validationAndMetrics: [
        'Dashboard KPIs: Sum of Amount = 161K, Sum of Profit = 26K, Sum of Quantity = 2,008, ACN = 44K.',
        'Observed breakdown: Maharashtra led state sales; Clothing made up 63% of quantity sold; Cash on Delivery (COD) accounted for 44% of payments.',
      ],
      limitationsAndTradeoffs: [
        'The .pbix report file, exported screenshots, and public Power BI Service embed link have not been attached to this portfolio yet.',
      ],
      coverImage: null,
      repoUrl: null,
      liveUrl: null,
    },
    {
      id: 'bookvault-python-capstone',
      index: '05',
      title: 'BookVault — Library Management System',
      subtitle: 'Django + SQLite capstone · Book inventory, 14-day loans & fine logic',
      domain: 'Data Eng & BI · Python / Django',
      domainFamily: 'data-eng-bi',
      status: 'completed',
      statusLabel: 'Completed',
      headlineMetric: null,
      datasetScale: 'SQLite schema with 4 models (User, Profile, Book, BookIssue)',
      summary:
        'Django library web app using SQLite3 to track student book issues/returns, librarian inventory updates, and automated ₹5/day late fine calculation.',
      pipeline: ['Django Auth', 'SQLite ORM', '14-Day Loan Rules', 'Student & Admin Views'],
      tags: ['Python', 'Django', 'SQLite', 'Pillow'],
      problemStatement:
        'Manage library book stock, unique ISBN records, 14-day borrowing periods, and overdue fines across student and librarian accounts.',
      datasetNotes:
        'Built around four Django ORM models—User, Profile, Book (ISBN-13, stock counts, cover images via Pillow), and BookIssue (issued/due/returned dates and calculated fine)—stored in SQLite3.',
      methodologyNotes: [
        'Separated reader and librarian workflows across 17 Django HTML templates.',
        'Implemented one-click checkout with 14-day due dates and stock updates upon return.',
        'Added automatic ₹5/day overdue fine calculation and an issue/fine audit view for librarians.',
      ],
      validationAndMetrics: [
        'Complete Django project files (models, views, migrations, and templates) verified in the GitHub repository.',
        'CRUD web application; ML accuracy benchmarks do not apply.',
      ],
      limitationsAndTradeoffs: [
        'Repository README credits primary authorship to collaborator @AshrajSingh and lists placeholder paths under docs/screenshots/ rather than live screenshots.',
      ],
      coverImage: null,
      repoUrl: 'https://github.com/PraweenRawat/PYTHON_CAPSTONE_PROJECT',
      liveUrl: null,
    },
    {
      id: 'claimants-attorney-classifier',
      index: '06',
      title: 'Claimants Attorney Representation Classifier',
      subtitle: 'Logistic regression on tabular claims data with preprocessing leakage audit',
      domain: 'Forecasting / Tabular · Scikit-learn',
      domainFamily: 'forecasting-tabular',
      status: 'completed',
      statusLabel: 'Completed',
      headlineMetric: '68.82% Accuracy · 0.69 Macro F1 (263 test rows)',
      datasetScale: '1,340 raw → 1,314 unique rows · 5 features (practice CSV)',
      summary:
        'Binary logistic regression notebook predicting whether an insurance claimant hires an attorney (ATTORNEY), paired with a code audit documenting pre-split preprocessing leakage.',
      pipeline: [
        'Drop CASENUM & Dupes',
        'Impute + 1.5×IQR Cap',
        'StandardScaler (Audit)',
        'LogisticRegression (80/20)',
      ],
      tags: ['Python', 'Pandas', 'Scikit-learn', 'Seaborn'],
      problemStatement:
        'Predict binary legal representation (ATTORNEY: 1 vs 0) from claimant age, gender, insurance status, seatbelt flag, and financial loss.',
      datasetNotes:
        'Practice CSV (claimants (1).csv): 1,340 raw rows × 7 columns (ATTORNEY 0 = 685, 1 = 655). Dropping CASENUM and 26 duplicate rows left 1,314 unique records (678 No, 636 Yes), split 80/20 (random_state=42) into 1,051 train and 263 test samples.',
      preprocessingNotes: [
        'Dropped identifier CASENUM and removed 26 feature-identical duplicate rows (1,340 → 1,314).',
        'Filled missing categorical values with mode (CLMSEX: 12, CLMINSUR: 41, SEATBELT: 48 missing) and missing CLMAGE (189 rows) with median (30.0).',
        'Capped outliers on CLMAGE and LOSS using 1.5×IQR bounds, cast categorical flags to integer, and scaled numeric features with StandardScaler.',
      ],
      edaNotes: [
        'Checked distributions across 1,340 rows: CLMAGE ranged 0–95 (median 30.0, mean 28.41, 14.1% missing) and LOSS skewed from 0.0 to 173.604 (median 1.07, IQR 0.40–3.78).',
        '90.8% of non-null claimants held insurance (CLMINSUR mean 0.91) and 1.7% had SEATBELT flagged (mean 0.02).',
      ],
      methodologyNotes: [
        'Trained sklearn.linear_model.LogisticRegression with default regularization across 5 predictors (CLMSEX, CLMINSUR, SEATBELT, CLMAGE, LOSS).',
        'Fitted intercept -0.7847 and coefficients: LOSS (-1.0634), CLMINSUR (+0.4884), SEATBELT (-0.4865), CLMSEX (+0.3342), CLMAGE (+0.1177).',
      ],
      validationAndMetrics: [
        'Test set accuracy (n = 263): 0.6882 (68.82%).',
        'Confusion Matrix [[78, 55], [27, 103]]: Class 0 (n = 133) Precision 0.74, Recall 0.59, F1 0.66; Class 1 (n = 130) Precision 0.65, Recall 0.79, F1 0.72.',
        'Macro average F1: 0.69 (weighted avg 0.69).',
      ],
      visualizationNotes: [
        'Plotted a 2×2 Seaborn confusion matrix heatmap and sample actual-vs-predicted comparison table in Logistic_Regression_Analysis.ipynb.',
      ],
      findingsNotes: [
        'LOSS carried the largest weight magnitude (-1.0634) in the standardized linear model, while CLMINSUR (+0.4884) and CLMSEX (+0.3342) had positive log-odds weights.',
        'Recall was higher on Class 1 (0.79 vs 0.59 on Class 0), producing 55 false positives on the test split.',
      ],
      limitationsAndTradeoffs: [
        'Preprocessing leakage found during audit: mode/median imputation, 1.5×IQR outlier bounds, and StandardScaler.fit_transform ran on the entire DataFrame before train_test_split. Putting these inside a scikit-learn Pipeline fit on X_train only would fix this.',
        'Single random_state=42 split without cross-validation or ROC-AUC evaluation; uses a coursework practice dataset.',
      ],
      coverImage: null,
      repoUrl: 'https://github.com/PraweenRawat/Advance-Data-Science-Techniques',
      liveUrl: null,
    },
    {
      id: 'house-price-regression',
      index: '07',
      title: 'House Price Multiple Linear Regression',
      subtitle: 'Baseline OLS model on an 8-feature practice housing CSV',
      domain: 'Forecasting / Tabular · Scikit-learn',
      domainFamily: 'forecasting-tabular',
      status: 'completed',
      statusLabel: 'Completed',
      headlineMetric: 'R² = 0.9724 (8 features · 300 practice rows)',
      datasetScale: '300 practice CSV rows × 10 columns (240 train / 60 test)',
      summary:
        'Multiple linear regression baseline predicting house SalePrice from 8 numeric structural and lot features on a clean 300-row practice CSV with pre-fit train/test separation.',
      pipeline: ['Null & Dtype Check', '8-Feature Select', '80/20 Split', 'LinearRegression + R²'],
      tags: ['Python', 'Pandas', 'NumPy', 'Scikit-learn'],
      problemStatement:
        'Predict continuous SalePrice values from 8 property attributes (overall quality, living area, basement area, garage cars, year built, bathrooms, bedrooms, lot area).',
      datasetNotes:
        'Practice CSV (house_prices_practice.csv): 300 rows × 10 int64 columns, zero missing values, zero duplicates. Dropped Id and split 80/20 (random_state=42) into 240 training rows and 60 test rows; SalePrice spans 82,494–435,291 (median 251,292).',
      preprocessingNotes: [
        'Verified int64 data types, zero nulls, and zero duplicate rows across all columns.',
        'Dropped Id and ran train_test_split before model fitting with no full-dataset scaling.',
      ],
      edaNotes: [
        'Inspected feature scales across OverallQual (1–10), GrLivArea (504–3,998 sq ft), GarageCars, TotalBsmtSF, YearBuilt, FullBath, BedroomAbvGr, and LotArea.',
      ],
      methodologyNotes: [
        'Fit sklearn.linear_model.LinearRegression strictly on x_train (240 × 8) and y_train.',
        'Evaluated held-out predictions on x_test (60 × 8) using r2_score.',
      ],
      validationAndMetrics: [
        'Test-set R² = 0.9724 (0.9724369952260715) across 60 held-out practice records.',
      ],
      findingsNotes: [
        'An unweighted linear model accounts for 97.24% of held-out SalePrice variance on this structured practice CSV.',
      ],
      limitationsAndTradeoffs: [
        'Built on a small 300-row synthetic/practice dataset (house_prices_practice.csv), so its linear fit is much cleaner than real housing markets.',
        'The notebook prints R² only; MAE, RMSE, residual checks, VIF multicollinearity checks, and cross-validation were not run.',
      ],
      coverImage: null,
      repoUrl: 'https://github.com/PraweenRawat/Advance-Data-Science-Techniques',
      liveUrl: null,
    },
    {
      id: 'student-performance-analytics',
      index: '08',
      title: 'Student Performance Analytics Dashboard',
      subtitle: 'FastAPI, Pandas, NumPy & Recharts · Rule-based grading and ReportLab PDFs',
      domain: 'Data Eng & BI · FastAPI + Recharts',
      domainFamily: 'data-eng-bi',
      status: 'completed',
      statusLabel: 'Completed',
      headlineMetric: 'r = 0.88 Attendance Corr · 85.0% Pass Rate (20-row sample)',
      datasetScale: 'CSV upload · 20-row synthetic sample (sample_students.csv)',
      summary:
        'Analytics dashboard combining a FastAPI + Pandas/NumPy backend and ReportLab A4 PDF generator with Recharts visuals using explicit grading rules and Pearson correlation.',
      pipeline: ['CSV Validation (0–100)', 'Pandas/NumPy Stats', 'Rule Tiers & Flags', 'Recharts + PDF Export'],
      tags: ['FastAPI', 'Pandas', 'NumPy', 'ReportLab', 'React', 'Recharts'],
      problemStatement:
        'Take student marks and attendance CSV uploads and automatically calculate subject averages, attendance correlation, rule-based grades/tiers, at-risk flags, and printable PDF reports.',
      datasetNotes:
        'Accepts CSVs with Name, Math, Science, English, and Attendance columns. Defaults to sample_students.csv (20 synthetic records: 68.32% average score, 81.85% average attendance, 17 Pass / 3 Fail) with an identical offline React demo dataset.',
      preprocessingNotes: [
        'validate_csv() matches columns case-insensitively, coerces numbers with pd.to_numeric(errors="coerce"), fills NaNs with 0.0, clips values to [0, 100], and drops blank student names.',
      ],
      edaNotes: [
        'Across the 20-student sample CSV: Science averages 71.05%, English 67.05%, and Math 66.85% (4.2% max subject gap); grades span A+(3), A(4), B(4), C(3), D(2), E(1), and F(3).',
      ],
      methodologyNotes: [
        'Applied explicit grading rules (A+ >= 90 down to F < 40, plus automatic Grade F if any single subject < 33) and 4 rule-based tiers: Excellent (>= 85%), Good (70–84.99%), Average (50–69.99%), Needs Improvement (< 50%).',
        'Computed Pearson attendance-score correlation with np.corrcoef and Top-20% cross-subject standard deviation with np.std.',
        'Flagged at-risk rows via rule thresholds (Attendance < 75% and Average < 50%), exposed FastAPI endpoints (/api/upload, /api/dashboard, /api/students), and generated A4 PDFs with ReportLab (/api/students/{id}/pdf, /api/export-summary).',
      ],
      validationAndMetrics: [
        'On the 20-row synthetic CSV: 85.0% Pass Rate (17 passed / 3 failed), top average 96.67% (A+), lowest average 34.33% (F).',
        'Statistics on sample data: Pearson r = 0.88 between Attendance and Average; Top-20% (4 students) subject std deviation = 4.8%; 2 students flagged with Attendance < 75% & Average < 50%.',
      ],
      visualizationNotes: [
        'Built Recharts charts for Subject Averages (BarChart), Grade Distribution (AreaChart), Pass/Fail Ratio (PieChart), Attendance vs Average (ScatterChart), Topper cards, and searchable StudentRoster.',
      ],
      findingsNotes: [
        'Separating single-subject fail overrides (< 33%) from combined attendance/average risk thresholds catches struggling students whose overall mean still sits near 50%.',
      ],
      limitationsAndTradeoffs: [
        'All performance tiers and summary insights come from explicit NumPy statistics and if/else thresholds—no machine learning clustering or classifier is used.',
        'Uploaded data is kept only in memory (STUDENT_DATA global) without a database, and default numbers come from a 20-row synthetic file. Not yet pushed to a public GitHub repo.',
      ],
      coverImage: null,
      repoUrl: null,
      liveUrl: null,
    },
    {
      id: 'student-enrollment-cleaning',
      index: '09',
      title: 'Student Enrollment Data Cleaning Pipeline',
      subtitle: 'Pandas notebook fixing duplicates, mixed dates, currency formatting & nulls',
      domain: 'Data Eng & BI · Python + Pandas',
      domainFamily: 'data-eng-bi',
      status: 'completed',
      statusLabel: 'Completed',
      headlineMetric: '33 raw → 30 clean rows · 8 defect types fixed',
      datasetScale: '33 raw → 30 cleaned synthetic rows × 10 columns',
      summary:
        'Step-by-step Pandas cleaning script turning a messy 33-row enrollment CSV into a typed 30-row dataset across 8 defect checks: duplicates, dirty headers, string ages, currency symbols, missing fields, and mixed dates.',
      pipeline: ['Header Cleanup', 'Drop 3 Duplicates', 'Coerce + Impute', 'Type & Date Cast'],
      tags: ['Python', 'Pandas', 'NumPy', 'Jupyter'],
      problemStatement:
        'Clean messy enrollment tables containing inconsistent header spacing, duplicate IDs, non-numeric entries ("abc"), mixed date strings, currency symbols, and noisy capitalization before analysis.',
      datasetNotes:
        'Synthetic enrollment table raw_student_data.csv (33 rows × 10 columns) saved after cleaning as cleaned_student_data.csv (30 rows × 10 columns).',
      preprocessingNotes: [
        'Stripped extra header spaces and renamed all 10 columns to snake_case (e.g., "student Name" → student_name, "Fee Paid" → fee_paid).',
        'Removed 3 duplicate rows (Student_IDs 101, 107, 112) with drop_duplicates(keep="first"), leaving 30 rows.',
        'Coerced invalid age "abc" (Student_ID 113) to NaN via pd.to_numeric(errors="coerce") along with 3 missing ages, imputed median age (22 in output CSV), filled 3 missing grades with "Not Assigned", and filled 1 missing email with a placeholder.',
        'Normalized Gender (Male/male/M → Male; Female/female/F → Female), standardized casing on city/grade/student_name/email, stripped "$" and "," before integer-casting fee_paid, parsed YYYY-MM-DD / DD/MM/YYYY / DD-MM-YYYY dates via parse_mixed_date(), and set 4 columns to pandas category.',
      ],
      edaNotes: [
        'Cleaned 30-row breakdown: Data Science (13, fee 50,000), Machine Learning (9, fee 45,000), Web Development (8, fee 40,000) across Mumbai (6), Delhi (6), Bangalore (4), Hyderabad (4), Chennai (4), Pune (4), and Kochi (2).',
      ],
      methodologyNotes: [
        'Applied transformations in sequence—headers, primary-key deduplication, numeric coercion & median fill, string normalization, currency cleanup, date parsing, and dtype casting—before exporting CSV.',
      ],
      validationAndMetrics: [
        'Post-cleaning check on cleaned_student_data.csv verifies 30 × 10 dimensions, 0 nulls, 0 duplicate rows, ISO YYYY-MM-DD dates, and integer types for student_id, age, and fee_paid.',
      ],
      findingsNotes: [
        'Coercing string tokens like "abc" to NaN before median calculation prevents type errors during imputation.',
      ],
      limitationsAndTradeoffs: [
        'Uses a small 33-row synthetic CSV for practice rather than production school records; missing emails get a fixed placeholder.',
        'The local notebook (data_cleaning.ipynb) contains the full code and saved cleaned_student_data.csv output, though cell execution counts are cleared; it is separate from the public repo notebook and has not been pushed to its own GitHub repo yet.',
      ],
      coverImage: null,
      repoUrl: null,
      liveUrl: null,
    },
  ],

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
