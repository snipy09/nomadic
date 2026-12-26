/** Dev syllabus: data analysis, visualisation and experiments. AI-drafted, status draft. */
import type { DevSyllabus } from '../defs';

export const ANALYTICS_SYLLABUS: DevSyllabus = {
  // ── Data analysis ────────────────────────────────────────────────────────
  excel: [
    {
      key: 'excel',
      title: 'Spreadsheet basics: formulas, references and SUMIFS',
      min: 35,
      sum: 'Every spreadsheet model rests on formulas that copy correctly. Learn when a reference should move as you fill (`A2`) and when it must stay put (`$B$1`), then summarise with conditional functions such as `SUMIFS` and `COUNTIFS`. Store raw data as a formatted table so formulas grow with new rows.',
      pts: [
        'A $ locks what follows it: $A$1 locks both, A$1 only the row, $A1 only the column.',
        'SUMIFS takes the sum range first, then pairs of criteria range and criterion.',
        'Keep raw data, calculations and outputs on separate sheets.',
        'Dates are numbers underneath, so you can subtract them and group them.',
      ],
      learn: [
        'Relative, absolute and mixed references: predict how A1, $A$1, A$1 and $A1 change when a formula is filled down or across',
        'Arithmetic and order of operations: write formulas with +, -, *, /, ^ and brackets, and read #DIV/0!, #VALUE! and #REF! errors',
        'IF and IFS: return a label from a condition, e.g. "Pass" when marks are 40 or more, and combine tests with AND and OR',
        'SUMIFS, COUNTIFS and AVERAGEIFS: total, count and average rows that meet one or more conditions, including date ranges',
        'Text functions: clean and combine text with TRIM, UPPER, PROPER, LEFT, RIGHT, MID, LEN and TEXTJOIN',
        'Date functions: TODAY, YEAR, MONTH, EOMONTH and DATEDIF, and formatting a date without changing its value',
        'Excel tables (Ctrl+T): structured references like Sales[Amount] that expand automatically as rows are added',
      ],
      tasks: [
        {
          key: 'practice-sales-sheet',
          kind: 'practice',
          title:
            'Build a monthly sales sheet for a small kirana store with region-wise totals using SUMIFS and COUNTIFS',
          minutes: 30,
        },
        {
          key: 'practice-marks-grader',
          kind: 'practice',
          title: 'Grade a class marks table with IFS, flag students below 40 in any subject and count them per section',
          minutes: 20,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'You fill the formula =B2*$E$1 down from row 2 to row 3. What does row 3 contain?',
          options: ['=B3*$E$2', '=B3*$E$1', '=B2*$E$1', '=C2*$E$1'],
          answer: 1,
          why: 'B2 is relative so it moves to B3; $E$1 is absolute in both row and column, so it stays fixed.',
        },
        {
          q: 'Which formula totals column C only where column A is "North" and column B is "2026"?',
          options: [
            '=SUMIF(A:A,"North",C:C)',
            '=COUNTIFS(A:A,"North",B:B,"2026")',
            '=SUMIFS(A:A,"North",B:B,"2026",C:C)',
            '=SUMIFS(C:C,A:A,"North",B:B,"2026")',
          ],
          answer: 3,
          why: 'SUMIFS takes the range to add first, then criteria range and criterion pairs. COUNTIFS counts rows instead of adding.',
        },
      ],
    },
    {
      key: 'excel-lookups-pivots',
      title: 'Lookups and pivot tables',
      min: 40,
      sum: 'Lookups join two tables by a shared key, the spreadsheet version of a SQL join. `XLOOKUP` is the modern default; `INDEX`/`MATCH` and exact-match `VLOOKUP` still appear in older files and interviews. Pivot tables then summarise thousands of rows by any category in seconds, without writing a formula.',
      pts: [
        'XLOOKUP(lookup, lookup_array, return_array, if_not_found) matches exactly by default.',
        'VLOOKUP needs FALSE as its last argument for an exact match and can only look to the right.',
        'A pivot table needs clean headers and one row per record with no blank rows.',
        'Refresh a pivot table after the source data changes; it does not update by itself.',
      ],
      learn: [
        'XLOOKUP: find a value in one column and return the matching value from another, with a not-found message',
        'VLOOKUP: the exact-match form with FALSE, why inserting a column breaks its column index, and why it cannot look left',
        'INDEX and MATCH: combine them for a lookup in any direction, with 0 as the match type for exact matches',
        'Lookup errors: why #N/A appears (extra spaces, numbers stored as text) and how to fix the data rather than hide it',
        'Pivot table layout: place fields in Rows, Columns, Values and Filters, and switch Sum to Count or Average',
        'Pivot options: Show Values As % of grand total, sort by value, and group dates into months, quarters and years',
        'Slicers and pivot charts: add a slicer to filter one or more pivot tables and build a chart from a pivot',
      ],
      tasks: [
        {
          key: 'practice-lookup-orders',
          kind: 'practice',
          title: 'Join an e-commerce orders sheet to a product price list with XLOOKUP and compute revenue per order',
          minutes: 25,
        },
        {
          key: 'practice-ipl-pivot',
          kind: 'practice',
          title: 'Pivot an IPL match results table to show wins per team per season, with a slicer for venue',
          minutes: 30,
        },
      ],
      quiz: [
        {
          q: 'A VLOOKUP returns wrong values for IDs that are missing from the lookup table instead of #N/A. What is the most likely cause?',
          options: [
            'The lookup column is sorted',
            'The last argument is TRUE or omitted, so it does an approximate match',
            'The return column is to the left',
            'The workbook is set to manual calculation',
          ],
          answer: 1,
          why: 'Without FALSE (or 0), VLOOKUP does an approximate match and returns the nearest smaller key, which silently gives wrong results.',
        },
        {
          q: 'You want each region’s share of total sales in a pivot table. Which option do you use?',
          options: ['Show Values As: % of Grand Total', 'Summarise Values By: Count', 'Group Selection', 'Refresh All'],
          answer: 0,
          why: 'Show Values As % of Grand Total divides each value by the overall total; the other options count, group or reload data.',
        },
      ],
    },
    {
      key: 'excel-dynamic-arrays',
      title: 'Dynamic arrays, charts and Power Query',
      depth: 'standard',
      min: 35,
      sum: 'Modern Excel and Google Sheets formulas can return a whole range that **spills** into neighbouring cells. `FILTER`, `UNIQUE` and `SORT` replace many manual steps and pivot tables for small reports. Power Query records repeatable import and cleaning steps, so next month’s file is cleaned with one refresh.',
      pts: [
        'A #SPILL! error means cells in the spill range are not empty.',
        'FILTER(range, condition) returns every matching row and updates when the data changes.',
        'Power Query steps are recorded and replayed on refresh; the raw file is never edited.',
        'Use conditional formatting to point at exceptions, not to colour every cell.',
      ],
      learn: [
        'Spill ranges: how a dynamic array formula fills cells below it, the # reference (A2#) and the #SPILL! error',
        'FILTER, UNIQUE and SORT: list distinct customers, filter rows by a condition and sort the result in one formula',
        'LET: name intermediate results inside a long formula so it is easier to read and calculates once',
        'Data validation: drop-down lists and number limits that stop bad entries at the source',
        'Conditional formatting: highlight values above a threshold, duplicates and top 10 items with formula-based rules',
        'Charts: build column and line charts from a table, add a clear title and axis labels, and remove gridline clutter',
        'Power Query: import a CSV, change types, split columns, remove duplicates, unpivot and load back as a table',
      ],
      tasks: [
        {
          key: 'practice-filter-report',
          kind: 'practice',
          title:
            'Build a one-sheet report on a state-wise rainfall table using UNIQUE, FILTER and SORT driven by a drop-down',
          minutes: 30,
        },
        {
          key: 'build-power-query-clean',
          kind: 'build',
          title:
            'Use Power Query to combine three monthly bank statement CSVs into one cleaned, typed table that refreshes',
          minutes: 40,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'A cell shows #SPILL! after you type =UNIQUE(A2:A100). What usually fixes it?',
          options: [
            'Wrap the formula in IFERROR',
            'Convert the range to text',
            'Clear the cells below the formula that already hold values',
            'Sort column A first',
          ],
          answer: 2,
          why: 'A dynamic array needs empty cells to spill into; any value in the spill range blocks it and causes #SPILL!.',
        },
        {
          q: 'Why use Power Query instead of cleaning a monthly export by hand?',
          options: [
            'It makes the file smaller than a CSV',
            'The cleaning steps are recorded and replayed on the next file with a refresh',
            'It replaces the need for pivot tables',
            'It runs formulas faster',
          ],
          answer: 1,
          why: 'Power Query records each transformation, so the same cleaning runs again on new data and is repeatable.',
        },
      ],
    },
  ],

  statistics: [
    {
      key: 'statistics',
      title: 'Descriptive statistics: centre, spread and shape',
      min: 35,
      sum: 'Before any test or model, describe the data. Measure the **centre** (mean, median, mode), the **spread** (range, variance, standard deviation, IQR) and the **shape** (skew, outliers). Choosing the median and IQR for skewed data such as salaries or delivery times is the most common practical decision.',
      pts: [
        'The median resists outliers; the mean is pulled towards them.',
        'Sample variance divides by n − 1, not n, to avoid underestimating spread.',
        'A value is often flagged as an outlier if it lies more than 1.5 × IQR beyond Q1 or Q3.',
        'In right-skewed data the mean is usually larger than the median.',
      ],
      learn: [
        'Mean, median and mode: compute each by hand for a small list and say which suits skewed data',
        'Range and IQR: find Q1, Q3 and IQR = Q3 − Q1, and use percentiles such as the 90th to describe tails',
        'Variance and standard deviation: compute them, and know why a sample uses n − 1 in the denominator',
        'Z-score: (x − mean) / SD tells how many standard deviations a value is from the mean',
        'Skewness: recognise left and right skew from a histogram and from the order of mean and median',
        'Box plots: read median, quartiles, whiskers and outlier points, and the 1.5 × IQR rule',
        'Types of data: categorical (nominal, ordinal) and numerical (discrete, continuous) and which summaries fit each',
      ],
      tasks: [
        {
          key: 'practice-salary-summary',
          kind: 'practice',
          title:
            'Summarise a table of fresher job offers in ₹ LPA: mean, median, SD, IQR and outliers, then explain which to report',
          minutes: 30,
        },
      ],
      quiz: [
        {
          q: 'Five offers in ₹ LPA are 4, 5, 5, 6 and 40. Which summary best describes a typical offer?',
          options: ['Mean, 12', 'Median, 5', 'Range, 36', 'Standard deviation'],
          answer: 1,
          why: 'The single 40 LPA offer pulls the mean to 12. The median of 5 is not affected by that outlier and reflects a typical offer.',
        },
        {
          q: 'Q1 is 20 and Q3 is 40. Above which value is a point flagged by the 1.5 × IQR rule?',
          options: ['50', '60', '70', '80'],
          answer: 2,
          why: 'IQR = 40 − 20 = 20. Upper fence = Q3 + 1.5 × 20 = 40 + 30 = 70.',
        },
      ],
    },
    {
      key: 'statistics-probability',
      title: 'Probability rules and common distributions',
      min: 40,
      sum: 'Probability is the language behind every test and model. Learn the addition and multiplication rules, conditional probability and **Bayes’ theorem**, then the distributions that appear most: **binomial** for counts of successes, **Poisson** for events per interval and **normal** for many measurements and averages.',
      pts: [
        'P(A and B) = P(A) × P(B) only when A and B are independent.',
        'P(A | B) is not the same as P(B | A); Bayes’ theorem converts one into the other.',
        'In a normal distribution about 68%, 95% and 99.7% of values lie within 1, 2 and 3 SDs.',
        'Binomial: fixed n independent trials, each with the same success probability p.',
      ],
      learn: [
        'Basic rules: sample space, complement P(not A) = 1 − P(A) and the addition rule for overlapping events',
        'Independence: multiply probabilities only for independent events, and spot when events are dependent',
        'Conditional probability: P(A | B) = P(A and B) / P(B), worked from a two-way table',
        'Bayes’ theorem: update a prior with evidence, e.g. the chance of a disease given a positive test result',
        'Expected value: the probability-weighted average outcome, e.g. of a game or a lottery ticket',
        'Binomial distribution: mean np and variance np(1 − p) for counting successes in n trials',
        'Poisson distribution: counts of events in a fixed interval with a known average rate λ',
        'Normal distribution: shape, the 68–95–99.7 rule and using z-scores to find a probability',
      ],
      tasks: [
        {
          key: 'practice-bayes-table',
          kind: 'practice',
          title:
            'Work out the chance a flagged UPI transaction is really fraud from a hypothetical base rate and detector accuracy',
          minutes: 25,
        },
        {
          key: 'practice-distribution-sim',
          kind: 'practice',
          title:
            'Simulate 10,000 rounds of 10 coin tosses in Python or a sheet and compare the histogram with the binomial formula',
          minutes: 30,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'A fair die is rolled twice. What is the probability of getting two sixes?',
          options: ['1/6', '1/12', '1/36', '2/6'],
          answer: 2,
          why: 'The rolls are independent, so multiply: 1/6 × 1/6 = 1/36.',
        },
        {
          q: 'Which distribution best models the number of support tickets arriving per hour at a known average rate?',
          options: ['Poisson', 'Normal', 'Uniform', 'Binomial with n = 1'],
          answer: 0,
          why: 'Poisson models counts of independent events in a fixed interval when the average rate is known.',
        },
      ],
    },
    {
      key: 'statistics-sampling',
      title: 'Sampling, the central limit theorem and confidence intervals',
      min: 40,
      sum: 'We almost never see the whole population, so we estimate from a sample. The **central limit theorem** says that sample means are roughly normal for large enough samples, whatever the shape of the data. That lets us attach a **standard error** and a **confidence interval** to an estimate instead of reporting a bare number.',
      pts: [
        'Standard error of the mean = SD / √n: quadrupling the sample halves it.',
        'A 95% interval is roughly estimate ± 1.96 standard errors for large samples.',
        'A biased sample stays biased however large it is.',
        '95% describes the method: about 95 of 100 such intervals would contain the true value.',
      ],
      learn: [
        'Population and sample: parameter versus statistic, and why we estimate parameters from samples',
        'Sampling methods: simple random, stratified, cluster and convenience sampling, and the bias each can bring',
        'Sampling distribution: the spread of a statistic such as the mean across many repeated samples',
        'Central limit theorem: sample means are approximately normal for large n, even when the data is skewed',
        'Standard error: SD / √n for a mean and √(p(1 − p) / n) for a proportion',
        'Confidence interval for a mean: estimate ± critical value × SE, using the t distribution for small samples',
        'Interpreting intervals: what 95% confidence does and does not mean, and how width depends on n and spread',
      ],
      tasks: [
        {
          key: 'practice-clt-sim',
          kind: 'practice',
          title:
            'Draw repeated samples from a skewed list of auto-rickshaw fares and plot how the sample means become normal as n grows',
          minutes: 30,
        },
        {
          key: 'practice-ci-survey',
          kind: 'practice',
          title:
            'Compute a 95% confidence interval for the share of students in a campus survey who prefer remote internships',
          minutes: 20,
        },
      ],
      quiz: [
        {
          q: 'You increase a sample from 100 to 400 people. What happens to the standard error of the mean?',
          options: ['It doubles', 'It stays the same', 'It falls to a quarter', 'It halves'],
          answer: 3,
          why: 'SE = SD / √n. √400 is twice √100, so the standard error halves.',
        },
        {
          q: 'Which statement about a 95% confidence interval is correct?',
          options: [
            'The true value has a 95% chance of being in this particular interval',
            'If we repeated the sampling many times, about 95% of the intervals would contain the true value',
            '95% of the data lies inside the interval',
            'The sample mean is 95% accurate',
          ],
          answer: 1,
          why: 'The 95% describes the long-run success rate of the method; a single computed interval either contains the value or not.',
        },
      ],
    },
    {
      key: 'statistics-hypothesis-tests',
      title: 'Hypothesis tests, p-values and errors',
      depth: 'standard',
      min: 40,
      sum: 'A hypothesis test asks whether the data is surprising if nothing is really going on. State a **null** and an **alternative**, choose a significance level (often 0.05), compute a test statistic and its **p-value**, and decide. Know which test fits which data: t-tests for means, z-tests or chi-square for proportions and counts.',
      pts: [
        'A p-value is P(data at least this extreme | the null is true), not P(null is true).',
        'Type I error: rejecting a true null (false positive); Type II: missing a real effect.',
        'Statistically significant is not the same as large or important.',
        'Running many tests at 0.05 makes some false positives likely; correct for it.',
      ],
      learn: [
        'Null and alternative hypotheses: write them for a real question, and one-sided versus two-sided tests',
        'Test statistic and p-value: what the p-value measures and how it is compared with alpha',
        'Type I and Type II errors: alpha, beta and power = 1 − beta, and how sample size changes power',
        'One-sample and two-sample t-tests: compare means, and why Welch’s t-test is the safe default for unequal variances',
        'Paired t-test: before-and-after measurements on the same people',
        'Chi-square test of independence: test whether two categorical variables are related, from a contingency table',
        'Two-proportion z-test: compare conversion rates between two groups',
        'Multiple testing: why 20 tests at 0.05 expect about one false positive, and the Bonferroni correction',
      ],
      tasks: [
        {
          key: 'practice-ttest-marks',
          kind: 'practice',
          title:
            'Test whether two sections of a class have different mean exam marks with Welch’s t-test and report the p-value and interval',
          minutes: 30,
        },
        {
          key: 'practice-chisq-placement',
          kind: 'practice',
          title: 'Use a chi-square test on a branch × placed/not placed table to see if placement depends on branch',
          minutes: 25,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'A test gives p = 0.03 at alpha = 0.05. Which conclusion is correct?',
          options: [
            'There is a 3% chance the null is true',
            'The effect is large',
            'Reject the null: data this extreme would be rare if the null were true',
            'Accept the alternative with 97% certainty',
          ],
          answer: 2,
          why: 'p < alpha means we reject the null. The p-value is computed assuming the null is true; it is not the probability that the null is true.',
        },
        {
          q: 'Which test suits comparing mean weight of the same 30 people before and after a diet plan?',
          options: [
            'Paired t-test',
            'Chi-square test of independence',
            'Two-proportion z-test',
            'Two-sample t-test on independent groups',
          ],
          answer: 0,
          why: 'Each person is measured twice, so the samples are paired; the paired t-test works on the per-person differences.',
        },
      ],
    },
    {
      key: 'statistics-regression',
      title: 'Correlation and simple linear regression',
      depth: 'standard',
      min: 40,
      sum: 'Correlation measures how strongly two numeric variables move together; regression fits a line to predict one from the other. Learn to read a **slope**, **intercept** and **R²**, to check **residuals**, and to say clearly why a correlation alone never proves cause, because confounders and reverse causation are always possible.',
      pts: [
        'Pearson r runs from −1 to 1 and measures only linear association.',
        'The slope is the expected change in y for a one-unit increase in x.',
        'R² is the share of variance in y explained by the model.',
        'Correlation is not causation: look for confounders and reverse causation.',
      ],
      learn: [
        'Scatter plots: read direction, strength, form and outliers before computing anything',
        'Pearson and Spearman correlation: linear versus rank-based, and when outliers or curves call for Spearman',
        'Causation traps: confounding variables, reverse causation and spurious correlations in time series',
        'Least squares line: y = a + bx, and how the line minimises the sum of squared residuals',
        'Interpreting coefficients: slope, intercept and their units in a real example',
        'R² and residuals: what R² means, and residual plots that reveal curves or uneven spread',
        'Multiple regression: holding other variables constant, and the danger of extrapolating beyond the data',
      ],
      tasks: [
        {
          key: 'practice-regression-houses',
          kind: 'practice',
          title:
            'Fit a line predicting flat rent from carpet area on a city rentals table, then interpret slope, R² and residuals',
          minutes: 35,
        },
      ],
      quiz: [
        {
          q: 'A simple linear regression has R² = 0.64. What is the absolute value of the correlation r?',
          options: ['0.32', '0.64', '0.41', '0.8'],
          answer: 3,
          why: 'For simple linear regression R² = r², so |r| = √0.64 = 0.8.',
        },
        {
          q: 'Ice cream sales and drowning deaths are positively correlated. What is the best explanation?',
          options: [
            'A confounder, hot weather, drives both',
            'Ice cream causes drowning',
            'The correlation must be a calculation error',
            'Drowning causes ice cream sales',
          ],
          answer: 0,
          why: 'Hot weather raises both swimming and ice cream sales. A shared cause creates the correlation without either causing the other.',
        },
      ],
    },
  ],

  'data-cleaning': [
    {
      key: 'data-cleaning',
      title: 'Profiling data and fixing types, formats and duplicates',
      min: 35,
      sum: 'Cleaning starts with **profiling**: count rows, check types, nulls and distinct values, and look at the extremes. Then fix what profiling found: numbers stored as text, mixed date formats, inconsistent spellings and duplicate records. Write each fix as a rule in code or a query so it can be rerun on the next file.',
      pts: [
        'Profile before you clean: row count, types, nulls, distinct values, min and max.',
        'Indian dates are usually day-first; parse them explicitly instead of letting a tool guess.',
        'Deduplicate on a clear business key, and decide which copy to keep.',
        'Never overwrite the raw file; clean into a new table.',
      ],
      learn: [
        'Profiling: row and column counts, data types, null counts, distinct counts and min/max per column',
        'Type fixes: turn "₹1,20,000" or "12 LPA" into numbers by stripping symbols and commas before converting',
        'Dates: parse DD-MM-YYYY versus MM-DD-YYYY explicitly, and store dates in ISO format (YYYY-MM-DD)',
        'Text standardisation: trim spaces, fix case and map variants such as "Bangalore" and "Bengaluru" to one value',
        'Categorical checks: list distinct values to find typos and unexpected categories',
        'Duplicates: exact duplicates versus duplicates on a key such as email, and keeping the latest record',
        'Validation rules: ranges, allowed values and unique keys checked after every cleaning step',
      ],
      tasks: [
        {
          key: 'practice-clean-listings',
          kind: 'practice',
          title:
            'Profile and clean a messy restaurant listings table: costs as text, city spellings, duplicate outlets and mixed dates',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'A cost column holds values like "₹1,200". Why does its average fail?',
          options: [
            'The column has too many rows',
            'The values are stored as text and must be stripped of symbols and converted to numbers',
            'Averages need a date column',
            'The rupee symbol is a null value',
          ],
          answer: 1,
          why: 'Symbols and commas make the column text. Remove them and convert the type before any numeric summary.',
        },
        {
          q: 'The same student appears three times with different phone numbers and update dates. What is the best deduplication rule?',
          options: [
            'Keep a random row',
            'Delete all three rows',
            'Keep all rows; duplicates do no harm',
            'Deduplicate on student ID and keep the most recently updated row',
          ],
          answer: 3,
          why: 'Pick a business key and an explicit rule for which record wins, such as the latest update, so the result is predictable.',
        },
      ],
    },
    {
      key: 'data-cleaning-missing-outliers',
      title: 'Missing values, outliers and reproducible cleaning',
      depth: 'standard',
      min: 35,
      sum: 'Missing values and outliers need a decision, not a reflex. Find out **why** a value is missing, then drop, impute or flag it, and check whether an extreme value is an error or a real event before you cap or remove it. Record every rule in a cleaning log so others can reproduce and question your choices.',
      pts: [
        'Hidden nulls such as 0, −1, 999, "NA" or "-" must be turned into real nulls first.',
        'Imputing the median keeps the row but shrinks variance; add a flag column when you impute.',
        'Remove an outlier only when it is an error, not because it is inconvenient.',
        'A cleaning log lists each rule, why it exists and how many rows it changed.',
      ],
      learn: [
        'Hidden missing values: find placeholders such as 0, −1, 999, blank strings and "NA" and convert them to nulls',
        'Why data is missing: completely at random, related to other columns, or related to the missing value itself',
        'Drop, impute or flag: when each is right, and imputing with the median or a group median',
        'Time series gaps: forward fill and interpolation, and when they would invent data',
        'Outlier detection: the IQR rule, z-scores above about 3, and domain rules such as an age above 120',
        'Outlier handling: fix errors, cap (winsorise) heavy tails or keep real extremes and report them',
        'Reproducibility: a scripted pipeline, assertions after each step and a cleaning log with row counts',
      ],
      tasks: [
        {
          key: 'practice-missing-weather',
          kind: 'practice',
          title:
            'Clean a daily city weather table with gaps and 999 placeholders: decide per column to drop, impute or flag',
          minutes: 30,
        },
        {
          key: 'build-cleaning-log',
          kind: 'build',
          title: 'Write a rerunnable cleaning script for a hostel fee payments file with assertions and a cleaning log',
          minutes: 45,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'A sensor column shows many readings of exactly −999. What should you do first?',
          options: [
            'Average them with the other readings',
            'Delete the column',
            'Treat −999 as a missing-value placeholder and convert it to null',
            'Cap them at the 1st percentile',
          ],
          answer: 2,
          why: '−999 is a common placeholder for missing readings. Convert it to null before computing any statistics.',
        },
        {
          q: 'An order amount of ₹9,50,000 appears in a food delivery table. What is the right next step?',
          options: [
            'Delete it because it is an outlier',
            'Check whether it is an entry error or a real bulk order before deciding',
            'Replace it with the mean',
            'Ignore it; outliers never matter',
          ],
          answer: 1,
          why: 'Outliers can be errors or real events. Investigate first; removing a real value biases the analysis.',
        },
      ],
    },
  ],

  numpy: [
    {
      key: 'numpy',
      title: 'NumPy arrays: creation, indexing and vectorised maths',
      min: 35,
      sum: 'A NumPy `ndarray` holds values of one type in contiguous memory, so maths on whole arrays runs in fast compiled loops. Learn to create arrays, read `.shape` and `.dtype`, slice and filter with boolean masks, and aggregate along an axis. Replacing Python loops with vectorised expressions is the core habit.',
      pts: [
        'Check .shape and .dtype whenever a result looks wrong.',
        'Basic slices are views: changing them changes the original array; use .copy() when needed.',
        'Combine boolean conditions with & and |, with brackets around each condition.',
        'axis=0 aggregates down the rows (one result per column).',
      ],
      learn: [
        'Creating arrays: np.array, np.arange, np.linspace, np.zeros, np.ones and np.full',
        'Attributes: shape, ndim, dtype and size, and how dtype affects memory and precision',
        'Indexing and slicing: a[i], a[i, j], a[1:4], a[:, 0] and negative indices on 1-D and 2-D arrays',
        'Views versus copies: slices share memory, fancy indexing returns a copy, and .copy() makes one explicitly',
        'Vectorised operations: element-wise +, *, ** and universal functions such as np.sqrt, np.exp and np.log',
        'Boolean masks: a[a > 0], combining conditions with & and |, and counting matches with .sum()',
        'Aggregations: sum, mean, std, min, max, argmax along axis=0 and axis=1',
        'Reshaping: reshape, ravel, transpose (.T) and adding an axis with np.newaxis',
      ],
      tasks: [
        {
          key: 'practice-marks-array',
          kind: 'practice',
          title:
            'Load a 2-D array of marks (students × subjects) and compute subject averages, toppers and students below 40 without loops',
          minutes: 30,
        },
      ],
      quiz: [
        {
          q: 'For an array a with shape (4, 3), what is the shape of a.mean(axis=0)?',
          options: ['(4,)', '(3,)', '(4, 3)', '(1,)'],
          answer: 1,
          why: 'axis=0 collapses the rows, leaving one mean per column, so the result has shape (3,).',
        },
        {
          q: 'Which expression selects values of a that are between 10 and 20 inclusive?',
          options: ['a[a >= 10 and a <= 20]', 'a[10:20]', 'a[(a >= 10) & (a <= 20)]', 'a[a >= 10 or a <= 20]'],
          answer: 2,
          why: 'NumPy masks combine with & and |, and each comparison needs brackets. Python and/or fail on arrays; a[10:20] slices by position.',
        },
      ],
    },
    {
      key: 'numpy-broadcasting',
      title: 'Broadcasting, np.where and random numbers',
      depth: 'standard',
      min: 30,
      sum: '**Broadcasting** lets NumPy combine arrays of different shapes without copying data, for example subtracting each column’s mean from a whole matrix. Add conditional logic with `np.where`, handle NaN with the `nan`-aware functions, and use a seeded random generator for simulations you can reproduce.',
      pts: [
        'Broadcasting compares shapes from the right; sizes must match or one must be 1.',
        'np.where(cond, x, y) is the vectorised if-else.',
        'NaN spreads through sum and mean; use np.nansum and np.nanmean.',
        'Create random numbers with rng = np.random.default_rng(seed) for reproducible results.',
      ],
      learn: [
        'Broadcasting rules: align shapes from the right; each dimension must be equal or 1, e.g. (4, 3) with (3,)',
        'Common broadcasts: centring columns with X − X.mean(axis=0) and scaling rows with keepdims=True',
        'np.where: vectorised if-else to build a new array from a condition',
        'Missing values: np.nan, np.isnan, np.nanmean and np.nansum',
        'Sorting and ranking: np.sort, np.argsort and np.unique with return_counts=True',
        'Combining arrays: np.concatenate, np.vstack, np.hstack and np.stack',
        'Random numbers: np.random.default_rng(seed), rng.integers, rng.normal and rng.choice',
        'Matrix maths: the @ operator for matrix multiplication versus * for element-wise multiplication',
      ],
      tasks: [
        {
          key: 'practice-standardise',
          kind: 'practice',
          title:
            'Standardise every column of a city air-quality readings array to z-scores with broadcasting and np.nanmean',
          minutes: 25,
        },
        {
          key: 'practice-dice-sim',
          kind: 'practice',
          title:
            'Simulate one million dice rolls with a seeded generator and compare the frequencies with the expected 1/6',
          minutes: 20,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'Which pair of shapes can be broadcast together?',
          options: ['(4, 3) and (4,)', '(4, 3) and (2, 3)', '(4, 3) and (3, 4)', '(4, 3) and (3,)'],
          answer: 3,
          why: 'Aligned from the right, (3,) matches the last dimension 3. (4,) would align with 3 and fail; the others differ in a non-1 dimension.',
        },
        {
          q: 'What does np.where(a > 0, a, 0) return?',
          options: [
            'A copy of a with negative values replaced by 0',
            'The indices of positive values',
            'A boolean array',
            'Only the positive values',
          ],
          answer: 0,
          why: 'With three arguments, np.where picks a where the condition holds and 0 elsewhere, keeping the shape of a.',
        },
      ],
    },
  ],

  pandas: [
    {
      key: 'pandas',
      title: 'pandas DataFrames: loading, inspecting and selecting',
      min: 40,
      sum: 'A pandas **DataFrame** is a table of typed columns with a row index. Load data with `read_csv`, inspect it with `info()` and `describe()`, and select rows and columns with `.loc` (labels) and `.iloc` (positions). Boolean filtering and `sort_values` cover most first questions you will ask of a dataset.',
      pts: [
        '.loc selects by label and includes the end of a slice; .iloc selects by position and excludes it.',
        'Combine filter conditions with & and |, with brackets around each one.',
        'Assign with df.loc[mask, "col"] = value, not chained indexing like df[mask]["col"] = value.',
        'df.info() shows types and non-null counts: run it first on every new file.',
      ],
      learn: [
        'Series and DataFrame: columns as Series, the index, and df.shape, df.columns and df.dtypes',
        'Loading: pd.read_csv with sep, usecols, dtype and parse_dates, plus pd.read_excel',
        'Inspecting: head, tail, sample, info, describe and value_counts on a new dataset',
        'Selecting columns: df["col"] versus df[["a", "b"]], and renaming with df.rename(columns=...)',
        '.loc and .iloc: select rows and columns by label or position, and how slice ends differ',
        'Boolean filtering: df[(df.city == "Pune") & (df.price > 500)], isin, between and df.query',
        'Sorting and new columns: sort_values by several columns and creating columns from vectorised expressions',
        'Assignment rules: why chained assignment fails under pandas copy-on-write and how .loc fixes it',
      ],
      tasks: [
        {
          key: 'practice-ipl-explore',
          kind: 'practice',
          title:
            'Load an IPL ball-by-ball CSV, inspect it, and list the top 10 run scorers in one season using filters and sorting',
          minutes: 35,
        },
      ],
      quiz: [
        {
          q: 'With a default integer index, how many rows does df.loc[0:3] return?',
          options: ['3', '2', '4', '5'],
          answer: 2,
          why: '.loc slices by label and includes the end label, so it returns labels 0, 1, 2 and 3. df.iloc[0:3] would return 3 rows.',
        },
        {
          q: 'Which line correctly sets "status" to "high" for rows where amount exceeds 1000?',
          options: [
            'df.loc[df["amount"] > 1000, "status"] = "high"',
            'df[df["amount"] > 1000]["status"] = "high"',
            'df.status[df.amount > 1000] == "high"',
            'df.iloc[df["amount"] > 1000, "status"] = "high"',
          ],
          answer: 0,
          why: 'A single .loc call with a mask and a column label writes to the original DataFrame. Chained indexing writes to a temporary copy.',
        },
      ],
    },
    {
      key: 'pandas-groupby',
      title: 'pandas: grouping, aggregating and text columns',
      min: 40,
      sum: '`groupby` is pandas’ version of SQL `GROUP BY`: split rows into groups, apply an aggregation and combine the results. Use named aggregations for readable output, `transform` to add a group-level value back to every row, and the `.str` and `.dt` accessors to derive grouping keys from text and dates.',
      pts: [
        'groupby + agg = SQL GROUP BY; named aggregations give clear column names.',
        'transform returns a result the same length as the original, so it can become a new column.',
        'Use as_index=False or reset_index() to get a flat table back.',
        'value_counts(normalize=True) gives shares instead of counts.',
      ],
      learn: [
        'groupby basics: df.groupby("team")["runs"].sum() and grouping by several columns',
        'Named aggregations: .agg(total=("runs", "sum"), matches=("match_id", "nunique")) for readable output',
        'Flat output: as_index=False versus reset_index(), and sorting groups by the aggregated value',
        'transform: add each row’s group mean or share of group total as a new column',
        'filter on groups: keep only groups that meet a condition, such as teams with at least 10 matches',
        'String accessor: .str.lower, .str.strip, .str.contains and .str.extract to tidy and parse text columns',
        'Date accessor: pd.to_datetime then .dt.year, .dt.month and .dt.day_name for grouping by time',
        'Category counts: value_counts with normalize=True and pd.crosstab for two-way counts',
      ],
      tasks: [
        {
          key: 'practice-orders-groupby',
          kind: 'practice',
          title:
            'From an e-commerce orders table, compute revenue, order count and average order value per city and month',
          minutes: 35,
        },
        {
          key: 'practice-share-transform',
          kind: 'practice',
          title: 'Add a column giving each product’s share of its category’s revenue using groupby and transform',
          minutes: 20,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'You need each order’s amount divided by its customer’s total spend, as a new column. Which method fits?',
          options: [
            'groupby("customer")["amount"].agg("sum")',
            'groupby("customer")["amount"].transform("sum")',
            'groupby("customer").filter(len)',
            'df.pivot_table(values="amount")',
          ],
          answer: 1,
          why: 'transform returns a value for every original row, so df["amount"] / that result gives each order’s share. agg returns one row per customer.',
        },
        {
          q: 'What does df["city"].value_counts(normalize=True) return?',
          options: [
            'The number of distinct cities',
            'Counts of each city sorted alphabetically',
            'A boolean for missing cities',
            'The share of rows for each city, summing to 1',
          ],
          answer: 3,
          why: 'normalize=True divides each count by the total number of non-null values, giving proportions.',
        },
      ],
    },
    {
      key: 'pandas-merge-reshape',
      title: 'pandas joins, reshaping and time series',
      depth: 'standard',
      min: 40,
      sum: 'Real analysis combines tables and changes their shape. `merge` joins DataFrames like SQL joins, `concat` stacks them, and `pivot_table` and `melt` switch between long and wide formats. For time-indexed data, `resample` and `rolling` give weekly totals and moving averages in one line.',
      pts: [
        'merge = SQL JOIN; check row counts before and after to catch duplicate keys.',
        'validate="many_to_one" makes merge fail loudly if the right-hand keys are not unique.',
        'Long format (one row per observation) is easier to group and plot; wide suits reports.',
        'resample needs a DatetimeIndex (or the on= argument) and a frequency such as "W" or "MS".',
      ],
      learn: [
        'merge: inner, left, right and outer joins with on, left_on and right_on, and suffixes for clashing names',
        'Join checks: validate="one_to_one" or "many_to_one", and indicator=True to find unmatched rows',
        'concat: stacking monthly files vertically and resetting the index with ignore_index=True',
        'pivot_table: index, columns, values, aggfunc and fill_value to build a wide summary',
        'melt: turn wide columns such as month names back into long rows for grouping',
        'Time index: set a datetime index, slice by date strings and resample("W").sum() for weekly totals',
        'Rolling windows: rolling(7).mean() for a 7-period moving average, and pct_change for growth',
      ],
      tasks: [
        {
          key: 'practice-merge-customers',
          kind: 'practice',
          title:
            'Merge an orders table with a customers table, find orders without a customer, and pivot revenue by state and month',
          minutes: 35,
        },
        {
          key: 'build-upi-trend',
          kind: 'build',
          title:
            'Reshape a wide table of monthly UPI transaction counts by bank into long format and plot a 3-month rolling average',
          minutes: 40,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'After a left merge of 1,000 orders with a products table, the result has 1,150 rows. What is the most likely cause?',
          options: [
            'Some product IDs appear more than once in the products table',
            'Some orders have no matching product',
            'A left merge always adds rows',
            'The orders table has missing values',
          ],
          answer: 0,
          why: 'Duplicate keys on the right side multiply matching rows. Unmatched orders are kept once with nulls, so they do not add rows.',
        },
        {
          q: 'Which call turns columns Jan, Feb and Mar into two columns, month and sales?',
          options: [
            'df.pivot_table(index="month")',
            'df.groupby("month").sum()',
            'df.melt(id_vars="store", var_name="month", value_name="sales")',
            'pd.concat([df.Jan, df.Feb, df.Mar])',
          ],
          answer: 2,
          why: 'melt converts wide columns into long rows, with the old column names in var_name and their values in value_name.',
        },
      ],
    },
  ],

  // ── Visualisation and analytics engineering ──────────────────────────────
  'data-visualization': [
    {
      key: 'data-visualization',
      title: 'Choosing the right chart for the question',
      min: 35,
      sum: 'A chart answers a question, so pick it from the question: **bar** to compare categories, **line** for change over time, **histogram** or box plot for a distribution, **scatter** for a relationship. Then design for honesty and clarity: zero baselines for bars, direct labels, and colour used to highlight the one thing that matters.',
      pts: [
        'Bar = compare, line = trend, histogram = distribution, scatter = relationship.',
        'Bar charts must start at zero; line charts may zoom in if the axis is clearly labelled.',
        'Grey out the context and colour only the series you want the reader to notice.',
        'Avoid 3D effects, dual y-axes and pie charts with many slices.',
      ],
      learn: [
        'Comparison: sorted horizontal bar charts for categories with long names, and grouped versus stacked bars',
        'Change over time: line charts, consistent time intervals and when a column chart suits few periods',
        'Distribution: histograms (bin width matters), box plots and when to show individual points',
        'Relationship: scatter plots, a trend line and using size or colour for a third variable sparingly',
        'Part-to-whole: 100% stacked bars or a pie with at most a few slices, and why angles are hard to compare',
        'Honest axes: zero baseline for bars, no truncated axes that exaggerate, and no dual y-axes',
        'Clutter and focus: remove heavy gridlines, borders and legends where direct labels work; highlight with colour',
        'Accessibility: colour-blind-safe palettes, enough contrast and never colour as the only cue',
      ],
      tasks: [
        {
          key: 'practice-chart-critique',
          kind: 'practice',
          title:
            'Pick a chart type for five questions about Indian state population and literacy data and justify each in one line',
          minutes: 25,
        },
        {
          key: 'practice-redesign',
          kind: 'practice',
          title: 'Redesign a cluttered 3D pie chart of a college budget into a sorted bar chart with direct labels',
          minutes: 25,
        },
      ],
      quiz: [
        {
          q: 'Which chart best shows how monthly UPI transaction counts changed over three years?',
          options: ['Pie chart', 'Scatter plot', 'Histogram', 'Line chart'],
          answer: 3,
          why: 'A line chart shows change over a continuous time axis. Pie and histogram show composition and distribution, not trends.',
        },
        {
          q: 'A bar chart’s y-axis starts at 90 instead of 0. Why is that a problem?',
          options: [
            'It exaggerates differences because bar length no longer matches the value',
            'Bar charts cannot have numeric axes',
            'It makes the bars thinner',
            'It removes the legend',
          ],
          answer: 0,
          why: 'Readers compare bar lengths. A truncated baseline makes small differences look huge.',
        },
      ],
    },
    {
      key: 'data-visualization-python',
      title: 'Plotting in Python with Matplotlib and seaborn',
      depth: 'standard',
      min: 40,
      sum: 'Matplotlib is the base plotting library in Python and seaborn builds statistical charts on top of it. Use the object-oriented API (`fig, ax = plt.subplots()`) so every chart is controllable, plot from a tidy pandas DataFrame, and finish each chart with a title that states the finding, labelled axes and a highlight colour.',
      pts: [
        'Use fig, ax = plt.subplots() and call methods on ax rather than relying on plt state.',
        'seaborn works best with long-format DataFrames and the hue argument for groups.',
        'A title that states the finding beats a title that names the chart.',
        'Small multiples (subplots) beat one chart with many overlapping lines.',
      ],
      learn: [
        'Figure and Axes: fig, ax = plt.subplots(), ax.bar, ax.plot, ax.scatter and ax.hist',
        'Labelling: ax.set_title, ax.set_xlabel, ax.set_ylabel, tick formatting and rotating long labels',
        'Highlighting: grey for context, one accent colour, and ax.annotate to label the key point',
        'seaborn basics: histplot, boxplot, barplot, lineplot and scatterplot with x, y, hue and data',
        'Small multiples: plt.subplots(nrows, ncols, sharey=True) and seaborn relplot or catplot with col=',
        'Plotting from pandas: df.plot(kind=...) for quick looks and when to switch to Matplotlib for control',
        'Exporting: fig.tight_layout, savefig with dpi and a format (PNG for slides, SVG for the web)',
      ],
      tasks: [
        {
          key: 'practice-ipl-charts',
          kind: 'practice',
          title:
            'Make three finished charts from an IPL season table: runs per team, strike rate distribution, and runs versus balls faced',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'In seaborn, which argument splits a scatter plot’s points by a categorical column such as "city"?',
          options: ['col_wrap', 'hue', 'bins', 'order'],
          answer: 1,
          why: 'hue maps a column to colour, drawing each group in a different colour on the same axes.',
        },
        {
          q: 'What does fig, ax = plt.subplots(2, 2) create?',
          options: ['Two figures', 'One axes with four lines', 'One figure with a 2 × 2 grid of axes', 'A 2 × 2 table'],
          answer: 2,
          why: 'subplots(2, 2) returns one figure and a 2 × 2 array of Axes objects, one per panel.',
        },
      ],
    },
  ],

  'bi-tools': [
    {
      key: 'bi-tools',
      title: 'BI basics: connecting data and building a first report',
      min: 40,
      sum: 'BI tools such as **Power BI**, **Tableau** and **Looker Studio** connect to data, shape it and turn it into interactive reports that others open in a browser. The workflow is the same in each: connect, clean and type the data, build visuals, add filters and slicers, then publish and share with the right people.',
      pts: [
        'Clean and type data before building visuals; a wrong type breaks every chart that uses it.',
        'Filters can apply to one visual, one page or the whole report.',
        'Cards show one key number; tables and matrices show detail.',
        'Publishing makes the report a shared, refreshable web page, not a file sent by email.',
      ],
      learn: [
        'Tool landscape: Power BI, Tableau and Looker Studio, what each is commonly used for and their free options',
        'Connecting data: import an Excel or CSV file and connect to a database or Google Sheet',
        'Shaping data: Power Query in Power BI (or the data source pane in Tableau) to set types and remove columns',
        'Core visuals: card, bar, line, table and matrix, and dragging fields to axes and values',
        'Default aggregation: why a numeric field is summed automatically and how to change it to average or count',
        'Filters and slicers: visual-level, page-level and report-level filters, and slicers for users',
        'Publishing: publish to the web service, share with specific people and set a scheduled refresh',
      ],
      tasks: [
        {
          key: 'build-first-report',
          kind: 'build',
          title:
            'Build a one-page report on a public Indian vehicle registrations table with KPI cards, a trend line and a state slicer',
          minutes: 45,
        },
      ],
      quiz: [
        {
          q: 'You drag a "Year" column into a visual and it shows 4,05,240 instead of years. What happened?',
          options: [
            'The data failed to load',
            'The visual is the wrong colour',
            'Year was stored as a number and summed by default',
            'The report needs publishing',
          ],
          answer: 2,
          why: 'Numeric fields are summed by default. Set Year to "Don’t summarise" or treat it as text or a date.',
        },
        {
          q: 'You want a filter that applies to every page of a Power BI report. Which level do you use?',
          options: ['Report-level filter', 'Visual-level filter', 'Page-level filter', 'A calculated column'],
          answer: 0,
          why: 'Report-level filters apply to all pages; page-level ones apply to one page and visual-level ones to one visual.',
        },
      ],
    },
    {
      key: 'bi-tools-modelling',
      title: 'Data models, relationships and DAX measures',
      min: 40,
      sum: 'Good dashboards rest on a clean **data model**: one fact table of events joined to dimension tables that describe them, a **star schema**. Define metrics once as **measures** (DAX in Power BI, calculated fields in Tableau) so every visual uses the same logic. Understanding filter context is what makes DAX click.',
      pts: [
        'Star schema: fact tables hold events and numbers; dimensions hold descriptions to filter by.',
        'Relationships should be one-to-many from dimension to fact, filtering in one direction.',
        'A measure is computed at query time in the current filter context; a calculated column is stored per row.',
        'Use DIVIDE(a, b) in DAX instead of a / b to handle division by zero safely.',
      ],
      learn: [
        'Star schema: identify fact tables (orders, sales) and dimensions (date, product, customer) in a dataset',
        'Relationships: one-to-many, cardinality, single versus both-direction filtering, and why single is safer',
        'Date table: create a continuous calendar table and mark it as the date table for time calculations',
        'Measures versus calculated columns: when each is right, and why measures are preferred for totals and ratios',
        'Basic DAX: SUM, COUNTROWS, DISTINCTCOUNT, AVERAGE and DIVIDE in measures',
        'CALCULATE: change the filter context, e.g. sales for one region or with a filter removed via ALL',
        'Tableau equivalents: calculated fields and a first LOD expression such as {FIXED [Customer] : SUM([Sales])}',
      ],
      tasks: [
        {
          key: 'build-star-model',
          kind: 'build',
          title:
            'Model a sales dataset as a star schema with a date table and write measures for revenue, orders and average order value',
          minutes: 40,
        },
        {
          key: 'practice-calculate',
          kind: 'practice',
          title: 'Write a CALCULATE measure for each region’s share of all-India revenue and show it in a matrix',
          minutes: 25,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'Why define "Average order value" as a measure rather than a calculated column?',
          options: [
            'Calculated columns cannot hold numbers',
            'A measure recalculates for whatever filters and groupings the visual applies',
            'Measures are stored on disk and load faster',
            'DAX only works in measures',
          ],
          answer: 1,
          why: 'A ratio must be computed from the filtered totals. Measures evaluate in the current filter context; a column is fixed per row.',
        },
        {
          q: 'In a star schema, which table is a fact table?',
          options: [
            'Product list with category and brand',
            'Calendar with dates and months',
            'Customer list with city and segment',
            'Order lines with date, product, customer, quantity and amount',
          ],
          answer: 3,
          why: 'Fact tables record events with numeric measures and keys to dimensions. The others describe products, dates and customers.',
        },
      ],
    },
    {
      key: 'bi-tools-dashboards',
      title: 'Dashboard design, drill-downs and sharing',
      depth: 'standard',
      min: 35,
      sum: 'A dashboard should help a named person make a recurring decision. Put the key numbers first, give each visual one job, and let users explore with cross-filtering, drill-down and tooltips instead of extra pages. Before sharing, add time comparisons, check performance and restrict rows with **row-level security** where needed.',
      pts: [
        'Start from the decision and the user, then choose the five or six visuals that support it.',
        'Place headline KPIs top left; people scan from there.',
        'Compare against something: last period, target or last year.',
        'Row-level security limits which rows each viewer can see in the same report.',
      ],
      learn: [
        'Requirements: write the user, the decision and the three questions a dashboard must answer before building',
        'Layout: KPI cards at the top, trends next, detail tables last, aligned to a grid with consistent colours',
        'Interactivity: cross-filtering between visuals, drill-down through a hierarchy and drill-through pages',
        'Comparisons: time intelligence such as SAMEPERIODLASTYEAR and TOTALYTD, and variance against target',
        'Tooltips and bookmarks: add context on hover and save views for common questions',
        'Performance: reduce visuals per page, remove unused columns and prefer measures to heavy calculated columns',
        'Governance: row-level security roles, scheduled refresh and naming measures clearly for other authors',
      ],
      tasks: [
        {
          key: 'build-sales-dashboard',
          kind: 'build',
          title:
            'Build a regional manager dashboard for a retail chain with KPIs versus last year, drill-down by state and city, and RLS',
          minutes: 50,
        },
      ],
      quiz: [
        {
          q: 'Each state manager should see only their state’s rows in the same Power BI report. What do you use?',
          options: [
            'A separate report per state',
            'A page-level filter',
            'Row-level security roles',
            'A slicer set to their state',
          ],
          answer: 2,
          why: 'Row-level security filters data per viewer at the model level. Slicers and filters can be changed by the viewer.',
        },
        {
          q: 'What should you decide first when designing a dashboard?',
          options: [
            'Who uses it and which decision it supports',
            'The colour theme',
            'How many pages it has',
            'Which chart types look modern',
          ],
          answer: 0,
          why: 'The user and the decision determine which metrics and visuals belong; design choices follow from them.',
        },
      ],
    },
  ],

  'data-storytelling': [
    {
      key: 'data-storytelling',
      title: 'Structuring an insight: answer first',
      min: 30,
      sum: 'Analysis matters only if it changes a decision. Start from the audience and the decision they face, write the **big idea** in one sentence, and lead with the answer and recommendation before the evidence. Quantify the impact and state the caveats plainly so the reader can trust the conclusion.',
      pts: [
        'Lead with the answer and recommendation, then give the supporting evidence.',
        'The big idea is one complete sentence with a point of view and what is at stake.',
        'Quantify impact in the reader’s terms: rupees, users, hours or risk.',
        'State assumptions and limitations openly; hidden caveats destroy trust later.',
      ],
      learn: [
        'Audience and decision: who will read it, what they already know and what they must decide',
        'The big idea: one sentence that states your point and why it matters now',
        'Pyramid principle: answer at the top, three supporting points, evidence under each',
        'Situation, complication, resolution: a short narrative frame for opening a presentation or memo',
        'So what: turn every finding into an implication or action, not a description of a chart',
        'Quantifying impact: size the opportunity or risk with transparent, simple arithmetic',
        'Caveats: sample limits, data gaps and correlation versus causation, stated once and clearly',
      ],
      tasks: [
        {
          key: 'practice-big-idea',
          kind: 'practice',
          title:
            'Write a one-sentence big idea and a three-point pyramid for an analysis of why cart abandonment rose on mobile',
          minutes: 25,
        },
      ],
      quiz: [
        {
          q: 'Which opening line best leads with the answer?',
          options: [
            'First I cleaned the data, then I ran several analyses',
            'Here are 12 charts on user behaviour',
            'Moving the payment step earlier could cut checkout drop-off; we recommend testing it next sprint',
            'Our dataset has 2 million rows',
          ],
          answer: 2,
          why: 'It states the finding and the recommended action first. The others describe process or data size, not the answer.',
        },
        {
          q: 'In the pyramid principle, what sits at the top?',
          options: ['The raw data', 'The main answer or recommendation', 'The methodology', 'The list of caveats'],
          answer: 1,
          why: 'The pyramid puts the governing answer at the top, with supporting arguments and then evidence beneath it.',
        },
      ],
    },
    {
      key: 'data-storytelling-presenting',
      title: 'Action titles, annotated charts and decision memos',
      depth: 'standard',
      min: 30,
      sum: 'Turn the structure into slides or a memo that a busy reader can follow in two minutes. Give each slide an **action title** that states its takeaway, keep one message per chart, annotate the key point on the chart itself, and move methods into an appendix. Tailor depth: leaders want the so-what, analysts want the method.',
      pts: [
        'An action title is a full sentence takeaway, e.g. "Repeat orders fell after the fee change".',
        'One chart, one message: if a chart needs two titles, split it.',
        'Reading only the slide titles in order should tell the whole story.',
        'Put methods and extra cuts in an appendix, ready for questions.',
      ],
      learn: [
        'Action titles: rewrite topic titles like "Revenue by month" into takeaways that state what changed and why',
        'Storyboarding: sketch the slide titles in order on paper before making any chart',
        'Annotation: mark the key point on the chart with a label or callout instead of explaining it aloud',
        'Decluttering: remove decoration and use grey for context and one colour for the message',
        'Executive summary memo: answer, three supporting points, impact, risks and the ask, on one page',
        'Audience depth: what to show leaders versus technical reviewers, and using an appendix for the rest',
        'Handling questions: prepare for "how sure are we?", "compared with what?" and "what would change your mind?"',
      ],
      tasks: [
        {
          key: 'build-five-slide-story',
          kind: 'build',
          title:
            'Turn an analysis of a college canteen’s sales data into a five-slide deck with action titles and annotated charts',
          minutes: 45,
        },
      ],
      quiz: [
        {
          q: 'Which is an action title?',
          options: [
            'Monthly active users, Jan–Jun',
            'User analysis',
            'Chart 3',
            'Monthly active users fell 8% after the app update in March',
          ],
          answer: 3,
          why: 'An action title states the takeaway in a full sentence; the others only name the topic.',
        },
        {
          q: 'A director asks how you handled missing data during your presentation. Where should the detail live?',
          options: [
            'In an appendix slide you can open when asked',
            'In the title of every slide',
            'Nowhere; it is not relevant',
            'In the first five slides',
          ],
          answer: 0,
          why: 'Keep the main story focused and hold method detail in an appendix ready for questions.',
        },
      ],
    },
  ],

  'analytics-engineering': [
    {
      key: 'analytics-engineering',
      title: 'Warehouses, ELT and dimensional modelling',
      min: 40,
      sum: 'Analytics engineers turn raw data in a cloud **warehouse** (BigQuery, Snowflake, Redshift, Databricks) into clean, trusted tables. Modern teams load raw data first and transform it inside the warehouse (**ELT**). Dimensional modelling organises the results into **facts** and **dimensions** at a clearly stated **grain**.',
      pts: [
        'OLTP databases serve the app; OLAP warehouses serve analysis with columnar storage.',
        'ELT loads raw data first, then transforms it in the warehouse with SQL.',
        'State the grain of every fact table: what exactly one row represents.',
        'Facts hold measurable events; dimensions hold the who, what, where and when.',
      ],
      learn: [
        'OLTP versus OLAP: transactional databases versus analytical warehouses, and why columnar storage suits analysis',
        'ETL versus ELT: where transformation happens, and why cheap warehouse compute made ELT the default',
        'The modern data stack: ingestion tools, a warehouse, a transformation layer such as dbt, and BI on top',
        'Grain: declare what one row of a table means, e.g. one row per order line',
        'Fact tables: additive, semi-additive and non-additive measures, and foreign keys to dimensions',
        'Dimension tables: descriptive attributes, surrogate keys and a conformed date dimension',
        'Slowly changing dimensions: Type 1 overwrites, Type 2 keeps history with valid_from and valid_to columns',
      ],
      tasks: [
        {
          key: 'practice-design-star',
          kind: 'practice',
          title:
            'Design a star schema for a food delivery app: state the grain, list facts and dimensions, and sketch the keys',
          minutes: 35,
        },
      ],
      quiz: [
        {
          q: 'Which of these is a semi-additive measure that should not be summed over time?',
          options: ['Order amount', 'Number of items sold', 'Account balance at month end', 'Delivery fee charged'],
          answer: 2,
          why: 'Balances are snapshots: you can sum them across accounts but not across months. The others are additive per event.',
        },
        {
          q: 'A customer moves from Pune to Chennai and you must keep both cities for historical reports. Which approach fits?',
          options: [
            'Type 2 slowly changing dimension with validity dates',
            'Type 1: overwrite the city',
            'Delete the old customer row',
            'Store the city in the fact table only',
          ],
          answer: 0,
          why: 'Type 2 adds a new row with valid_from and valid_to, so old facts still join to the city that was true at the time.',
        },
      ],
    },
    {
      key: 'analytics-engineering-dbt',
      title: 'dbt models, sources, ref() and layers',
      min: 40,
      sum: '**dbt** turns SQL `SELECT` statements into tables and views in your warehouse, in dependency order. Declare raw tables as **sources**, build models that reference each other with `ref()`, and organise them in layers from staging to marts. dbt works out the DAG from those references, so you never hard-code table names.',
      pts: [
        'A dbt model is one .sql file containing one SELECT; dbt writes the DDL.',
        'Use {{ ref("model") }} and {{ source("src", "table") }}, never hard-coded table names.',
        'Staging models clean and rename one source each; marts serve business users.',
        'Materialisations: view, table, incremental and ephemeral.',
      ],
      learn: [
        'Project layout: dbt_project.yml, the models folder, profiles for the warehouse connection and dbt Core versus Cloud',
        'Sources: declare raw tables in YAML and select from them with {{ source("app", "orders") }}',
        'Models and ref(): one SELECT per file, {{ ref("stg_orders") }} and how dbt builds the DAG from refs',
        'Layers and naming: stg_ staging, int_ intermediate, and fct_ and dim_ marts, with a clear job for each layer',
        'Staging rules: one model per source table, rename columns, cast types and no joins',
        'Materialisations: view, table, incremental and ephemeral, set in config() or dbt_project.yml',
        'Commands: dbt run, dbt build, dbt compile and selecting models with --select and the + graph operator',
        'Jinja basics: variables, simple macros and reading the compiled SQL in the target folder',
      ],
      tasks: [
        {
          key: 'build-dbt-project',
          kind: 'build',
          title:
            'Set up a dbt project on DuckDB with an e-commerce dataset: two sources, three staging models and a fct_orders mart',
          minutes: 60,
        },
      ],
      quiz: [
        {
          q: 'Why use {{ ref("stg_orders") }} instead of writing the table name directly?',
          options: [
            'It makes the query run faster',
            'dbt uses ref to build the dependency graph and resolve the right schema per environment',
            'Hard-coded names are not valid SQL',
            'ref creates an index on the table',
          ],
          answer: 1,
          why: 'ref lets dbt order the builds in the DAG and point to the correct database and schema in dev or prod.',
        },
        {
          q: 'Which belongs in a staging model?',
          options: [
            'Joining orders to customers and products',
            'A revenue-by-region summary for the dashboard',
            'Business logic used by several marts',
            'Renaming columns and casting types for one source table',
          ],
          answer: 3,
          why: 'Staging models clean one source table each: rename, cast and lightly tidy. Joins and business logic come in later layers.',
        },
      ],
    },
    {
      key: 'analytics-engineering-testing',
      title: 'dbt tests, documentation and incremental models',
      depth: 'standard',
      min: 40,
      sum: 'Trusted data needs tests and documentation that live next to the code. Add generic tests such as `unique` and `not_null` in YAML, write singular tests for business rules, check source freshness, and generate docs with lineage. Large event tables use **incremental** models, and **snapshots** record history for changing source rows.',
      pts: [
        'Every primary key gets unique and not_null tests.',
        'dbt build runs models and their tests in DAG order, stopping downstream models when a test fails.',
        'Incremental models process only new rows; is_incremental() guards the filter.',
        'Snapshots implement Type 2 history for source tables that change in place.',
      ],
      learn: [
        'Generic data tests: unique, not_null, accepted_values and relationships, declared under data_tests in YAML',
        'Singular tests: a SQL file that returns failing rows, e.g. orders with a negative amount',
        'Unit tests: check a model’s logic on small mocked inputs before it touches real data',
        'Source freshness: loaded_at_field with warn_after and error_after thresholds',
        'Documentation: model and column descriptions in YAML, dbt docs generate and the lineage graph',
        'Incremental models: materialized="incremental", is_incremental(), unique_key and full refreshes',
        'Snapshots: capture changes to a source table over time with the timestamp or check strategy',
        'CI habits: run changed models and their children on each pull request before merging',
      ],
      tasks: [
        {
          key: 'practice-dbt-tests',
          kind: 'practice',
          title:
            'Add unique, not_null, relationships and a singular test to your dbt e-commerce project, then make one fail on purpose',
          minutes: 35,
        },
        {
          key: 'build-incremental-events',
          kind: 'build',
          title:
            'Convert an app events model into an incremental model keyed on event ID and check it on a second load',
          minutes: 40,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'Which pair of tests should every primary key column have?',
          options: [
            'accepted_values and relationships',
            'freshness and accepted_values',
            'unique and not_null',
            'relationships and freshness',
          ],
          answer: 2,
          why: 'A primary key must identify each row exactly once and never be empty, which is what unique and not_null check.',
        },
        {
          q: 'In an incremental model, what is the is_incremental() block typically used for?',
          options: [
            'Filtering to rows newer than the latest already in the table',
            'Dropping and rebuilding the table',
            'Running tests',
            'Creating a snapshot',
          ],
          answer: 0,
          why: 'On incremental runs the block adds a filter so only new or changed rows are processed and merged.',
        },
      ],
    },
  ],

  // ── Experiments and product analytics ────────────────────────────────────
  'ab-testing': [
    {
      key: 'ab-testing',
      title: 'Designing an A/B test: hypothesis, metrics and sample size',
      min: 40,
      sum: 'An A/B test randomly splits users between versions to measure a change’s causal effect. Write the hypothesis, choose the randomisation unit, one **primary metric** and a few **guardrails** before launch, then size the test from the baseline rate and the **minimum detectable effect**. Run it for whole weeks to cover weekday and weekend behaviour.',
      pts: [
        'Randomise at the unit you analyse, usually the user, not the page view.',
        'Pick the primary metric and the stopping rule before launch, never after.',
        'Halving the minimum detectable effect needs roughly four times the sample.',
        'Common defaults: alpha 0.05 and 80% power.',
      ],
      learn: [
        'Hypothesis: write "if we change X for users Y, metric Z will rise because…" before building anything',
        'Randomisation unit: user, session or device, and why splitting by page view leaks users between groups',
        'Metrics: one primary metric, secondary metrics and guardrails such as latency, refunds or unsubscribes',
        'Minimum detectable effect: the smallest change worth detecting, chosen from business value',
        'Sample size: how baseline rate, MDE, alpha and power set users per group, using a standard calculator formula',
        'Duration: users per day sets the run time; run whole weeks and avoid festival-sale weeks unless intended',
        'A/A tests and sample ratio mismatch: check that the split works and groups receive the planned shares',
      ],
      tasks: [
        {
          key: 'practice-test-plan',
          kind: 'practice',
          title:
            'Write a one-page test plan for a new checkout button on a ticket booking site: hypothesis, metrics, MDE, sample size, duration',
          minutes: 35,
        },
      ],
      quiz: [
        {
          q: 'A test needs 20,000 users per group to detect a 2-point lift. About how many would it need for a 1-point lift?',
          options: ['10,000', '40,000', '80,000', '20,000'],
          answer: 2,
          why: 'Sample size scales with 1 / MDE². Halving the MDE multiplies the required sample by about four.',
        },
        {
          q: 'Why randomise by user rather than by page view?',
          options: [
            'A user could see both versions, which contaminates the comparison',
            'Page views cannot be counted',
            'It makes the test shorter',
            'Users are always fewer than page views, so it is cheaper',
          ],
          answer: 0,
          why: 'Randomising page views lets one user experience both variants, and their views are not independent, which biases results.',
        },
      ],
    },
    {
      key: 'ab-testing-analysis',
      title: 'Reading A/B results and avoiding common pitfalls',
      depth: 'standard',
      min: 40,
      sum: 'Reading a test means comparing the groups with the right test, reporting the **lift with a confidence interval**, and asking whether it is big enough to matter. Most wrong decisions come from pitfalls: **peeking** and stopping early, testing many metrics or segments without correction, sample ratio mismatch and novelty effects.',
      pts: [
        'Report the effect size with a confidence interval, not just "significant".',
        'Peeking and stopping at the first p < 0.05 inflates false positives; use a fixed horizon or a sequential method.',
        'A sample ratio mismatch means the split is broken; do not trust the result.',
        'Segment results found after the fact are hypotheses for the next test, not conclusions.',
      ],
      learn: [
        'Comparing conversion rates: a two-proportion z-test or chi-square test, and absolute versus relative lift',
        'Confidence interval for the difference: read whether it excludes zero and how wide it is',
        'Practical significance: compare the interval with the smallest effect worth shipping',
        'Peeking: why repeated looks inflate false positives, and sequential testing as the fix',
        'Multiple comparisons: many metrics, variants or segments, and corrections such as Bonferroni',
        'Sample ratio mismatch: test the observed split with a chi-square test before reading any metric',
        'Novelty and primacy effects: watch the effect over time, and why some changes need longer tests',
        'Variance reduction: CUPED uses pre-experiment data to narrow intervals with the same sample',
      ],
      tasks: [
        {
          key: 'practice-read-results',
          kind: 'practice',
          title:
            'Analyse a hypothetical test of 50,000 users per group: compute the lift, z-test, interval and an SRM check',
          minutes: 35,
        },
        {
          key: 'practice-peeking-sim',
          kind: 'practice',
          title: 'Simulate A/A tests checked every day and count how often peeking finds a false winner',
          minutes: 30,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'A 50/50 test ends with 50,000 users in A and 47,000 in B. What should you do first?',
          options: [
            'Ship B if its conversion is higher',
            'Investigate a sample ratio mismatch before reading results',
            'Extend the test by a week',
            'Remove 3,000 users from A',
          ],
          answer: 1,
          why: 'A gap that large in a 50/50 split is very unlikely by chance; it signals a bug in assignment or logging that can bias every metric.',
        },
        {
          q: 'The difference in conversion has a 95% CI of +0.1 to +3.9 points. Which reading is correct?',
          options: [
            'The effect is exactly 2 points',
            'The result is not significant',
            'The variant is worse',
            'The effect is likely positive but its size is uncertain',
          ],
          answer: 3,
          why: 'The interval excludes zero, so it is significant at 5%, but the true lift could be anywhere from tiny to large.',
        },
      ],
    },
  ],

  'product-analytics': [
    {
      key: 'product-analytics',
      title: 'Product metrics, event tracking and funnels',
      min: 40,
      sum: 'Product analytics explains how users move through a product. It starts with a **tracking plan**: consistently named events with properties and a user ID. On top of those events you define metrics such as active users and a **North Star metric**, and build **funnels** that show where users drop off between steps.',
      pts: [
        'A tracking plan names each event, its properties and when it fires, before engineers build it.',
        'North Star = the value users get, supported by a few input metrics teams can move.',
        'Funnel conversion depends on the step order and the time window you choose.',
        'DAU/MAU (stickiness) shows how often monthly users return.',
      ],
      learn: [
        'Event tracking: object_action names such as order_placed, event properties and user properties',
        'User identity: anonymous IDs, merging them with a user ID at sign-up, and why it matters for counts',
        'Activity metrics: DAU, WAU, MAU and stickiness (DAU/MAU), and defining what "active" means',
        'North Star metric: a single measure of delivered value with three or four input metrics beneath it',
        'Funnels: step-to-step and overall conversion, conversion windows and strict versus any-order steps',
        'Diagnosing drop-off: segment a funnel by platform, source or city to find where users leave',
        'Frameworks: AARRR (acquisition, activation, retention, referral, revenue) and vanity versus actionable metrics',
      ],
      tasks: [
        {
          key: 'practice-tracking-plan',
          kind: 'practice',
          title:
            'Write a tracking plan of 10 events for a college events app, with names, properties and the funnel they feed',
          minutes: 30,
        },
        {
          key: 'practice-funnel-sql',
          kind: 'practice',
          title:
            'From an events table, compute a 4-step sign-up funnel in SQL or pandas with step and overall conversion',
          minutes: 35,
        },
      ],
      quiz: [
        {
          q: 'A funnel has 10,000 visitors, 4,000 sign-ups and 1,000 first orders. What is the sign-up to order conversion?',
          options: ['10%', '40%', '25%', '4%'],
          answer: 2,
          why: 'Step conversion = 1,000 / 4,000 = 25%. Overall visitor to order conversion would be 10%.',
        },
        {
          q: 'Which is the best North Star metric for a food delivery app?',
          options: [
            'App downloads',
            'Orders delivered to customers each week',
            'Page views',
            'Number of restaurants listed',
          ],
          answer: 1,
          why: 'It reflects value delivered to users and grows with real usage. Downloads and page views are vanity metrics.',
        },
      ],
    },
    {
      key: 'product-analytics-retention',
      title: 'Cohorts, retention curves and engagement analysis',
      depth: 'standard',
      min: 40,
      sum: 'Retention shows whether users keep getting value. Group users into **cohorts** by sign-up week, track what share return in later periods, and read the **retention curve**: a curve that flattens means a group of users has found lasting value. Segment cohorts and track feature adoption to find what drives the users who stay.',
      pts: [
        'A healthy retention curve flattens; one that keeps falling towards zero signals no product fit.',
        'Compare cohorts over time: newer cohorts retaining better means the product is improving.',
        'State the retention definition: N-day, unbounded or bracketed.',
        'Behaviour linked to retention is a hypothesis; confirm it with an experiment.',
      ],
      learn: [
        'Cohorts: group users by first activity week or month, or by acquisition channel',
        'Retention definitions: N-day (on exactly day N), unbounded (on or after day N) and bracketed (within a range)',
        'Cohort table: read the triangle chart by row (one cohort over time) and by column (cohorts at the same age)',
        'Retention curves: flattening versus decaying curves and what each says about product fit',
        'Churn and resurrection: users who stop and users who come back, and how they change active-user counts',
        'Feature adoption and segmentation: compare retention of users who used a feature with those who did not',
        'Cohort SQL: compute a weekly retention table from an events table with date truncation and a self-join',
      ],
      tasks: [
        {
          key: 'build-cohort-table',
          kind: 'build',
          title: 'Build a weekly retention cohort table and curve from a learning app’s events table in SQL or pandas',
          minutes: 45,
        },
      ],
      quiz: [
        {
          q: 'Week-4 retention is 22% for January sign-ups and 30% for March sign-ups. What does that suggest?',
          options: [
            'March users were counted twice',
            'Retention is falling',
            'Nothing; cohorts cannot be compared',
            'Recent product or acquisition changes may be improving retention',
          ],
          answer: 3,
          why: 'Comparing cohorts at the same age shows trend over time; a higher rate for newer cohorts suggests improvement worth investigating.',
        },
        {
          q: 'Users who join a study group retain better. What is the right next step?',
          options: [
            'Test prompting users to join a group to see whether it causes higher retention',
            'Force every user into a group immediately',
            'Conclude groups cause retention',
            'Ignore it because it is only a correlation',
          ],
          answer: 0,
          why: 'Engaged users may both join groups and stay anyway. An experiment checks whether the behaviour causes retention.',
        },
      ],
    },
  ],
};
