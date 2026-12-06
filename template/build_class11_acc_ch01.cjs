const path = require('path');
const { buildMathsWorkbook } = require('./maths_workbook_template.cjs');

const CH01_UNITS = [
  {
    bookPage: '1–2 (PDF P.1–2)',
    snipPage: 2,
    section: '1.1 Meaning & Process of Accounting (AICPA & AAA)',
    exampleQ: 'Sample (P.1–2): Explain the 4 core steps in the Accounting Process (Fig. 1.1) with an example of a shopkeeper.',
    exampleSteps: 'Step 1: <strong>Identifying</strong> financial events (e.g., buying goods for ₹10,000).<br/>Step 2: <strong>Measuring</strong> in money (₹10,000) & <strong>Recording</strong> in Journal.<br/>Step 3: <strong>Communicating</strong> reports (Profit & Loss, Balance Sheet) to decision-makers (owners, banks).',
    practice: [
      ['1. Define accounting according to the American Institute of Certified Public Accountants (AICPA, 1941).', 'Art of recording, classifying, and summarising in a significant manner and in terms of money, transactions and events of financial character, and interpreting results.'],
      ['2. How did the American Accounting Association (AAA, 1966) define accounting?', 'Process of identifying, measuring, and communicating economic information to permit informed judgments and decisions by users.'],
      ['3. Name three modern growth areas in accounting mentioned on Page 1.', 'Forensic accounting (cyber/fraud), E-commerce payment systems, and Environmental accounting.'],
      ['4. Why is accounting called an "information system" rather than just book-keeping?', 'Because it collects financial data and communicates relevant economic information to internal and external decision-makers.'],
      ['5. Arrange the Fig. 1.1 accounting cycle in order: Communicating info, Economic events, Decision-makers, Accounting process.', 'Economic events → Accounting process → Communicating accounting information → Decision-makers → Actions (decisions).'],
    ]
  },
  {
    bookPage: '3–4 (PDF P.3–4)',
    snipPage: 4,
    section: 'Box 1 History & 1.1.1 Economic Events (External vs Internal)',
    exampleQ: 'Sample (P.3–4): Classify as External or Internal Event: (i) Sale of goods to Mohan ₹15,000  (ii) Supply of raw material from stores to factory.',
    exampleSteps: '• (i) <strong>External Event</strong> — involves a transaction between the business and an outsider (customer Mohan).<br/>• (ii) <strong>Internal Event</strong> — occurs entirely between internal wings of the same enterprise (stores → manufacturing).',
    practice: [
      ['1. Who wrote "Summa de Arithmetica..." (1494), the first book on double-entry book-keeping, and what do Debit/Credit mean?', 'Luca Pacioli (Venice, 1494). Debit (debito/debita = owed to proprietor); Credit (credito/credo = trust/owed by proprietor).'],
      ['2. Which ancient Indian text by Kautilya described how accounting records had to be maintained?', 'Arthashasthra (by Kautilya, minister in Chandragupta’s kingdom, ~23 centuries ago).'],
      ['3. Give two examples of External Economic Events from a retail business.', 'Sale of merchandise to customers; Payment of monthly rent to the landlord (or purchase from suppliers).'],
      ['4. Classify as External or Internal event: (a) Payment of wages to factory employees  (b) Rendering services to ABC Ltd.', '(a) Internal event; (b) External event.'],
      ['5. A company buys a machine for ₹5,00,000, pays ₹15,000 freight and ₹10,000 installation. Is this one economic event?', 'Yes, it is a single economic event (acquiring & making machinery ready) comprising multiple financial transactions.'],
    ]
  },
  {
    bookPage: '5 (PDF P.5)',
    snipPage: 5,
    section: '1.1.2 Identification, Measurement, Recording & Communication',
    exampleQ: 'Sample (P.5): Will "Appointment of a new Managing Director" be recorded in the books of account? Give reasons.',
    exampleSteps: 'Step 1: Check <strong>Identification</strong>: It relates to the organisation.<br/>Step 2: Check <strong>Measurement</strong>: It cannot be quantified in monetary terms (rupees & paise).<br/>Step 3: Conclusion: <strong>No, it will NOT be recorded</strong> in financial accounts.',
    practice: [
      ['1. State whether recorded in books of account: (i) Cash sales ₹25,000  (ii) Value of skilled human resources.', '(i) Recorded (financial & measurable in money); (ii) Not recorded (cannot be measured reliably in monetary terms).'],
      ['2. What is meant by "Measurement" in accounting, and what unit is used in India?', 'Quantification (including estimates) of business transactions into financial terms using monetary units (rupees and paise).'],
      ['3. What does "Recording" mean, and in what order are transactions recorded?', 'Entering identified and measured economic events in monetary terms in the books of account in chronological (date-wise) order.'],
      ['4. Why are managerial policy changes or signing of a non-monetary contract not recorded in accounts?', 'Because they cannot be quantified in monetary terms (only financial transactions measurable in money are recorded).'],
      ['5. Explain the role of "Communication" in accounting.', 'Generating and presenting periodic accounting reports (daily, monthly, quarterly) to management and external users for decision-making.'],
    ]
  },
  {
    bookPage: '6–7 (PDF P.6–7)',
    snipPage: 6,
    section: '1.1.3–1.2 Organisation, Users of Information & Box 2',
    exampleQ: 'Sample (P.6–7): Classify as Internal or External User: (i) Plant Manager  (ii) Commercial Bank  (iii) Tax Authority  (iv) Vice President.',
    exampleSteps: '• <strong>Internal Users</strong> (inside management): Plant Manager, Vice President.<br/>• <strong>External Users</strong> (outside the entity): Commercial Bank (creditor), Tax Authority (government).',
    practice: [
      ['1. List any four Internal Users and four External Users of accounting information.', 'Internal: CEO, CFO, Vice President, Plant Manager. External: Investors, Creditors/Banks, Tax Authorities, SEBI/Customers.'],
      ['2. Why do Creditors (lenders/banks) want accounting information? Which specific ratio/aspect do they check?', 'To know if they will be repaid on time; they look particularly at liquidity (ability to pay debts as they become due).'],
      ['3. Why do Owners/Shareholders and Directors/Managers need financial reports? (Box 2)', 'Owners check satisfactory return & financial health; Managers evaluate performance & compare with industry figures.'],
      ['4. Name two regulatory/tax laws or bodies mentioned in Box 2 that require accounting information.', 'The Companies Act 2013 and SEBI (also Income Tax, Customs & Excise, IRDA, RBI).'],
      ['5. State any three points that accounting information should ensure (Section 1.2).', 'Provide info for economic decisions; predict/evaluate cash flows; judge management’s ability to use resources effectively.'],
    ]
  },
  {
    bookPage: '8 (PDF P.8)',
    snipPage: 8,
    section: 'Test Your Understanding - I (Fill in the Blanks: a–e)',
    exampleQ: 'Sample (P.8): Fill in the blank: "Accounting is often called the ________ of business because it communicates financial info."',
    exampleSteps: 'Step 1: Recall Section 1.1.4 (P.6): Accounting communicates necessary financial info.<br/>Step 2: Answer = <strong>language</strong> ("language of business").',
    practice: [
      ['1. [NCERT TYU-I (a)] Information in financial reports is based on .............................. .', 'economic events / financial transactions.'],
      ['2. [NCERT TYU-I (b)] Internal users are the .............................. of the business entity.', 'management / managers / employees (or officers).'],
      ['3. [NCERT TYU-I (c)] A .............................. would most likely use an entity’s financial report to determine loan eligibility.', 'creditor / bank / lender.'],
      ['4. [NCERT TYU-I (d)] The Internet has assisted in decreasing the .............................. in issuing financial reports to users.', 'time / cost (time lag).'],
      ['5. [NCERT TYU-I (e)] .............................. users are groups outside the business entity, who use info to make decisions.', 'External.'],
    ]
  },
  {
    bookPage: '8 (PDF P.8)',
    snipPage: 8,
    section: 'Test Your Understanding - I (f–i) & Sub-Disciplines',
    exampleQ: 'Sample (P.8): Distinguish between Financial Accounting and Cost Accounting in one clear sentence each.',
    exampleSteps: '• <strong>Financial Accounting:</strong> Records past financial transactions & prepares financial statements for stakeholders.<br/>• <strong>Cost Accounting:</strong> Analyses expenditure to ascertain cost of products/services.',
    practice: [
      ['1. [NCERT TYU-I (f)] Information is said to be relevant if it is .............................. .', 'useful for decision-making (timely & influences decisions).'],
      ['2. [NCERT TYU-I (g)] The process of accounting starts with .............................. and ends with .............................. .', 'identification of transactions; communication of accounting information.'],
      ['3. [NCERT TYU-I (h–i)] Accounting measures transactions in ............ units and records them in ............ order.', '(h) monetary (rupees/paise); (i) chronological.'],
      ['4. Name the three sub-disciplines within accounting mentioned on Page 8.', 'Financial Accounting, Cost Accounting, and Management Accounting.'],
      ['5. Which sub-discipline serves the "stewardship function" and relates to the past period?', 'Financial Accounting.'],
    ]
  },
  {
    bookPage: '9–11 (PDF P.9–11)',
    snipPage: 11,
    section: '1.2.1 Qualitative Characteristics & Box 3 Branches of Accounting',
    exampleQ: 'Sample (P.9–11): Explain how Reliability and Relevance work together to make accounting information decision-useful (Fig. 1.3).',
    exampleSteps: '• <strong>Reliability:</strong> Free from error/bias, verifiable by independent parties, neutral & faithful.<br/>• <strong>Relevance:</strong> Available in time (Timeliness) and helps in prediction (Predictive Value) & feedback (Feedback Value).',
    practice: [
      ['1. [NCERT Let’s Do It P.9] Why is an accountant today much more than a "glorified book-keeper"?', 'Accountants now provide decision-useful info, budgeting, forensic accounting, e-commerce systems & environmental reporting.'],
      ['2. State the four main Qualitative Characteristics of accounting information (Fig. 1.3).', 'Reliability, Relevance, Understandability, and Comparability.'],
      ['3. What are the three sub-attributes of Reliability in Fig. 1.3?', 'Verifiability, Faithfulness, and Neutrality.'],
      ['4. What does "Understandability" mean in accounting communication?', 'Decision-makers must interpret accounting info in the exact same sense in which it is prepared and conveyed.'],
      ['5. What two conditions must accounting reports satisfy to achieve "Comparability"?', 'They must belong to a common period and use a common unit of measurement & format of reporting.'],
    ]
  },
  {
    bookPage: '12–13 (PDF P.12–13)',
    snipPage: 12,
    section: 'Test Your Understanding - II & 1.3 Objectives of Accounting',
    exampleQ: 'Sample (TYU-II, P.12): As senior accountant of Ramona Enterprises Ltd., state 3 steps to make statements understandable & useful.',
    exampleSteps: '1. Ensure <strong>Reliability</strong> (verifiability, faithfulness, neutrality).<br/>2. Ensure <strong>Relevance</strong> (timeliness, predictive & feedback value).<br/>3. Ensure <strong>Understandability & Comparability</strong> (common period, unit & format).',
    practice: [
      ['1. State the four primary objectives of accounting (Sec 1.3.1–1.3.4).', 'Maintain systematic records; calculate profit/loss; depict financial position (Balance Sheet); provide info to users.'],
      ['2. If total revenue is ₹6,00,000 and total expenses are ₹5,40,000, find Profit or Loss.', 'Profit = ₹6,00,000 – ₹5,40,000 = ₹60,000.'],
      ['3. If total revenue is ₹4,20,000 and total expenses are ₹4,85,000, find Profit or Loss.', 'Expenses > Revenue ⇒ Loss = ₹4,85,000 – ₹4,20,000 = ₹65,000.'],
      ['4. Which financial statement depicts Assets and Liabilities (financial position) at the end of a period?', 'Balance Sheet (Position Statement).'],
      ['5. Why can’t even a brilliant manager rely on memory instead of systematic accounting records?', 'Business has numerous varied daily transactions (sales, purchases, receipts, payments); records ensure verifiability & evidence.'],
    ]
  },
  {
    bookPage: '14 (PDF P.14)',
    snipPage: 14,
    section: 'Test Your Understanding - III & 1.4 Role of Accounting',
    exampleQ: 'Sample (TYU-III, P.14): Which stakeholder group is interested in "the VAT and other tax liabilities of the firm"?',
    exampleSteps: 'Step 1: Tax liabilities & compliance with regulations are monitored by public authorities.<br/>Step 2: Answer = <strong>Government and other regulators</strong>.',
    practice: [
      ['1. [NCERT TYU-III (b–c)] Which stakeholders want: (b) pay awards & bonus deals; (c) ethical/environmental activities?', '(b) Unions / Employee groups (or Management); (c) Social responsibility / environmental groups.'],
      ['2. [NCERT TYU-III (d–f)] Match: (d) long-term future; (e) profitability & share performance; (f) continued supply of products.', '(d) Lenders / Financial institutions; (e) Investors / Suppliers & Creditors; (f) Customers.'],
      ['3. Why do Competitors require a company’s accounting information (P.14)?', 'For strategic purposes: comparing relative strengths/weaknesses and benchmarking.'],
      ['4. State two limitations of accounting mentioned under Section 1.4 (P.14).', 'Relates only to past transactions; is quantitative/financial only (ignores qualitative & non-financial information).'],
      ['5. Why is accounting regarded as a "service activity" and "means to an end"?', 'It provides quantitative financial info to help users take better economic decisions.'],
    ]
  },
  {
    bookPage: '15–16 (PDF P.15–16)',
    snipPage: 15,
    section: 'Test Your Understanding - IV (MCQs) & Box 4 Roles of Accounting',
    exampleQ: 'Sample (TYU-IV Q1, P.15): Which is NOT a business transaction? (a) Bought furniture ₹10,000  (b) Paid salaries ₹5,000  (c) Paid son’s fees from personal bank  (d) Paid son’s fees from business.',
    exampleSteps: 'Step 1: Personal bank payments do not affect business funds.<br/>Step 2: Answer = <strong>(c) Paid son’s fees from her personal bank account ₹20,000</strong>.',
    practice: [
      ['1. [NCERT TYU-IV Q2] Deepti wants to buy a building today. Relevant data: (a) 2000 ₹10L (b) 2003 (c) 1998 (d) Aug 2005 ₹25L?', '(d) Similar building cost in August, 2005 ₹25,00,000 (most recent/comparable cost; NCERT key also notes (a) in checklist).'],
      ['2. [NCERT TYU-IV Q3] Which is the last step of accounting as a process of information?', '(c) Communication of information.'],
      ['3. [NCERT TYU-IV Q4] Which characteristic is reflected when accounting info is clearly presented?', '(a) Understandability.'],
      ['4. [NCERT TYU-IV Q5] Use of common unit of measurement and common format promotes:', '(a) Comparability.'],
      ['5. Name the five roles of accounting listed in Box 4 (P.15–16).', 'Language of business, Historical record, Current economic reality, Information system, and Commodity (specialised service).'],
    ]
  },
  {
    bookPage: '16–18 (PDF P.16–18)',
    snipPage: 17,
    section: '1.5.1–1.5.5 Entity, Transaction, Assets (Fig 1.4), Liabilities (Fig 1.5) & Capital',
    exampleQ: 'Sample (P.16–18): Distinguish between Current and Non-Current items (Box 5) with 2 examples of Assets and Liabilities each.',
    exampleSteps: '• <strong>Current:</strong> Involved in operating cycle / settled within 12 months (Cash, Debtors, Inventory; Creditors, Short-term Borrowings).<br/>• <strong>Non-Current:</strong> Long-term >12 months (Land, Machinery, Goodwill; Long-term Borrowings).',
    practice: [
      ['1. Define "Entity" and "Transaction" with one example each (Sec 1.5.1–1.5.2).', 'Entity = identifiable business unit (e.g., ITC Ltd.); Transaction = event involving value between entities (cash or credit purchase).'],
      ['2. Classify under Fixed Assets (Fig 1.4): (a) Land & Building  (b) Goodwill & Patents  (c) Factory under construction.', '(a) Tangible Assets; (b) Intangible Assets; (c) Capital Work-in-Progress.'],
      ['3. List the six sub-heads of Current Assets shown in Figure 1.4 (P.17).', 'Current Investment, Inventories, Trade Receivables, Cash & Cash Equivalents, Short-Term Loans & Advances, Other Current Assets.'],
      ['4. Super Bazar buys goods ₹10,000 on credit on March 25 and takes a 3-year bank loan. Classify both liabilities.', 'Creditors (Fast Food Products) = Current Liability (Trade Payables); 3-year bank loan = Non-Current Liability (Long-Term Borrowings).'],
      ['5. Define "Capital" and explain why it is shown on the liabilities side of the Balance Sheet (Sec 1.5.5).', 'Amount/assets invested by the owner. Because the business is a separate entity, Capital is an obligation/claim of owner on business assets.'],
    ]
  },
  {
    bookPage: '19–20 (PDF P.19–20)',
    snipPage: 19,
    section: '1.5.6–1.5.17 Sales, Revenues, Expenses, Expenditure, Profit, Gain, Loss, Discount & Vouchers',
    exampleQ: 'Sample (P.19–20): Distinguish between: (i) Capital Expenditure vs Revenue Expenditure  (ii) Trade Discount vs Cash Discount.',
    exampleSteps: '• <strong>Expenditure:</strong> Benefit ≤ 1 year = Revenue Expenditure (Expense, e.g., rent); Benefit > 1 year = Capital Expenditure (Asset, e.g., machinery).<br/>• <strong>Discount:</strong> Trade Discount = % deduction off list price at sale; Cash Discount = incentive for prompt payment by debtors.',
    practice: [
      ['1. Distinguish between "Profit" and "Gain" with one example each.', 'Profit = excess of operating revenues over expenses; Gain = profit from incidental events (e.g., profit on sale of fixed asset, winning a court case).'],
      ['2. What is a "Voucher"? Name the voucher received for: (a) cash purchase  (b) credit purchase  (c) payment.', 'Documentary evidence supporting a transaction. (a) Cash memo; (b) Invoice; (c) Receipt.'],
      ['3. Are chairs & tables "Goods" or "Assets" for: (a) a furniture dealer  (b) a stationery shop?', '(a) Goods (items dealt in for resale); (b) Assets (furniture used in business).'],
      ['4. Define "Drawings" and state its effect on owner’s Capital.', 'Withdrawal of money and/or goods by the owner for personal use; it reduces the owner’s investment (Capital).'],
      ['5. Distinguish between "Loss" and "Expenses" (Sec 1.5.8 & 1.5.12).', 'Expenses are costs incurred to earn revenue; Loss is excess of expenses over revenues OR value lost without benefit (e.g., theft/fire).'],
    ]
  },
  {
    bookPage: '21–22 (PDF P.21–22)',
    snipPage: 21,
    section: '1.5.18–1.5.20 Stock, Debtors, Creditors & Test Your Understanding - V (Q1–Q5)',
    exampleQ: 'Sample (TYU-V, P.21): Mr. Sunrise started with ₹5,00,000, bought furniture ₹1,00,000, stationery ₹2,00,000, paid salary ₹5,000. Identify Capital & Fixed Asset.',
    exampleSteps: '• <strong>Capital:</strong> Initial investment = <strong>₹5,00,000</strong>.<br/>• <strong>Fixed Asset:</strong> Furniture = <strong>₹1,00,000</strong>.',
    practice: [
      ['1. [NCERT TYU-V Q3] What is the value of goods (stationery) purchased by Mr. Sunrise initially?', '₹2,00,000 (subsequently ₹1,50,000 more from Mr. Peace; total ₹3,50,000).'],
      ['2. [NCERT TYU-V Q4] Who is the creditor and what is the amount payable to him?', 'Mr. Peace; ₹1,50,000 payable to him.'],
      ['3. [NCERT TYU-V Q5] What are the expenses incurred by Mr. Sunrise?', 'Salaries paid to sales person and clerk = ₹5,000.'],
      ['4. Distinguish between Opening Stock and Closing Stock (Sec 1.5.18).', 'Opening Stock = inventory at the beginning of accounting period; Closing Stock = unsold goods on hand at the end of period.'],
      ['5. Distinguish between Sundry Debtors and Sundry Creditors (Sec 1.5.19–1.5.20).', 'Debtors = persons who owe money to business for credit sales (Asset); Creditors = persons to whom business owes money for credit purchases (Liability).'],
    ]
  },
  {
    bookPage: '21–22 (PDF P.21–22)',
    snipPage: 22,
    section: 'Test Your Understanding - V (Mr. Sunrise Case Study: Q6–Q10)',
    exampleQ: 'Sample (TYU-V Q6–Q7, P.21–22): Machinery costing ₹40,000 was sold for ₹45,000; stationery worth ₹30,000 was lost in fire. Find Gain & Loss.',
    exampleSteps: '• <strong>Gain (incidental):</strong> ₹45,000 – ₹40,000 = <strong>₹5,000</strong>.<br/>• <strong>Loss (fire accident):</strong> <strong>₹30,000</strong>.',
    practice: [
      ['1. [NCERT TYU-V Q8] Who is the debtor and what is the amount receivable from him?', 'Mr. Ravi; ₹1,00,000 receivable from him (credit sales).'],
      ['2. [NCERT TYU-V Q9] What is the total amount of expenses and losses incurred?', 'Expenses (₹5,000 salary) + Loss by fire (₹30,000) = ₹35,000.'],
      ['3. [NCERT TYU-V Q10(a)] Classify as Asset, Liability, Revenue, Expense or None: Sales, Debtors, Creditors.', 'Sales = Revenue; Debtors = Asset; Creditors = Liability.'],
      ['4. [NCERT TYU-V Q10(b)] Classify: Salary to manager, Discount allowed to debtors, Drawings by owner.', 'Salary to manager = Expense; Discount to debtors = Expense; Drawings = Reduction of Capital (None/Owner’s equity).'],
      ['5. If goods costing ₹50,000 are sold for ₹62,000 in cash, is ₹12,000 a Profit or a Gain? Why?', 'Profit (normal operating revenue from sale of goods), whereas Gain arises from incidental transactions like selling machinery.'],
    ]
  },
  {
    bookPage: '22–23 (PDF P.22–23)',
    snipPage: 23,
    section: 'Questions for Practice — Short Answers (Q1–Q7)',
    exampleQ: 'Sample (Short Q1–Q2, P.22): Define accounting and state the end product of financial accounting.',
    exampleSteps: '• <strong>Accounting:</strong> Process of identifying, measuring, recording and communicating economic information to users.<br/>• <strong>End Product:</strong> Financial Statements — <strong>Profit & Loss Account</strong> and <strong>Balance Sheet</strong>.',
    practice: [
      ['1. [NCERT Short Q3] Enumerate the main objectives of accounting.', 'Systematic record of transactions; ascertaining profit/loss; depicting financial position; communicating info to users.'],
      ['2. [NCERT Short Q4] Who are the users of accounting information?', 'Internal users (Management, CEO, Managers) & External users (Investors, Creditors, Banks, Tax Authorities, Customers, Competitors).'],
      ['3. [NCERT Short Q5] State the nature of accounting information required by long-term lenders.', 'Solvency, long-term earning capacity, creditworthiness, and ability to repay principal & interest on schedule.'],
      ['4. [NCERT Short Q6] Who are the external users of information? Give any four examples.', 'Users outside the entity: Investors, Creditors/Lenders, Government/Tax Authorities, Regulatory Agencies (SEBI), Customers.'],
      ['5. [NCERT Short Q7] Enumerate the information needs of management.', 'Cost of sales, profitability, budgeting, pricing decisions, capital expenditure, and internal performance comparisons.'],
    ]
  },
  {
    bookPage: '23 (PDF P.23)',
    snipPage: 23,
    section: 'Questions for Practice — Short Answers (Q8–Q15)',
    exampleQ: 'Sample (Short Q9, P.23): Distinguish between Debtors and Creditors, and between Profit and Gain.',
    exampleSteps: '• <strong>Debtors vs Creditors:</strong> Debtors owe money TO the firm (Asset); Creditors are owed money BY the firm (Liability).<br/>• <strong>Profit vs Gain:</strong> Profit = operating excess of revenue over expenses; Gain = incidental profit (e.g. sale of fixed asset).',
    practice: [
      ['1. [NCERT Short Q8] Give any three examples of revenues.', 'Sales revenue, Commission received, Interest received (also Dividends, Royalties, Rent received).'],
      ['2. [NCERT Short Q10] "Accounting information should be comparable." Agree? Give two reasons.', 'Yes! Needed for (i) Inter-firm comparison with competitors, and (ii) Inter-period comparison across previous years.'],
      ['3. [NCERT Short Q11] If accounting info is not clearly presented, which qualitative characteristic is violated?', 'Understandability.'],
      ['4. [NCERT Short Q12] "The role of accounting has changed over time." Agree? Explain briefly.', 'Yes — shifted from mere book-keeping to an information system aiding decision-making, forensic accounting, e-commerce & sustainability.'],
      ['5. [NCERT Short Q13–Q15] Explain with 1 example: Fixed assets, Revenue, Expenses, Short-term liability, Capital; why study accounting?', 'Fixed Asset (Machinery), Revenue (Sales), Expense (Salary), Short-term Liability (Creditors), Capital (Owner’s investment); needed to understand the language of business.'],
    ]
  },
  {
    bookPage: '23 (PDF P.23)',
    snipPage: 23,
    section: 'Questions for Practice — Long Answers (Q1–Q7)',
    exampleQ: 'Sample (Long Q1 & Q4, P.23): What do you mean by an Asset and what are the different types of Assets?',
    exampleSteps: '• <strong>Asset:</strong> Economic resource of an enterprise measurable in money providing future economic benefit.<br/>• <strong>Types:</strong> Non-Current Assets (Fixed Tangible/Intangible, Investments, Long-term Loans) & Current Assets (Cash, Inventories, Trade Receivables).',
    practice: [
      ['1. [NCERT Long Q1–Q2] Explain accounting, its objectives, and factors that necessitated systematic accounting.', 'Complex large-scale businesses, credit transactions, statutory laws & need for accurate profit/position made systematic records essential.'],
      ['2. [NCERT Long Q3] Describe the informational needs of any four external users.', 'Investors (return/risk), Banks/Lenders (liquidity/solvency), Tax Authorities (tax assessment), Customers (continuity of supply).'],
      ['3. [NCERT Long Q5] Explain Gain and Profit and distinguish between them with examples.', 'Profit comes from core operations (Sales > Expenses); Gain comes from non-operating/incidental events (selling machinery above book value).'],
      ['4. [NCERT Long Q6] Explain the four qualitative characteristics of accounting information.', 'Reliability (verifiable, neutral, faithful), Relevance (timely, predictive/feedback), Understandability (clear), Comparability (inter-firm/period).'],
      ['5. [NCERT Long Q7] Describe the role of accounting in the modern world.', 'Language of business, historical record, current economic reality, information system, and specialised service/commodity.'],
    ]
  },
  {
    bookPage: '24 (PDF P.24)',
    snipPage: 24,
    section: 'Activity 1 — Classification of Assets & Liabilities (Current vs Non-Current)',
    exampleQ: 'Sample (Activity 1, P.24): Classify: (a) Machinery  (b) Sundry Creditors  (c) Cash at Bank  (d) Loan from Bank (3 yrs).',
    exampleSteps: '• Machinery → <strong>Non-Current Asset</strong> | Sundry Creditors → <strong>Current Liability</strong>.<br/>• Cash at Bank → <strong>Current Asset</strong> | Loan from Bank → <strong>Non-Current Liability</strong>.',
    practice: [
      ['1. [NCERT Activity 1] Classify: Goodwill, Bills Payable, Land & Building, Furniture.', 'Goodwill = Non-Current Asset; Bills Payable = Current Liability; Land & Building = Non-Current Asset; Furniture = Non-Current Asset.'],
      ['2. [NCERT Activity 1] Classify: Computer Software, Motor Vehicles, Inventory, Investments (long-term).', 'Computer Software = Non-Current Asset (Intangible); Motor Vehicles = Non-Current Asset; Inventory = Current Asset; Investments = Non-Current Asset.'],
      ['3. [NCERT Activity 1] Classify: Sundry Debtors, Patents, Air-Conditioners, Loose Tools.', 'Sundry Debtors = Current Asset; Patents = Non-Current Asset; Air-Conditioners = Non-Current Asset; Loose Tools = Current Asset (inventories).'],
      ['4. State the 12-month rule from Box 5 (P.18) for classifying Current vs Non-Current items.', 'Items realised/settled within 12 months or the operating cycle are Current; those held/payable beyond 12 months are Non-Current.'],
      ['5. Which two items in Activity 1 (P.24) are Intangible Non-Current Assets?', 'Goodwill and Patents (also Computer Software).'],
    ]
  }
];

buildMathsWorkbook({
  classLabel: 'Class 11 Accountancy',
  chapterTitle: 'Ch 1: Introduction to Accounting (लेखांकन — एक परिचय)',
  pdfCode: 'keac101',
  templateDir: path.join(__dirname, 'class-11', 'accountancy', 'ch01-introduction-to-accounting'),
  outPrefix: 'class11_acc_ch01',
  studentDriveUrl: 'https://drive.google.com/file/d/1q7rd6auDuS9Tdxwa6bqvntCo_u3mcjj4/view',
  teacherDriveUrl: 'https://drive.google.com/file/d/1rQF1x8qVrxPLCxS3yk968gMxj3pPErb0/view',
  units: CH01_UNITS
});
