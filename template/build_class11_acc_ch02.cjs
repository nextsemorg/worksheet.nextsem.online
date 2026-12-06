const path = require('path');
const { buildMathsWorkbook } = require('./maths_workbook_template.cjs');

const CH02_UNITS = [
  {
    bookPage: '25–26 (PDF P.1–2)',
    snipPage: 2,
    section: '2.1 Need for Theory Base & GAAP (Generally Accepted Accounting Principles)',
    exampleQ: 'Sample (P.25–26): Distinguish between Inter-firm comparison and Inter-period comparison. How does GAAP help?',
    exampleSteps: '• <strong>Inter-firm comparison:</strong> Comparing a firm’s performance with other similar firms.<br/>• <strong>Inter-period comparison:</strong> Comparing a firm’s current year performance with its own previous years.<br/>• <strong>GAAP</strong> ensures uniform rules and consistency so both comparisons are reliable.',
    practice: [
      ['1. Define Generally Accepted Accounting Principles (GAAP) and state why they are not static.', 'Rules/guidelines adopted for recording & reporting business transactions to ensure uniformity. Not static because legal, social, economic changes & user needs evolve.'],
      ['2. Which regulatory body in India issues Accounting Standards for standardising accounting policies?', 'The Institute of Chartered Accountants of India (ICAI).'],
      ['3. Why does recording transactions at historical cost bring objectivity to financial statements?', 'Because purchase price is verifiable from documentary evidence like cash receipts and invoices.'],
      ['4. Distinguish briefly between an "Accounting Concept" and an "Accounting Convention".', 'Concept = fundamental assumptions basic to accounting practice; Convention = customs/traditions guiding preparation of financial statements.'],
      ['5. Why is consistency required across identifying, measuring, recording, and reporting?', 'Without consistent policies and practices, financial statements would not be comparable across periods or firms.'],
    ]
  },
  {
    bookPage: '27 (PDF P.3)',
    snipPage: 3,
    section: '2.2 & 2.2.1 Business Entity Concept',
    exampleQ: 'Sample (P.27): Mr. Verma invests ₹5,00,000 into his business and later withdraws ₹20,000 for his daughter’s school fee. Explain treatment.',
    exampleSteps: 'Step 1: Under <strong>Business Entity Concept</strong>, owner and business are two separate entities.<br/>Step 2: ₹5,00,000 invested is recorded as <strong>Capital (liability to owner)</strong>.<br/>Step 3: ₹20,000 withdrawn is <strong>Drawings</strong>, reducing owner’s capital.',
    practice: [
      ['1. Why is Capital treated as a liability of the business towards the owner?', 'Because the business is a separate entity that owes the money invested back to the owner.'],
      ['2. Owner pays ₹8,000 electricity bill of his personal home from his personal bank account. Should it be recorded in business books?', 'No! Personal transactions of the owner that do not involve business funds are not recorded.'],
      ['3. Owner takes ₹12,000 cash from the business till for personal travel. What is this called and how does it affect Capital?', 'Called Drawings; it reduces the owner’s Capital (and business cash).'],
      ['4. Are the personal assets (e.g., personal car) of the proprietor shown in the business Balance Sheet? Why?', 'No, because accounting records only the assets and liabilities of the separate business entity.'],
      ['5. Name any six of the thirteen Basic Accounting Concepts listed on NCERT Page 27.', 'Business entity, Money measurement, Going concern, Accounting period, Cost, Dual aspect (also Revenue recognition, Matching, Full disclosure, Consistency, Conservatism, Materiality, Objectivity).'],
    ]
  },
  {
    bookPage: '28 (PDF P.4)',
    snipPage: 4,
    section: '2.2.2 Money Measurement & 2.2.3 Going Concern Concept',
    exampleQ: 'Sample (P.28): A firm owns 2 acres land (₹2 Cr), 30 PCs (₹15 L), 20 tons raw material (₹33 L), and has a very loyal staff. What is recorded?',
    exampleSteps: 'Step 1: Physical units (acres, PCs, tons) cannot be added directly; convert all monetary items to rupees: 2 Cr + 15 L + 33 L = <strong>₹2 crore 48 lakh</strong>.<br/>Step 2: <strong>Staff loyalty</strong> cannot be measured in money ⇒ <strong>NOT recorded</strong>.',
    practice: [
      ['1. State the Money Measurement Concept with one example of an unrecorded business factor.', 'Only transactions measurable in money are recorded. Example: quality/creativity of staff or brand image is not recorded.'],
      ['2. State one major limitation of the Money Measurement Concept.', 'It ignores changes in the purchasing power of money (inflation); assets bought in 1995 and 2005 are added at historical rupee values.'],
      ['3. Why can physical assets like 10 rooms, 30 chairs, and 20 tons of material not be summed without Money Measurement?', 'Because heterogeneous physical units cannot be meaningfully added; expressing them in ₹ gives total business worth.'],
      ['4. Define the Going Concern Concept.', 'Assumes a business will continue operations indefinitely for the foreseeable future and will not be liquidated soon.'],
      ['5. Under which concept are fixed assets shown in the Balance Sheet at depreciated cost rather than liquidation value?', 'Going Concern Concept.'],
    ]
  },
  {
    bookPage: '29 (PDF P.5)',
    snipPage: 5,
    section: '2.2.3–2.2.4 Going Concern Asset Allocation & Accounting Period',
    exampleQ: 'Sample (P.29): A firm buys a computer for ₹50,000 with an estimated useful life of 5 years. How much is charged as expense each year?',
    exampleSteps: 'Step 1: Under Going Concern, an asset is a bundle of services over its life.<br/>Step 2: Charge only consumed portion per year: ₹50,000 ÷ 5 = <strong>₹10,000/year</strong> to P&amp;L A/c, carrying forward remaining balance.',
    practice: [
      ['1. If the Going Concern assumption did NOT exist, how would the ₹50,000 computer be treated in Year 1?', 'The entire ₹50,000 cost would have to be charged against the revenue of the year of purchase.'],
      ['2. What is meant by "Accounting Period Concept"?', 'The span of time (normally 1 year) at the end of which financial statements are prepared to know profit/loss and financial position.'],
      ['3. Which two Indian Acts require income statements to be prepared annually?', 'The Companies Act 2013 and the Income Tax Act.'],
      ['4. Why are companies listed on a stock exchange required to publish quarterly financial results?', 'So investors and users get timely information every 3 months to take informed economic decisions.'],
      ['5. Give one situation where an accounting period can be different from 12 months.', 'At the time of retirement (or admission/death) of a partner, requiring interim financial statements.'],
    ]
  },
  {
    bookPage: '29–30 (PDF P.5–6)',
    snipPage: 6,
    section: 'Test Your Understanding - I (MCQs Q1–Q4)',
    exampleQ: 'Sample (TYU-I Q1, P.29): During the life-time of an entity, accounting produces financial statements in accordance with which concept?',
    exampleSteps: 'Step 1: Statements are prepared at regular intervals (yearly) during the entity’s life.<br/>Step 2: Correct Option: <strong>(c) Accounting period</strong>.',
    practice: [
      ['1. [NCERT TYU-I Q2] Information about two enterprises prepared in a similar manner exhibits: (a) Verifiability (b) Relevance (c) Reliability (d) None.', '(d) None of the above — it exhibits Comparability (inter-firm comparability).'],
      ['2. [NCERT TYU-I Q3] Concept that a business will not be sold or liquidated in near future: (a) Going concern (b) Economic entity (c) Monetary unit (d) None.', '(a) Going concern.'],
      ['3. [NCERT TYU-I Q4] Primary qualities making accounting info useful for decisions: (a) Relevance & freedom from bias (b) Reliability & comparability (c) Comparability & consistency (d) None.', '(b) Reliability and comparability (and relevance — NCERT P.25 emphasises reliable as well as comparable).'],
      ['4. A firm prepares financial statements every 12 months ending March 31. Which concept is applied?', 'Accounting Period Concept.'],
      ['5. Why is an asset defined as a "bundle of services" on NCERT Page 29?', 'Because the firm buys the future stream of services the asset will provide over its useful life.'],
    ]
  },
  {
    bookPage: '30 (PDF P.6)',
    snipPage: 6,
    section: '2.2.5 Cost Concept (Historical Cost)',
    exampleQ: 'Sample (P.30): Shiva Enterprise bought an old plant for ₹50,00,000, paid ₹10,000 transport, ₹15,000 repairs, ₹25,000 installation. Record value?',
    exampleSteps: 'Step 1: Under Cost Concept, asset cost includes acquisition + transport + repairs/installation to make it ready.<br/>Step 2: Total = ₹50,00,000 + ₹10,000 + ₹15,000 + ₹25,000 = <strong>₹50,50,000</strong>.',
    practice: [
      ['1. A firm bought machinery for ₹8,00,000, paid ₹20,000 freight and ₹30,000 installation. At what value is it recorded?', '₹8,00,000 + ₹20,000 + ₹30,000 = ₹8,50,000.'],
      ['2. A building was purchased for ₹2.5 crore; its market value today is ₹4 crore. At what value does it remain in books?', '₹2.5 crore (historical cost does not change year after year with market value fluctuations).'],
      ['3. State one advantage of using Historical Cost over Market Value.', 'Brings objectivity and verifiability (supported by purchase documents); avoids subjective market fluctuations.'],
      ['4. State one major limitation of the Historical Cost basis during rising prices.', 'Does not show the true current worth of the business and may lead to hidden profits.'],
      ['5. Why are market values considered less reliable for period-to-period comparisons?', 'Because market values fluctuate from time to time, making comparisons across periods difficult.'],
    ]
  },
  {
    bookPage: '31 (PDF P.7)',
    snipPage: 7,
    section: '2.2.6 Dual Aspect Concept (Assets = Liabilities + Capital)',
    exampleQ: 'Sample (P.31): Show dual effect of: (i) Ram invests ₹50,00,000 cash  (ii) Firm buys machine ₹30,00,000 on credit from Reliable Ind.',
    exampleSteps: '• (i) Asset (Cash) +₹50,00,000 and Capital +₹50,00,000.<br/>• (ii) Asset (Machinery) +₹30,00,000 and Liability (Creditor) +₹30,00,000.<br/>• Equation holds: <strong>Assets (₹80L) = Liabilities (₹30L) + Capital (₹50L)</strong>.',
    practice: [
      ['1. State the fundamental Accounting Equation and explain what "Capital" and "Liabilities" represent.', 'Assets = Liabilities + Capital. Capital = owner’s equity/claim; Liabilities = outsiders’ (creditors’) claim.'],
      ['2. Firm purchases goods worth ₹10,00,000 for cash. Explain its two-fold effect on the Accounting Equation.', 'Asset (Stock) increases by ₹10,00,000 and another Asset (Cash) decreases by ₹10,00,000; total Assets unchanged.'],
      ['3. If a business has Assets of ₹12,00,000 and Liabilities of ₹4,50,000, find Capital.', 'Capital = Assets – Liabilities = ₹12,00,000 – ₹4,50,000 = ₹7,50,000.'],
      ['4. If Capital is ₹6,00,000 and Liabilities are ₹2,50,000, find Total Assets.', 'Assets = ₹2,50,000 + ₹6,00,000 = ₹8,50,000.'],
      ['5. Which accounting system is directly built upon the Dual Aspect (Duality) Concept?', 'The Double Entry System of accounting.'],
    ]
  },
  {
    bookPage: '31–32 (PDF P.7–8)',
    snipPage: 8,
    section: '2.2.7 Revenue Recognition & 2.2.8 Matching Concept',
    exampleQ: 'Sample (P.32): Rent for March 2026 (₹25,000) is received in April 2026. Which financial year’s P&L A/c should include it?',
    exampleSteps: 'Step 1: Under <strong>Revenue Recognition</strong>, income like rent is recognised on a time basis when earned.<br/>Step 2: March 2026 rent belongs to FY ending <strong>March 31, 2026</strong>, even though cash arrived in April 2026.',
    practice: [
      ['1. When are credit sales treated as revenue — on the date of sale or when cash is received?', 'On the day sales are made (when legal right to receive arises), not when cash is collected.'],
      ['2. Interest for April 2026 (₹5,000) is received in advance in March 2026. Which financial year should record it as income?', 'Financial year ending March 31, 2027 (not March 2026, because it relates to April 2026).'],
      ['3. State two exceptions to the general Revenue Recognition rule mentioned on Page 32.', '(i) Long-term construction contracts (proportionate revenue by work completed); (ii) Hire-purchase sales (amount collected in instalments).'],
      ['4. State the Matching Concept.', 'Expenses incurred in an accounting period must be matched with the revenues earned during that exact same period.'],
      ['5. Why is the cost of unsold closing stock deducted from cost of goods purchased/produced when finding profit?', 'Because only the cost of goods actually SOLD during the period should be matched against that period’s sales revenue.'],
    ]
  },
  {
    bookPage: '33–34',
    snipPage: 10,
    section: '2.2.9 Full Disclosure, 2.2.10 Consistency & 2.2.11 Conservatism (Prudence)',
    exampleQ: 'Sample (P.34): Closing stock cost is ₹1,20,000 and its market value is ₹1,05,000. At what value should it be recorded, and under which concept?',
    exampleSteps: 'Step 1: Under <strong>Conservatism (Prudence)</strong>, anticipate all possible losses but do not record unrealised gains.<br/>Step 2: Record stock at cost or market value whichever is lower = <strong>₹1,05,000</strong>.',
    practice: [
      ['1. State the Full Disclosure Concept and name two authorities that mandate corporate disclosures in India.', 'All material & relevant facts must be fully disclosed in financial statements & footnotes. Authorities: Companies Act (1956/2013) and SEBI.'],
      ['2. Why is the Consistency Concept essential, and does it prohibit changing an accounting policy?', 'Ensures inter-period & inter-firm comparability. Does NOT prohibit change if required — provided the change & its financial effect are fully disclosed.'],
      ['3. Give three practical applications of the Conservatism (Prudence) Concept.', '(i) Valuing closing stock at cost or NRV/market value whichever is lower; (ii) Creating provision for doubtful debts; (iii) Discount on debtors / writing off intangibles.'],
      ['4. Why should deliberate underestimation of assets under Conservatism be discouraged?', 'Because it creates hidden profits called "secret reserves", distorting true & fair financial position.'],
      ['5. If closing stock cost is ₹80,000 and market value rose to ₹95,000, at what value is it recorded?', '₹80,000 (lower of cost or market value; unrealised gain of ₹15,000 is ignored until sold).'],
    ]
  },
  {
    bookPage: '35–36',
    snipPage: 11,
    section: '2.2.12 Materiality, 2.2.13 Objectivity & Test Your Understanding - II',
    exampleQ: 'Sample (P.35): Why are erasers, pencils, and scales treated as immediate expense rather than shown as assets?',
    exampleSteps: 'Step 1: Under <strong>Materiality Concept</strong>, when the amount involved is very small/insignificant, strict asset accounting is not required.<br/>Step 2: Hence small stationery is charged as <strong>revenue expenditure</strong> to P&amp;L A/c.',
    practice: [
      ['1. [NCERT TYU-II Q1–Q2] (1) Recognition of expenses in same period as revenues is ______; (2) Resolving doubt by understating assets/revenues is ______.', '(1) Matching concept; (2) Conservatism concept.'],
      ['2. [NCERT TYU-II Q3–Q5] (3) Revenue at point of sale = ______; (4) Same method year to year = ______; (5) Free from bias = ______.', '(3) Revenue Realisation; (4) Consistency; (5) Objectivity.'],
      ['3. What determines whether a fact is "material" under the Materiality Concept?', 'Its nature and amount — whether its knowledge would reasonably influence the decision of an informed user.'],
      ['4. Give two examples of material facts that must be disclosed in financial statements.', 'Additional theatre capacity expenditure; change in depreciation method; likely near-future liability.'],
      ['5. How does Historical Cost uphold the Objectivity Concept compared to Market Value?', 'Actual cost paid is verifiable via receipts/invoices/vouchers, whereas market value varies from person to person until sold.'],
    ]
  },
  {
    bookPage: '36–37',
    snipPage: 12,
    section: '2.3 Systems of Accounting (Double vs Single Entry) & 2.4 Basis (Cash vs Accrual)',
    exampleQ: 'Sample (P.37): Office rent for Dec 2025 is paid in Jan 2026. When is it recorded under (i) Cash Basis and (ii) Accrual Basis?',
    exampleSteps: '• <strong>Cash Basis:</strong> Recorded only in <strong>Jan 2026</strong> when cash is paid.<br/>• <strong>Accrual Basis:</strong> Recorded in <strong>Dec 2025</strong> (the period to which it relates).',
    practice: [
      ['1. Distinguish between Double Entry System and Single Entry System of accounting.', 'Double entry records both debit & credit aspects for all accounts (complete, reliable); Single entry keeps only personal accounts & cash book (incomplete).'],
      ['2. Which statement is prepared under Double Entry System to check arithmetic accuracy?', 'Trial Balance.'],
      ['3. Goods sold on credit in Jan 2026; payment received in Apr 2026. When is revenue recorded under Cash vs Accrual basis?', 'Cash Basis: April 2026; Accrual Basis: January 2026.'],
      ['4. Why is the Cash Basis of accounting incompatible with the Matching Principle?', 'Because it records receipts/payments rather than matching revenues earned in a period with costs incurred in that same period.'],
      ['5. Which basis of accounting (Cash or Accrual) is more appropriate for ascertaining true profit?', 'Accrual Basis, because revenues and related expenses are recognised in the period they occur.'],
    ]
  },
  {
    bookPage: '37–38',
    snipPage: 14,
    section: '2.5 Accounting Standards (Need, Benefits & Limitations)',
    exampleQ: 'Sample (P.37–38): State two benefits and two limitations of Accounting Standards issued by ICAI.',
    exampleSteps: '• <strong>Benefits:</strong> Eliminates variations in accounting treatment; improves credibility & inter/intra-company comparability.<br/>• <strong>Limitations:</strong> Fails to extend flexibility (rigid); cannot override prevailing statutes/laws.',
    practice: [
      ['1. What are Accounting Standards and who issues them in India?', 'Written policy documents covering recognition, measurement, treatment, presentation & disclosure; issued by ICAI in India.'],
      ['2. State the primary objective of issuing Accounting Standards.', 'To bring uniformity in different accounting policies, eliminate non-comparability, and enhance reliability of financial statements.'],
      ['3. How do Accounting Standards help general public, investors, and creditors beyond statutory law?', 'They call for disclosures of important information even if not strictly mandated by law.'],
      ['4. State the three limitations of Accounting Standards mentioned on Page 38.', '(1) Choice between alternatives is difficult; (2) Rigidly followed (lacks flexibility); (3) Cannot override statutes/laws.'],
      ['5. Can an Accounting Standard override the Companies Act or Income Tax Act? Why?', 'No, standards must be framed within the ambit of prevailing statutes/laws.'],
    ]
  },
  {
    bookPage: '38–39',
    snipPage: 15,
    section: 'Goods and Services Tax (GST — CGST, SGST & IGST)',
    exampleQ: 'Sample (P.38–39): Ramesh sells goods worth ₹10,000 within Punjab at 18% GST. Calculate CGST & SGST. What if sold to Rajasthan?',
    exampleSteps: '• <strong>Intra-state (within Punjab):</strong> 9% CGST = <strong>₹900</strong> (Centre) + 9% SGST = <strong>₹900</strong> (State).<br/>• <strong>Inter-state (MP to Rajasthan, ₹1,00,000):</strong> 18% IGST = <strong>₹18,000</strong> (collected by Centre).',
    practice: [
      ['1. What is GST ("One Country One Tax") and what does "destination-based tax" mean?', 'Comprehensive tax on supply of goods/services with input tax credit; tax accrues to the State/authority where consumption takes place.'],
      ['2. Name the three components of GST and state who collects each.', 'CGST (Central Govt), SGST (State Govt) for intra-state sales; IGST (Central Govt, divided with State) for inter-state sales/imports.'],
      ['3. Name four central/state taxes subsumed (replaced) by GST (Page 39 diagram).', 'Centre: Service Tax, Excise Duty, CST, Custom. State: VAT, Entry Tax, Octroi, Luxury Tax.'],
      ['4. Which direct tax shown on Page 39 was NOT replaced by GST?', 'Income Tax (Direct Tax).'],
      ['5. Why is India’s Dual GST (CGST + SGST) aligned with the Indian Constitution?', 'India is a federal country where both Centre and States have constitutional powers to levy taxes for fiscal federalism.'],
    ]
  },
  {
    bookPage: '40–41',
    snipPage: 16,
    section: 'GST Characteristics, Advantages & Do It Yourself (Q1–Q4)',
    exampleQ: 'Sample (Do It Yourself P.40): If CGST = 9%, SGST = 9%, IGST = 18%, find GST on ₹20,000 sold (a) within Delhi  (b) Delhi to UP.',
    exampleSteps: '• (a) Intra-state (within Delhi): 9% CGST (<strong>₹1,800</strong>) + 9% SGST (<strong>₹1,800</strong>) = ₹3,600.<br/>• (b) Inter-state (Delhi → UP): 18% IGST = <strong>₹3,600</strong>.',
    practice: [
      ['1. [NCERT DIY Q1] Goods ₹10,000 sold by Manufacturer 1 in Maharashtra to Dealer A in Maharashtra. Find GST.', 'Intra-state: CGST @ 9% = ₹900; SGST @ 9% = ₹900 (Total ₹1,800).'],
      ['2. [NCERT DIY Q2] Dealer A (Maharashtra) sells goods ₹25,000 to Dealer B in Gujarat. Find GST.', 'Inter-state: IGST @ 18% = ₹4,500.'],
      ['3. [NCERT DIY Q3–Q4] (3) Dealer B sells to Sunita in Gujarat ₹30,000; (4) Sunita sells to Ravindra in Rajasthan ₹65,000.', '(3) Intra-state: CGST ₹2,700 + SGST ₹2,700; (4) Inter-state: IGST @ 18% = ₹11,700.'],
      ['4. State any four advantages of GST listed on NCERT Page 40.', 'Abolition of multiple taxes; removes cascading effect; widens tax base; reduces compliance cost / boosts exports.'],
      ['5. How does "Input Tax Credit" prevent cascading (tax-on-tax) under GST?', 'Credit of GST paid at earlier stages is set off against output GST, so only value addition is taxed.'],
    ]
  },
  {
    bookPage: '43',
    snipPage: 19,
    section: 'Questions for Practice — Short Answers (Q1–Q4)',
    exampleQ: 'Sample (Short Q1–Q3, P.43): Why must accountants assume Going Concern, when is revenue recognised, and state the Accounting Equation.',
    exampleSteps: '• <strong>Going Concern:</strong> Allows carrying forward asset costs over useful life.<br/>• <strong>Revenue Recognition:</strong> When legal right to receive arises (exceptions: long contracts, hire purchase).<br/>• <strong>Equation:</strong> Assets = Liabilities + Capital.',
    practice: [
      ['1. [NCERT Short Q1] Why is it necessary for accountants to assume that business entity will remain a going concern?', 'Otherwise all asset costs would be expensed in Year 1, and Balance Sheet valuations over asset life would be impossible.'],
      ['2. [NCERT Short Q2] When should revenue be recognised? State two exceptions to the general rule.', 'When legal right to receive arises (sale/service rendered). Exceptions: construction contracts (proportionate) & hire purchase (instalments).'],
      ['3. [NCERT Short Q3] What is the basic accounting equation? Give an example.', 'Assets = Liabilities + Capital (e.g. Cash ₹5,00,000 = Liabilities ₹1,00,000 + Capital ₹4,00,000).'],
      ['4. [NCERT Short Q4] When goods are sent on credit, when is sale included: (a) dispatched (b) invoiced (c) delivered (d) paid?', '(b) Invoiced / (c) Delivered — when property/ownership passes to buyer and legal right to receive payment arises (never wait for (d) paid).'],
      ['5. If a firm has Assets ₹9,00,000 and Capital ₹5,50,000, calculate Liabilities using the basic accounting equation.', 'Liabilities = Assets – Capital = ₹9,00,000 – ₹5,50,000 = ₹3,50,000.'],
    ]
  },
  {
    bookPage: '43–44',
    snipPage: 19,
    section: 'Questions for Practice — Short Q5 Worksheet (i–vii)',
    exampleQ: 'Sample (Short Q5(i–ii), P.43): Fill in: (i) Recording possible debtor default losses = _____; (ii) Business distinct from owner = _____.',
    exampleSteps: '• (i) <strong>Conservatism (Prudence)</strong>.<br/>• (ii) <strong>Business Entity</strong>.',
    practice: [
      ['1. [NCERT Short Q5(iii)] Everything a firm owns, it also owes out to somebody. Explained by ______ concept.', 'Dual Aspect (Duality) concept.'],
      ['2. [NCERT Short Q5(iv)] If straight-line depreciation is used one year, it should be used next year: ______ concept.', 'Consistency concept.'],
      ['3. [NCERT Short Q5(v)] Market value of stock rose, but normal accounting ignores the unrealised gain due to ______.', 'Conservatism (Prudence) / Cost concept.'],
      ['4. [NCERT Short Q5(vi)] Receiving an order for goods is NOT included in sales owing to ______ concept.', 'Revenue Recognition (Realisation) concept.'],
      ['5. [NCERT Short Q5(vii)] Incompetent management cannot be recorded in books because of ______ concept.', 'Money Measurement concept.'],
    ]
  },
  {
    bookPage: '44',
    snipPage: 20,
    section: 'Questions for Practice — Long Answers (Q1–Q5)',
    exampleQ: 'Sample (Long Q3, P.44): Discuss the concept based on the premise "do not anticipate profits but provide for all losses".',
    exampleSteps: '• <strong>Concept:</strong> Conservatism (Prudence).<br/>• <strong>Meaning:</strong> Record all probable losses (doubtful debts, lower stock value) immediately, ignore unrealised gains until actual sale.',
    practice: [
      ['1. [NCERT Long Q1] "Accounting concepts and standards are the essence of financial accounting." Comment.', 'They ensure uniformity, objectivity, reliability, and comparability across firms and accounting periods.'],
      ['2. [NCERT Long Q2] Why is it important to adopt a consistent basis for preparing financial statements?', 'Consistency removes personal bias and enables meaningful inter-period and inter-firm comparisons.'],
      ['3. [NCERT Long Q4] What is Matching Concept? Why should a business follow it?', 'Expenses of a period must match revenues of that same period so that true profit/loss (not cash surplus) is ascertained.'],
      ['4. [NCERT Long Q5] What is Money Measurement Concept? Which one factor makes comparing ₹ across years difficult?', 'Only money-measurable events are recorded; Inflation (change in purchasing power of money) makes multi-year ₹ comparisons difficult.'],
      ['5. Why is Accrual Basis preferred over Cash Basis for preparing annual financial statements under Companies Act 2013?', 'Because Accrual Basis satisfies both Revenue Recognition and Matching Principles, showing true profit/loss.'],
    ]
  },
  {
    bookPage: '44',
    snipPage: 20,
    section: 'Activities 1 & 2 — Case Studies (Ruchica’s Gifts & Legal Damages)',
    exampleQ: 'Sample (Activity 2, P.44): A customer sued a trader for poor goods; court loss is certain but amount is unknown. Accountant ignored it. Right?',
    exampleSteps: 'Step 1: Under <strong>Conservatism (Prudence)</strong>, all probable/expected losses must be provided for.<br/>Step 2: <strong>No, the accountant is NOT right</strong> — a reasonable estimated provision for damages must be created (or disclosed).',
    practice: [
      ['1. [NCERT Activity 1(a)] Ruchica showed building bought for ₹7 lakh at market value ₹20 lakh. Identify mistake & concept.', 'Violated Historical Cost Concept (assets must be recorded at ₹7 lakh cost, not ₹20 lakh market value).'],
      ['2. [NCERT Activity 1(b)] Ruchica changed stock valuation method making stock 15% higher without reason/disclosure. Concept?', 'Violated Consistency Concept (and Full Disclosure).'],
      ['3. [NCERT Activity 1(c)] Ruchica charged entire ₹70,000 cost of a 5-year PC to current year profit. Identify mistake & concept.', 'Violated Going Concern & Matching Concepts (only 1 year’s depreciation = ₹70,000/5 = ₹14,000 should be charged).'],
      ['4. [NCERT Activity 2] Why did the banker refuse to rely on Ruchica’s financial statements?', 'Because violating Cost, Consistency & Going Concern overstated assets and understated profits, destroying reliability & comparability.'],
      ['5. In Activity 2, if the court damages are estimated at ₹50,000, how should the trader treat it at year-end?', 'Create a Provision for Legal Damages of ₹50,000 (charge to P&L A/c and show under Current Liabilities).'],
    ]
  }
];

buildMathsWorkbook({
  classLabel: 'Class 11 Accountancy',
  chapterTitle: 'Ch 2: Theory Base of Accounting (लेखांकन के सैद्धांतिक आधार)',
  pdfCode: 'keac102',
  templateDir: path.join(__dirname, 'class-11', 'accountancy', 'ch02-theory-base-of-accounting'),
  outPrefix: 'class11_acc_ch02',
  studentDriveUrl: 'https://drive.google.com/file/d/1SyUyQv0eQwbwo3IMYVPn-0E4oWeOwC9-/view',
  teacherDriveUrl: 'https://drive.google.com/file/d/1pdw01YjbOwABHlqb6_TmhC0_d-ZgRGJl/view',
  units: CH02_UNITS
});
