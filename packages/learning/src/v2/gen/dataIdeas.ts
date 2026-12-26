/**
 * Data analysis and ML project ideas on public datasets, described in words
 * (no links). Keys are part of saved project ids: never rename or remove one.
 */
import type { DataIdea } from './types';

export const DATA_IDEAS: DataIdea[] = [
  {
    key: 'ipl-matches',
    title: 'IPL match analysis',
    pitch:
      'Find out what really wins IPL matches: toss decisions, venues, chasing versus defending and the most consistent players.',
    why: 'Cricket data is familiar to every Indian interviewer, so your insights land straight away.',
    dataset:
      'One row per IPL match (2008 onwards) with season, city, venue, teams, toss winner and decision, winner, result margin and player of the match; a second file has ball-by-ball deliveries.',
    source: 'Search Kaggle for "IPL complete dataset 2008-2024" and download the matches and deliveries CSV files.',
    questions: [
      'Does winning the toss change the chance of winning the match?',
      'Which venues favour chasing teams?',
      'Which teams improved or declined most across seasons?',
      'Who are the most consistent batters by average and strike rate?',
      'How has the average first-innings score changed over the years?',
    ],
    target: 'which team wins a match from pre-match information',
    task: 'classification',
    metric: 'accuracy against a "toss winner wins" baseline',
    kinds: ['data', 'ml'],
    tags: ['sports', 'cricket', 'india'],
  },
  {
    key: 'house-prices',
    title: 'House price prediction',
    pitch:
      'Estimate flat prices in Indian cities from size, location and amenities, and explain which features move the price most.',
    why: 'A clean regression project that shows feature engineering, validation and honest error reporting.',
    dataset:
      'One row per listed flat with city, locality, area in square feet, bedrooms, bathrooms, furnishing, floor, age of the building and listed price.',
    source:
      'Search Kaggle for "India house price dataset" (several city-wise listing datasets exist) and download the CSV.',
    questions: [
      'How does price per square foot vary across cities and localities?',
      'How much does an extra bedroom add, holding area constant?',
      'Do furnished flats cost more per square foot?',
      'Which listings look like outliers or data-entry errors?',
    ],
    target: 'the listed price of a flat',
    task: 'regression',
    metric: 'mean absolute error in lakh rupees',
    kinds: ['data', 'ml'],
    tags: ['real estate', 'regression', 'india'],
  },
  {
    key: 'startup-funding',
    title: 'Indian startup funding trends',
    pitch:
      'Map where Indian startup money went: which sectors, cities and investors led funding rounds and how deal sizes changed over time.',
    why: 'Startup funding is a hot interview topic, and the messy names and amounts teach real data cleaning.',
    dataset:
      'One row per funding round with date, startup name, industry vertical, sub-vertical, city, investor names, investment type (seed, private equity and so on) and amount in US dollars, which is often missing.',
    source: 'Search Kaggle for "Indian startup funding" and download the CSV of funding rounds.',
    questions: [
      'Which industry verticals raised the most money and the most rounds?',
      'How do Bengaluru, Mumbai and Delhi NCR compare on deal count and total amount?',
      'Which investors appear in the most rounds?',
      'How did the number of seed rounds change year by year?',
      'How many rounds have no disclosed amount, and does that differ by investment type?',
    ],
    kinds: ['data'],
    tags: ['startups', 'finance', 'india'],
  },
  {
    key: 'crop-production',
    title: 'Crop production across India',
    pitch:
      'Explore what each Indian state and district grows, in which season, and how yield per hectare has moved over the years.',
    why: 'Agriculture data from the government shows you can handle large, uneven public datasets.',
    dataset:
      'One row per district, crop year, season and crop with state name, district name, area cultivated in hectares and production (units vary by crop, and some values are missing).',
    source:
      'Open Government Data Platform India: search "district-wise season-wise crop production"; also on Kaggle as "Crop Production in India".',
    questions: [
      'Which states produce the most rice and wheat, and how has that changed?',
      'How does yield per hectare vary across districts for the same crop?',
      'Which crops are grown in the kharif versus rabi season in each state?',
      'Which districts show the steadiest growth in cultivated area?',
      'Where are production values missing or zero, and how should they be handled?',
    ],
    kinds: ['data'],
    tags: ['agriculture', 'government', 'india'],
  },
  {
    key: 'india-rainfall',
    title: 'A century of Indian rainfall',
    pitch:
      'Study more than a hundred years of monthly rainfall by meteorological subdivision and look for monsoon patterns, droughts and long-term shifts.',
    why: 'Long time series teach resampling, rolling averages and careful claims about climate trends.',
    dataset:
      'One row per meteorological subdivision and year (from 1901) with rainfall in millimetres for each month, the annual total and seasonal totals such as June to September.',
    source:
      'Search Kaggle for "Rainfall in India 1901-2015"; the original is on the Open Government Data Platform India.',
    questions: [
      'What share of annual rainfall falls in the June to September monsoon in each subdivision?',
      'Which subdivisions have the most variable rainfall from year to year?',
      'Which years were drought years across most of the country?',
      'Is there a visible trend in monsoon rainfall over the decades?',
    ],
    kinds: ['data'],
    tags: ['climate', 'weather', 'india'],
  },
  {
    key: 'lok-sabha-2019',
    title: 'Lok Sabha 2019 candidates',
    pitch:
      'Analyse who stood and who won in the 2019 general election: parties, education, declared assets, criminal cases and winning margins.',
    why: 'Civic data with a clear story; you practise grouping, ratios and presenting sensitive findings fairly.',
    dataset:
      'One row per candidate with state, constituency, name, party, winner flag, gender, age, category, education, criminal cases, declared assets and liabilities, and votes received.',
    source: 'Search Kaggle for "Indian candidates for general election 2019".',
    questions: [
      'How does the share of winners vary with declared assets?',
      'Do candidates with criminal cases win more or less often than others?',
      'How many women contested and won, by party and state?',
      'Which constituencies had the narrowest winning margins?',
      'How does education level differ between winners and other candidates?',
    ],
    kinds: ['data'],
    tags: ['elections', 'politics', 'india'],
  },
  {
    key: 'census-districts',
    title: 'India census 2011 by district',
    pitch:
      'Compare Indian districts on literacy, sex ratio, workers and household amenities, and find where development gaps are largest.',
    why: 'Census data trains you to build fair per-capita measures instead of comparing raw totals.',
    dataset:
      'One row per district with state, population by sex, literate population, scheduled caste and tribe counts, workers, religion counts, age groups and households with amenities such as electricity, LPG and internet.',
    source: 'Search Kaggle for "India census 2011" and download the district-wise CSV.',
    questions: [
      'Which districts have the largest gap between male and female literacy?',
      'How does the sex ratio vary across states?',
      'Is household internet access linked to literacy at the district level?',
      'Which districts lag furthest behind their state average on electricity?',
    ],
    kinds: ['data'],
    tags: ['census', 'government', 'india'],
  },
  {
    key: 'railway-timetable',
    title: 'Indian Railways timetable',
    pitch:
      'Turn the Indian Railways timetable into insights: the busiest junctions, the longest routes and the slowest and fastest trains.',
    why: 'Times that cross midnight and route sequences make a good test of careful data handling.',
    dataset:
      'One row per train stop with train number and name, stop sequence, station code and name, arrival and departure times, distance from source, and source and destination stations.',
    source: 'Search Kaggle for "Indian Railways time table for trains available for reservation".',
    questions: [
      'Which stations are served by the most trains?',
      'Which trains cover the longest distance end to end?',
      'What is the average scheduled speed of each train, and which are slowest?',
      'How long do trains usually halt at major junctions?',
    ],
    kinds: ['data'],
    tags: ['transport', 'railways', 'india'],
  },
  {
    key: 'upi-growth',
    title: 'UPI growth month by month',
    pitch:
      'Chart the growth of UPI payments from launch to today: transaction volume, value, average ticket size and the number of banks live.',
    why: 'Payments are central to Indian fintech interviews, and a small table rewards clear charts.',
    dataset:
      'One row per month with the number of banks live on UPI, transaction volume in millions and transaction value in crore rupees, as published by NPCI.',
    source: 'NPCI website: the "UPI Product Statistics" page; copy the monthly table into a CSV.',
    questions: [
      'How has monthly transaction volume grown year on year?',
      'How has the average value per transaction changed over time?',
      'Are there months, such as festival seasons, with unusual jumps?',
      'How closely does the number of live banks track volume growth?',
    ],
    kinds: ['data'],
    tags: ['payments', 'fintech', 'india'],
  },
  {
    key: 'world-happiness',
    title: 'World Happiness Report',
    pitch:
      'Compare countries on happiness scores and the factors behind them, and see where India stands against its neighbours.',
    why: 'Small, clean data that rewards good charts and honest talk about correlation versus cause.',
    dataset:
      'One row per country per report year with happiness score and rank plus GDP per capita, social support, healthy life expectancy, freedom, generosity and perceived corruption (column names differ between years).',
    source: 'Search Kaggle for "World Happiness Report" and download the yearly CSV files.',
    questions: [
      'Which factors correlate most strongly with the happiness score?',
      "How has India's rank changed across report years?",
      'Which countries rose or fell the most between the first and latest years?',
      'How do regions compare on social support and freedom?',
    ],
    kinds: ['data'],
    tags: ['wellbeing', 'economics', 'global'],
  },
  {
    key: 'olympic-history',
    title: '120 years of the Olympics',
    pitch:
      'Explore more than a century of Olympic athletes and medals: which countries dominate which sports, and how athletes have changed.',
    why: 'Joining tables and counting medals correctly (team events!) is a classic analysis trap to master.',
    dataset:
      'One row per athlete per event with name, sex, age, height, weight, team, NOC code, games, year, season, host city, sport, event and medal (if any); a second file maps NOC codes to regions.',
    source: 'Search Kaggle for "120 years of Olympic history: athletes and results".',
    questions: [
      'Which countries have won the most medals in each sport?',
      'How has the share of women athletes changed over time?',
      'How do the age and height of medallists differ across sports?',
      'How has India performed across Summer Games, and in which sports?',
      'Why do team events inflate medal counts, and how do you correct for it?',
    ],
    kinds: ['data'],
    tags: ['sports', 'history', 'global'],
  },
  {
    key: 'netflix-titles',
    title: 'Netflix catalogue analysis',
    pitch:
      'Dig into the Netflix catalogue: movies versus shows, top countries and genres, how fast titles are added and how much is Indian content.',
    why: 'Text-heavy columns (cast, genres, durations) give good practice in splitting and reshaping data.',
    dataset:
      'One row per title with type (movie or TV show), title, director, cast, country, date added, release year, rating, duration (minutes or seasons), genres and a short description.',
    source: 'Search Kaggle for "Netflix movies and TV shows" and download the titles CSV.',
    questions: [
      'How has the mix of movies and TV shows added changed by year?',
      'Which countries contribute the most titles, and where does India rank?',
      'Which genres are most common for Indian titles?',
      'How old are titles when they are added to the catalogue?',
      'Which directors appear most often?',
    ],
    kinds: ['data'],
    tags: ['entertainment', 'streaming', 'text'],
  },
  {
    key: 'titanic',
    title: 'Titanic survival',
    pitch:
      'Find out who survived the Titanic and why, then build a model that predicts survival from passenger details.',
    why: 'The classic first ML project: a full workflow you can explain end to end in any interview.',
    dataset:
      'One row per passenger with passenger id, survived flag, ticket class, name, sex, age, siblings or spouses aboard, parents or children aboard, ticket number, fare, cabin and port of embarkation.',
    source: 'Kaggle competition "Titanic - Machine Learning from Disaster"; download train.csv and test.csv.',
    questions: [
      'How did survival rates differ by sex and ticket class?',
      'Did children have a better chance of survival?',
      'How should missing ages and cabins be handled?',
      'Do titles extracted from names (Mr, Mrs, Master) add information?',
    ],
    target: 'whether a passenger survived',
    task: 'classification',
    metric: 'accuracy against a "women survive" baseline',
    kinds: ['data', 'ml'],
    tags: ['classification', 'beginner', 'history'],
  },
  {
    key: 'card-fraud',
    title: 'Credit card fraud detection',
    pitch:
      'Detect fraudulent card transactions in a heavily imbalanced dataset, and learn why accuracy is the wrong measure here.',
    why: 'Imbalanced classification and threshold choice are exactly what fintech interviewers probe.',
    dataset:
      'One row per card transaction by European cardholders over two days with seconds since the first transaction, 28 anonymised PCA features (V1 to V28), amount and a fraud class label.',
    source: 'Search Kaggle for "Credit Card Fraud Detection" (the dataset from ULB).',
    questions: [
      'What share of transactions are fraud, and why does that matter?',
      'Do fraudulent transactions differ in amount from normal ones?',
      'Is there a time-of-day pattern in fraud?',
      'How do precision and recall trade off as the threshold changes?',
    ],
    target: 'whether a transaction is fraudulent',
    task: 'classification',
    metric: 'area under the precision-recall curve',
    kinds: ['data', 'ml'],
    tags: ['fraud', 'finance', 'imbalanced'],
  },
  {
    key: 'telecom-churn',
    title: 'Telecom customer churn',
    pitch:
      'Find which telecom customers are likely to leave and what drives churn: contract type, tenure, charges or services.',
    why: 'Churn is a standard business ML problem, and explaining the drivers matters as much as the model.',
    dataset:
      'One row per customer with demographics, tenure in months, phone and internet services, add-ons, contract type, paperless billing, payment method, monthly and total charges and a churn flag.',
    source: 'Search Kaggle for "Telco Customer Churn" (the IBM sample dataset).',
    questions: [
      'How does churn differ between month-to-month and longer contracts?',
      'Do customers churn more in their first months?',
      'Which payment methods have the highest churn?',
      'Are fibre internet customers more likely to leave?',
    ],
    target: 'whether a customer churns',
    task: 'classification',
    metric: 'recall on churners at a fixed precision, plus ROC AUC',
    kinds: ['data', 'ml'],
    tags: ['churn', 'business', 'classification'],
  },
  {
    key: 'online-retail',
    title: 'Online retail customer segments',
    pitch: 'Analyse a year of online store invoices and group customers into segments by recency, frequency and spend.',
    why: 'RFM segmentation is a real marketing technique and shows you can turn transactions into customers.',
    dataset:
      'One row per invoice line from a UK-based online gift retailer with invoice number, stock code, description, quantity, invoice date, unit price, customer id and country; cancellations start with "C".',
    source: 'UCI Machine Learning Repository: "Online Retail".',
    questions: [
      'Which products and countries bring in the most revenue?',
      'How do sales vary by month, weekday and hour?',
      'What share of revenue comes from the top tenth of customers?',
      'How many invoices are cancellations, and which products are returned most?',
    ],
    target: 'customer segments from recency, frequency and monetary value',
    task: 'clustering',
    metric: 'silhouette score plus a readable profile of each segment',
    kinds: ['data', 'ml'],
    tags: ['e-commerce', 'retail', 'clustering'],
  },
  {
    key: 'nyc-taxi-trips',
    title: 'New York taxi trip duration',
    pitch:
      'Predict how long a New York taxi ride will take from pickup time and location, and map where and when traffic is worst.',
    why: 'Location and time features teach feature engineering that transfers to any delivery or mobility role.',
    dataset:
      'One row per taxi trip with vendor id, pickup and drop-off date-times, passenger count, pickup and drop-off longitude and latitude, a store-and-forward flag and trip duration in seconds.',
    source: 'Kaggle competition "New York City Taxi Trip Duration"; download train.csv.',
    questions: [
      'How does average trip duration vary by hour and day of week?',
      'How well does straight-line distance explain duration?',
      'Which trips are impossible (zero distance or many hours) and should be removed?',
      'Where are the busiest pickup areas at night?',
    ],
    target: 'the duration of a taxi trip',
    task: 'regression',
    metric: 'root mean squared log error',
    kinds: ['data', 'ml'],
    tags: ['transport', 'geospatial', 'regression'],
  },
  {
    key: 'zomato-bangalore',
    title: 'Zomato Bengaluru restaurants',
    pitch:
      "Explore Bengaluru's restaurant scene on Zomato and predict a restaurant's rating from its location, cuisines, cost and services.",
    why: 'Food delivery companies hire many Indian graduates, and this data needs real cleaning.',
    dataset:
      'One row per restaurant listing with name, location, online order and table booking flags, rating (text like "4.1/5"), votes, restaurant type, cuisines, approximate cost for two, dishes liked and listing type.',
    source: 'Search Kaggle for "Zomato Bangalore restaurants".',
    questions: [
      'Which localities have the most restaurants and the highest ratings?',
      'Do restaurants with online ordering get better ratings?',
      'How does cost for two relate to rating?',
      'Which cuisines are most common, and which rate best?',
    ],
    target: 'the rating of a restaurant',
    task: 'regression',
    metric: 'mean absolute error in rating points',
    kinds: ['data', 'ml'],
    tags: ['food', 'business', 'india'],
  },
  {
    key: 'used-cars',
    title: 'Used car price prediction',
    pitch:
      'Predict the resale price of used cars listed on CarDekho from age, kilometres driven, fuel, transmission and engine details.',
    why: 'Mixed text and numeric columns (like "1248 CC") make a solid cleaning plus regression project.',
    dataset:
      'One row per listed car with name, year, selling price in rupees, kilometres driven, fuel type, seller type, transmission, owner count and, in the larger file, mileage, engine, max power and seats.',
    source: 'Search Kaggle for "Vehicle dataset from CarDekho" and use the larger car details file.',
    questions: [
      'How fast do cars lose value with age?',
      'Do automatic cars hold their value better than manual ones?',
      'How do diesel and petrol cars compare on resale price?',
      'Which brands keep the highest share of their value?',
    ],
    target: 'the selling price of a used car',
    task: 'regression',
    metric: 'mean absolute percentage error',
    kinds: ['data', 'ml'],
    tags: ['automobiles', 'regression', 'india'],
  },
  {
    key: 'india-air-quality',
    title: 'Air quality in Indian cities',
    pitch:
      'Compare air pollution across Indian cities, see the effect of seasons and the 2020 lockdown, and forecast next-day AQI.',
    why: 'A public health topic with time series, missing values and a clear before-and-after story.',
    dataset:
      'One row per city per day (2015 to 2020) with PM2.5, PM10, NO, NO2, NOx, NH3, CO, SO2, O3, benzene, toluene, xylene, AQI and AQI category; hourly and station-level files also exist.',
    source: 'Search Kaggle for "Air Quality Data in India (2015 - 2020)" and use the city-day file.',
    questions: [
      'Which cities have the worst average AQI, and in which months?',
      'How did pollution change during the 2020 lockdown?',
      'Which pollutant drives AQI in each city?',
      'How much data is missing per city, and how does that affect comparisons?',
    ],
    target: "the next day's AQI for a city",
    task: 'forecasting',
    metric: 'mean absolute error against a "same as today" baseline',
    kinds: ['data', 'ml'],
    tags: ['environment', 'health', 'india'],
  },
  {
    key: 'indian-movies',
    title: 'Indian movies on IMDb',
    pitch:
      "Analyse decades of Indian films on IMDb: genres, directors, runtimes and ratings, then predict a film's rating.",
    why: 'A fun dataset with real messiness: text years, durations in strings and multi-genre fields.',
    dataset:
      'One row per Indian film with name, year, duration, genres, IMDb rating, number of votes, director and three lead actors; many rows have missing ratings or durations.',
    source: 'Search Kaggle for "IMDb India movies".',
    questions: [
      'How have average runtimes changed over the decades?',
      'Which genres rate best and which get the most votes?',
      'Which directors have the highest average rating with at least five films?',
      'Do films with more votes tend to rate higher?',
    ],
    target: 'the IMDb rating of a film',
    task: 'regression',
    metric: 'mean absolute error in rating points',
    kinds: ['data', 'ml'],
    tags: ['movies', 'entertainment', 'india'],
  },
  {
    key: 'bank-marketing',
    title: 'Bank term deposit campaign',
    pitch:
      'Predict which bank customers will subscribe to a term deposit after a phone campaign, and decide who is worth calling.',
    why: 'Teaches data leakage: the call duration column looks predictive but is unknown before the call.',
    dataset:
      "One row per customer contact from a Portuguese bank's phone campaigns with age, job, marital status, education, default, balance, loans, contact type, month, call duration, campaign contacts, previous outcome and subscribed (yes or no).",
    source: 'UCI Machine Learning Repository: "Bank Marketing".',
    questions: [
      'Which jobs and age groups subscribe most often?',
      'Does the number of calls in a campaign help or hurt?',
      'How does the outcome of a previous campaign affect this one?',
      'Why must call duration be left out of a realistic model?',
    ],
    target: 'whether a customer subscribes to a term deposit',
    task: 'classification',
    metric: 'ROC AUC and precision in the top tenth of scores',
    kinds: ['data', 'ml'],
    tags: ['banking', 'marketing', 'classification'],
  },
  {
    key: 'student-grades',
    title: 'Student performance',
    pitch:
      'Find out what influences secondary school grades, from study time and failures to family and free time, and predict final marks.',
    why: 'Education data is relatable and lets you show care with small samples and fair interpretation.',
    dataset:
      "One row per student from two Portuguese schools with school, sex, age, address, family size, parents' education and jobs, study time, past failures, support, activities, absences and grades G1, G2 and G3.",
    source: 'UCI Machine Learning Repository: "Student Performance" (separate maths and Portuguese files).',
    questions: [
      'How strongly do earlier grades predict the final grade?',
      'Does weekly study time relate to better results?',
      'How do past failures and absences relate to final grades?',
      'Is there a gap between urban and rural students?',
    ],
    target: "a student's final grade (G3)",
    task: 'regression',
    metric: 'mean absolute error in grade points, with and without G1 and G2',
    kinds: ['data', 'ml'],
    tags: ['education', 'regression', 'students'],
  },
  {
    key: 'heart-disease',
    title: 'Heart disease prediction',
    pitch:
      'Predict the presence of heart disease from clinical measurements and explain which signs matter most, with honest limits.',
    why: 'Small medical data teaches cross-validation, interpretability and why false negatives cost more.',
    dataset:
      'One row per patient (Cleveland data) with age, sex, chest pain type, resting blood pressure, cholesterol, fasting blood sugar, resting ECG, maximum heart rate, exercise angina, ST depression, slope, vessels and thal.',
    source: 'UCI Machine Learning Repository: "Heart Disease"; Kaggle also has cleaned copies with a 0/1 target.',
    questions: [
      'How do age and maximum heart rate differ between patients with and without disease?',
      'Which chest pain types are most linked to disease?',
      'Are there implausible values (such as zero cholesterol) to fix?',
      'Which features does a simple model rely on most?',
    ],
    target: 'whether a patient has heart disease',
    task: 'classification',
    metric: 'recall and ROC AUC with cross-validation',
    kinds: ['data', 'ml'],
    tags: ['health', 'medical', 'classification'],
  },
  {
    key: 'loan-approval',
    title: 'Home loan approval',
    pitch:
      'Predict whether a home loan application is approved from income, credit history and property area, and check the model for unfair bias.',
    why: 'A lending problem with Indian context that invites a thoughtful discussion of fairness.',
    dataset:
      'One row per loan application with gender, marital status, dependants, education, self-employment, applicant and co-applicant income, loan amount, loan term, credit history, property area and loan status.',
    source: 'Search Kaggle for "Loan Prediction Problem Dataset" (the Analytics Vidhya practice problem).',
    questions: [
      'How much does credit history alone explain approval?',
      'Does approval differ between urban, semi-urban and rural property areas?',
      'Is combined household income a better feature than applicant income?',
      'Do approval rates differ by gender, and what would that mean for a model?',
    ],
    target: 'whether a loan is approved',
    task: 'classification',
    metric: 'accuracy against a credit-history-only baseline',
    kinds: ['data', 'ml'],
    tags: ['lending', 'finance', 'india'],
  },
  {
    key: 'mall-customers',
    title: 'Mall customer segmentation',
    pitch: 'Group shoppers by age, income and spending score into clear segments a marketing team could actually use.',
    why: 'The friendliest way to learn clustering, choosing k and describing clusters in plain words.',
    dataset:
      'One row per mall customer with customer id, gender, age, annual income in thousands of dollars and a spending score from 1 to 100 assigned by the mall.',
    source: 'Search Kaggle for "Mall Customer Segmentation Data".',
    questions: [
      'How are age, income and spending score distributed?',
      'Is spending score related to income or to age?',
      'How many natural customer groups are there?',
      'How would you describe and name each segment for a marketer?',
    ],
    target: 'customer segments from age, income and spending score',
    task: 'clustering',
    metric: 'silhouette score plus elbow plot to choose k',
    kinds: ['data', 'ml'],
    tags: ['clustering', 'marketing', 'beginner'],
  },
  {
    key: 'nifty-stocks',
    title: 'NIFTY 50 stock prices',
    pitch:
      'Analyse two decades of daily prices for NIFTY 50 companies: returns, volatility and crashes, then test whether prices can be forecast.',
    why: 'Shows time-series care: no shuffling, honest baselines and why beating "tomorrow = today" is hard.',
    dataset:
      'One row per stock per trading day with date, symbol, previous close, open, high, low, last, close, VWAP, volume, turnover, trades and deliverable volume; one CSV per company.',
    source: 'Search Kaggle for "NIFTY-50 Stock Market Data (2000 - 2021)".',
    questions: [
      'Which stocks gave the best and worst returns over the period?',
      'How did volatility change during 2008 and 2020?',
      'How correlated are daily returns of banking stocks?',
      'Does the deliverable volume share say anything about later price moves?',
    ],
    target: "the next day's closing price or return of a stock",
    task: 'forecasting',
    metric: 'mean absolute error against a "no change" baseline',
    kinds: ['data', 'ml'],
    tags: ['stocks', 'finance', 'india'],
  },
  {
    key: 'bike-sharing',
    title: 'Bike sharing demand',
    pitch: 'Explain and predict hourly bike rental demand from season, weather, time of day and working days.',
    why: 'Clean time-based data that shows how daily and weekly cycles drive real demand models.',
    dataset:
      'One row per hour (2011 to 2012, Washington DC) with date, season, year, month, hour, holiday, weekday, working day, weather situation, temperature, feels-like temperature, humidity, wind speed and casual, registered and total rentals.',
    source: 'UCI Machine Learning Repository: "Bike Sharing Dataset" (use the hourly file).',
    questions: [
      'How does demand change across the hours of working days versus weekends?',
      'How much do rain and temperature reduce rentals?',
      'How do casual and registered riders behave differently?',
      'How much did demand grow from the first year to the second?',
    ],
    target: 'the number of bikes rented in an hour',
    task: 'regression',
    metric: 'root mean squared log error on a time-based test split',
    kinds: ['data', 'ml'],
    tags: ['transport', 'demand', 'regression'],
  },
  {
    key: 'campus-placement',
    title: 'Campus placement outcomes',
    pitch:
      'Find what links to getting placed in an Indian college: school and degree marks, work experience, specialisation and test scores.',
    why: 'A placement dataset is close to home for every student and makes an easy story in interviews.',
    dataset:
      'One row per MBA student with gender, 10th and 12th percentages and boards, 12th stream, degree percentage and type, work experience, employability test score, MBA specialisation and percentage, placement status and salary.',
    source: 'Search Kaggle for "Campus Recruitment" (factors affecting campus placement).',
    questions: [
      'How do placed and unplaced students differ on 10th, 12th and degree marks?',
      'Does work experience improve the chance of placement?',
      'Which specialisation has the higher placement rate?',
      'Among placed students, what relates to a higher salary?',
    ],
    target: 'whether a student gets placed',
    task: 'classification',
    metric: 'accuracy and F1 score with cross-validation',
    kinds: ['data', 'ml'],
    tags: ['education', 'placements', 'india'],
  },
  {
    key: 'flipkart-products',
    title: 'Flipkart product catalogue',
    pitch:
      'Analyse Flipkart products by category, brand and discount, then classify products into categories from their names and descriptions.',
    why: 'E-commerce catalogue work blends analysis with practical text classification used by every marketplace.',
    dataset:
      'One row per product with name, category tree (for example "Clothing >> Women\'s Clothing >> ..."), retail and discounted price, rating, brand, description and specifications.',
    source: 'Search Kaggle for "Flipkart products" (the PromptCloud product dataset).',
    questions: [
      'Which top-level categories have the most products?',
      'How deep are discounts by category and brand?',
      'How many products have no rating, and does that vary by category?',
      'Which brands list the most products?',
    ],
    target: 'the top-level category of a product from its name and description',
    task: 'text',
    metric: 'macro F1 score across categories',
    kinds: ['data', 'ml'],
    tags: ['e-commerce', 'text', 'india'],
  },
  {
    key: 'mnist-digits',
    title: 'Handwritten digit recogniser',
    pitch:
      'Train a model to read handwritten digits, starting with a simple baseline and moving to a small convolutional network.',
    why: 'The standard first image task; you learn tensors, training loops and confusion matrices.',
    dataset:
      'Small greyscale images of handwritten digits 0 to 9, each 28 by 28 pixels, with a label per image and standard training and test splits.',
    source: 'Built into Keras and torchvision as "MNIST"; also the Kaggle competition "Digit Recognizer".',
    questions: [
      'How well does a simple logistic regression do as a baseline?',
      'Which digits are most often confused with each other?',
      'How much does a small CNN improve on a dense network?',
      'What do the misclassified images look like?',
    ],
    target: 'the digit shown in an image',
    task: 'image',
    metric: 'test accuracy and a confusion matrix',
    kinds: ['ml'],
    tags: ['vision', 'deep learning', 'beginner'],
  },
  {
    key: 'fashion-mnist',
    title: 'Fashion item classifier',
    pitch:
      'Classify small images of clothing such as shirts, trainers and bags, a harder drop-in replacement for handwritten digits.',
    why: 'Harder than MNIST, so the gains from CNNs and augmentation are easier to show.',
    dataset:
      'Greyscale 28 by 28 pixel images of Zalando products in ten classes (T-shirt, trouser, pullover, dress, coat, sandal, shirt, sneaker, bag, ankle boot) with standard training and test splits.',
    source: 'Built into Keras and torchvision as "Fashion-MNIST"; also on Kaggle as "Fashion MNIST".',
    questions: [
      'Which classes are hardest to tell apart, and why?',
      'How much does a CNN beat a dense network?',
      'Does dropout or data augmentation reduce overfitting?',
      'What do the most confident wrong predictions look like?',
    ],
    target: 'the clothing class of an image',
    task: 'image',
    metric: 'test accuracy and per-class recall',
    kinds: ['ml'],
    tags: ['vision', 'deep learning', 'fashion'],
  },
  {
    key: 'cifar-10',
    title: 'CIFAR-10 image classifier',
    pitch:
      'Build a colour image classifier for ten everyday classes such as aeroplanes, cats and lorries, then try transfer learning.',
    why: 'Small colour images make CNN training, augmentation and transfer learning practical on a laptop.',
    dataset:
      'Colour images of 32 by 32 pixels in ten classes (aeroplane, automobile, bird, cat, deer, dog, frog, horse, ship, truck) with standard training and test splits.',
    source: 'Built into Keras and torchvision as "CIFAR-10"; also on Kaggle.',
    questions: [
      'How does a small CNN trained from scratch perform?',
      'Which classes are confused most often (for example cats and dogs)?',
      'How much does data augmentation help?',
      'How does a pretrained model compare when fine-tuned?',
    ],
    target: 'the object class of an image',
    task: 'image',
    metric: 'test accuracy and a confusion matrix',
    kinds: ['ml'],
    tags: ['vision', 'deep learning', 'cnn'],
  },
  {
    key: 'sms-spam',
    title: 'SMS spam filter',
    pitch:
      'Build a spam filter for text messages, from word counts and naive Bayes to a stronger model, and inspect its mistakes.',
    why: 'Short, clean text makes it the easiest way to learn the full NLP pipeline.',
    dataset: 'One row per SMS message in English with a label (ham or spam) and the message text.',
    source: 'UCI Machine Learning Repository: "SMS Spam Collection"; also on Kaggle as "SMS Spam Collection Dataset".',
    questions: [
      'What share of messages are spam?',
      'Which words and features (numbers, links, length) mark spam?',
      'How does naive Bayes compare with logistic regression on TF-IDF?',
      'Which genuine messages get flagged as spam, and why?',
    ],
    target: 'whether a message is spam',
    task: 'text',
    metric: 'precision and recall on spam, plus F1 score',
    kinds: ['ml'],
    tags: ['nlp', 'text', 'beginner'],
  },
  {
    key: 'movie-sentiment',
    title: 'Movie review sentiment',
    pitch:
      'Classify IMDb movie reviews as positive or negative, comparing a TF-IDF baseline with a fine-tuned transformer.',
    why: 'Sentiment analysis is the standard NLP interview project, and the baseline-versus-transformer story is clear.',
    dataset:
      'One row per IMDb movie review with the full review text (often several paragraphs, with HTML line breaks) and a sentiment label, positive or negative, balanced between the two.',
    source:
      'Search Kaggle for "IMDB Dataset of 50K Movie Reviews"; the original is the Stanford "Large Movie Review Dataset".',
    questions: [
      'Which words push predictions most towards positive or negative?',
      'How does review length relate to errors?',
      'How much does a pretrained transformer improve on TF-IDF with logistic regression?',
      'How does the model handle sarcasm and negation?',
    ],
    target: 'whether a review is positive or negative',
    task: 'text',
    metric: 'test accuracy and F1 score',
    kinds: ['ml'],
    tags: ['nlp', 'sentiment', 'movies'],
  },
  {
    key: 'fake-news',
    title: 'Fake news detector',
    pitch:
      'Train a classifier to tell real news articles from fake ones, then check whether it learnt the content or just the style of the source.',
    why: 'A great lesson in data leakage: real articles share a giveaway agency byline.',
    dataset: 'Two files of news articles, one fake and one real, each row with title, article text, subject and date.',
    source: 'Search Kaggle for "Fake and real news dataset".',
    questions: [
      'Which words and phrases separate the two classes?',
      'Does removing the news agency byline change accuracy?',
      'How well does a model trained on titles alone perform?',
      'Do subject labels differ between the two files, and is that a leak?',
    ],
    target: 'whether a news article is real or fake',
    task: 'text',
    metric: 'F1 score before and after removing leaky features',
    kinds: ['ml'],
    tags: ['nlp', 'text', 'media'],
  },
  {
    key: 'movielens-recs',
    title: 'Movie recommender',
    pitch:
      'Build a movie recommender from user ratings, starting with popularity and moving to collaborative filtering.',
    why: 'Recommendation is used by every consumer app, and evaluating it well is a common interview question.',
    dataset:
      'One row per rating with user id, movie id, rating from 0.5 to 5 and timestamp; a movies file has title and genres, and a tags file has user-written tags.',
    source: 'GroupLens: "MovieLens Latest Small" dataset (also mirrored on Kaggle as "MovieLens small").',
    questions: [
      'How are ratings distributed per user and per movie?',
      'How well does a "most popular" baseline do?',
      'How does item-based similarity compare with matrix factorisation?',
      'How do you recommend for a brand-new user?',
    ],
    target: 'the movies a user is likely to rate highly',
    task: 'recommendation',
    metric: 'precision at 10 on held-out ratings, plus RMSE',
    kinds: ['ml'],
    tags: ['recommendation', 'movies', 'collaborative filtering'],
  },
  {
    key: 'chest-xray',
    title: 'Pneumonia from chest X-rays',
    pitch:
      'Classify chest X-rays as normal or pneumonia with transfer learning, and be honest about what such a model can and cannot do.',
    why: 'Medical imaging teaches class imbalance, recall-first metrics and responsible claims.',
    dataset:
      'Chest X-ray images of children in folders for training, validation and test, each split into NORMAL and PNEUMONIA; there are more pneumonia images than normal ones.',
    source: 'Search Kaggle for "Chest X-Ray Images (Pneumonia)".',
    questions: [
      'How unbalanced are the classes, and how should training handle it?',
      'Is the tiny validation folder enough, or should you make a new split?',
      'How does a pretrained network compare with a small CNN?',
      'Which images does the model get wrong, and what do saliency maps show?',
    ],
    target: 'whether an X-ray shows pneumonia',
    task: 'image',
    metric: 'recall on pneumonia and ROC AUC on the test folder',
    kinds: ['ml'],
    tags: ['health', 'vision', 'medical'],
  },
  {
    key: 'plant-disease',
    title: 'Plant leaf disease detection',
    pitch:
      'Identify crop diseases from photos of leaves using transfer learning, the kind of tool farmers could use from a phone.',
    why: 'Agritech is growing in India, and this shows you can fine-tune a vision model end to end.',
    dataset:
      'Photos of single leaves on plain backgrounds in folders named by crop and condition (for example tomato early blight, potato late blight, apple healthy) across many classes.',
    source: 'Search Kaggle for "PlantVillage dataset" or "New Plant Diseases Dataset".',
    questions: [
      'How many images are there per class, and which classes are rare?',
      'How does a fine-tuned pretrained model compare with one trained from scratch?',
      'Which diseases are confused most often?',
      'How well does the model handle photos taken outside the lab setting?',
    ],
    target: 'the crop and disease shown on a leaf',
    task: 'image',
    metric: 'top-1 accuracy and macro F1 score',
    kinds: ['ml'],
    tags: ['agriculture', 'vision', 'india'],
  },
  {
    key: 'devanagari-chars',
    title: 'Devanagari character recogniser',
    pitch: 'Recognise handwritten Devanagari consonants and digits, a step towards reading Hindi handwriting.',
    why: 'An Indian-script twist on MNIST that stands out on a CV and has more classes to handle.',
    dataset:
      'Greyscale 32 by 32 pixel images of handwritten Devanagari characters in 46 classes (36 consonants and 10 digits), with separate training and test folders.',
    source: 'UCI Machine Learning Repository: "Devanagari Handwritten Character Dataset"; also on Kaggle.',
    questions: [
      'Which characters are most often confused, and do they look alike?',
      'How does a CNN compare with a dense network on these images?',
      'Does augmentation (small rotations and shifts) help?',
      'How does accuracy on digits compare with accuracy on consonants?',
    ],
    target: 'the Devanagari character in an image',
    task: 'image',
    metric: 'test accuracy and per-class recall',
    kinds: ['ml'],
    tags: ['vision', 'hindi', 'india'],
  },
];
