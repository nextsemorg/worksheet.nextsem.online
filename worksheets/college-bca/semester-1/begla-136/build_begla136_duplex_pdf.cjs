/**
 * BEGLA-136 Complete Duplex-Ready A4 PYQ & Practice Workbook (June 2026 & Dec 2025 TEE)
 * - Page 1: Cover + Master Session Index (Front)
 * - Page 2: BEGLA-136 Quick-Reference Sheet (CV, Application, Email & Speech Formats)
 * - Pages 3..24: 1 Official IGNOU Question + Complete Model Solution + Practice Task = 1 Full A4 Page
 */

const fs = require("fs");
const path = require("path");
const cp = require("child_process");
const QRCode = require(require.resolve("qrcode", {
  paths: [
    "c:/Users/Manoj/nextsemorg/ncert.nextsem.online",
    "c:/Users/Manoj/nextsemorg/bca.nextsem.online",
  ],
}));

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const OUT_DIR = "C:\\Users\\Manoj\\.gemini\\antigravity\\brain\\3ae888fe-e94b-4467-b784-ad5deda772d5\\scratch";
const PORTAL_URL = "https://bca.nextsem.online/bca/semester-1/begla-136-english";

const ITEMS = [
  // ================= JUNE 2026 TEE =================
  {
    session: "June 2026 TEE",
    qNo: "Sec A • Q1",
    marks: "10 Marks",
    topic: "Vocabulary & Workplace Sentences",
    img: "j26_q01.png",
    question: "Use the following words in sentences of your own: (a) Persuasive, (b) Visionary, (c) Recruitment, (d) Boom, (e) Profile.",
    solution: [
      "<strong>(a) Persuasive:</strong> Her <em>persuasive</em> presentation convinced the management to approve the new remote-work policy.",
      "<strong>(b) Visionary:</strong> A <em>visionary</em> leader anticipates market shifts early and guides the team toward long-term innovation.",
      "<strong>(c) Recruitment:</strong> The HR department has launched a campus <em>recruitment</em> drive to hire fresh software graduates.",
      "<strong>(d) Boom:</strong> The rapid <em>boom</em> in AI and cloud computing has created thousands of high-skilled jobs across India.",
      "<strong>(e) Profile:</strong> Please update your LinkedIn <em>profile</em> with your latest internships and technical certifications before applying."
    ],
    practice: "Frame original workplace sentences for: (a) Proactive, (b) Synergy, (c) Deadline, (d) Appraisal, (e) Etiquette."
  },
  {
    session: "June 2026 TEE",
    qNo: "Sec A • Q2",
    marks: "10 Marks",
    topic: "Job Application Letter",
    question: "You are interested in applying for the position of an editor in a publishing house. Write an application for this position, showing how you are suitable for this job.",
    solution: [
      "<strong>From:</strong> Ananya Sharma, 42/B Sector 15, Noida | <strong>Date:</strong> 15 June 2026<br><strong>To:</strong> The HR Manager, Horizon Academic Publishers, New Delhi",
      "<strong>Subject:</strong> Application for the Post of Editorial Assistant / Editor",
      "<strong>Salutation &amp; Opening:</strong> Dear Sir/Madam, With reference to your advertisement in <em>The Hindustan Times</em>, I wish to apply for the position of Editor in your publishing house.",
      "<strong>Suitability &amp; Skills:</strong> I hold an M.A. in English Literature and have 2 years of experience proofreading academic manuscripts, verifying citations, and coordinating with authors under tight deadlines. My strong command of grammar, style guides (APA/Chicago), and digital editing tools makes me well-suited for this role.",
      "<strong>Closing:</strong> I have enclosed my CV for your review and look forward to an interview. Yours sincerely, Ananya Sharma."
    ],
    practice: "Draft a short job application for the post of Content Writer at a digital media agency."
  },
  {
    session: "June 2026 TEE",
    qNo: "Sec A • Q3",
    marks: "10 Marks",
    topic: "Career Portfolio",
    question: "What is a portfolio? Explain the importance of having a portfolio.",
    solution: [
      "<strong>Meaning of Portfolio:</strong> A career portfolio is an organised collection of work samples, certificates, project reports, awards, and recommendations that showcase a candidate's practical skills and achievements.",
      "<strong>1. Tangible Proof of Skills:</strong> Unlike a CV that only lists qualifications, a portfolio provides real evidence of what you have created or accomplished.",
      "<strong>2. Stand Out in Interviews:</strong> Presenting well-curated samples immediately distinguishes you from applicants with similar degrees.",
      "<strong>3. Self-Reflection &amp; Growth:</strong> Maintaining a portfolio helps you track your professional progress and identify areas for upskilling.",
      "<strong>4. Essential for Creative &amp; Tech Roles:</strong> Designers, writers, educators, and developers use digital portfolios (GitHub, Behance, Drive) to win clients and jobs."
    ],
    practice: "List 5 items you would include in your own digital career portfolio and explain why."
  },
  {
    session: "June 2026 TEE",
    qNo: "Sec A • Q4",
    marks: "10 Marks",
    topic: "Work Ethics",
    question: "Discuss the various characteristics of Work Ethics, by giving suitable examples.",
    solution: [
      "<strong>Work Ethics:</strong> Work ethics refer to the moral principles and professional standards that guide an employee's behaviour, attitude, and responsibility at the workplace.",
      "<strong>1. Punctuality &amp; Reliability:</strong> Arriving on time and meeting project deadlines consistently (e.g., submitting client reports before 5 PM as promised).",
      "<strong>2. Integrity &amp; Honesty:</strong> Being truthful in reporting work hours, finances, and mistakes without blaming colleagues.",
      "<strong>3. Accountability:</strong> Taking ownership of assigned tasks and outcomes rather than making excuses.",
      "<strong>4. Teamwork &amp; Respect:</strong> Collaborating politely with diverse colleagues and valuing others' viewpoints.",
      "<strong>5. Dedication &amp; Quality:</strong> Maintaining high standards even when unsupervised, avoiding misuse of company resources."
    ],
    practice: "Give two real-life workplace examples showing why integrity matters more than short-term speed."
  },
  {
    session: "June 2026 TEE",
    qNo: "Sec B • Q1",
    marks: "20 Marks",
    topic: "Qualities for Workplace Success",
    question: "Discuss some of the personal, social and professional qualities required to be successful at the workplace.",
    solution: [
      "<strong>1. Personal Qualities:</strong> Self-discipline, time management, adaptability, emotional intelligence, positive attitude, and continuous learning help an employee handle pressure and change effectively.",
      "<strong>2. Social / Interpersonal Qualities:</strong> Active listening, empathy, clear verbal communication, cultural sensitivity, and conflict-resolution skills foster trust and smooth collaboration within teams.",
      "<strong>3. Professional Qualities:</strong> Technical competence, strong work ethics, problem-solving ability, leadership, accountability, and adherence to organisational policies.",
      "<strong>4. Integration in Practice:</strong> For example, a software engineer needs technical coding skills (professional), calm stress-handling (personal), and clear client communication (social) to succeed."
    ],
    practice: "Write a 120-word paragraph identifying two personal and two social qualities you want to strengthen."
  },
  {
    session: "June 2026 TEE",
    qNo: "Sec B • Q2",
    marks: "20 Marks",
    topic: "Self-Profile & Career Goals",
    question: "Describe yourself. Write about your dreams and how do you plan to make them a reality.",
    solution: [
      "<strong>Personal Introduction:</strong> I am a dedicated undergraduate student with a strong interest in communication, technology, and continuous self-improvement. My strengths include analytical thinking, teamwork, and disciplined execution.",
      "<strong>Career Vision / Dreams:</strong> My goal is to build a meaningful career as a skilled IT/Communication specialist where I can solve real-world problems and contribute to inclusive education.",
      "<strong>Action Plan (Step-by-Step):</strong>",
      "• <em>Short-Term (1 Year):</em> Complete my degree with strong grades, master workplace English, and build practical projects/internships.",
      "• <em>Medium-Term (2–3 Years):</em> Gain industry experience, earn specialised certifications, and develop leadership skills.",
      "• <em>Long-Term:</em> Mentor younger students and lead impactful digital initiatives."
    ],
    practice: "Draft your own 3-step career action plan (Short-term, Medium-term, Long-term)."
  },
  {
    session: "June 2026 TEE",
    qNo: "Sec B • Q3",
    marks: "20 Marks",
    topic: "Responding to Job Advertisements",
    question: "Discuss various steps involved in responding to a classified job advertisement by giving suitable examples.",
    solution: [
      "<strong>1. Careful Reading &amp; Analysis:</strong> Note the exact job title, required qualifications, experience, skills, reference code, and last date (e.g., 'Ref: HR/2026/04').",
      "<strong>2. Self-Assessment:</strong> Match your skills and experience against the job criteria honestly.",
      "<strong>3. Tailoring the CV/Resume:</strong> Highlight relevant projects and keywords mentioned in the ad (e.g., 'digital marketing' or 'SQL').",
      "<strong>4. Writing a Targeted Cover Letter:</strong> Address the specific employer, state the post applied for, and explain how you add value.",
      "<strong>5. Verification &amp; Submission:</strong> Proofread for spelling/grammar errors, attach required documents in PDF format, and submit via the prescribed mode before the deadline."
    ],
    practice: "Write a 5-point checklist to verify before clicking 'Send' on a job application email."
  },
  {
    session: "June 2026 TEE",
    qNo: "Sec B • Q4",
    marks: "20 Marks",
    topic: "Curriculum Vitae (CV)",
    question: "Prepare a CV (Curriculum Vitae) for a job that you wish to apply for. Organise your points under various headings like educational qualification, etc.",
    solution: [
      "<strong>ROHIT VERMA</strong> | Email: rohit.verma@email.com | Phone: +91-98XXXXXXXX | New Delhi",
      "<strong>Career Objective:</strong> Seeking an entry-level Junior Software / Operations Associate role to apply analytical and communication skills.",
      "<strong>Educational Qualifications:</strong><br>• B.C.A. (IGNOU) — 2026 (74%) | • Class XII (CBSE) — 2023 (82%) | • Class X (CBSE) — 2021 (85%)",
      "<strong>Technical &amp; Soft Skills:</strong> MS Office, Python, HTML/CSS, Business Writing, Team Collaboration, Time Management.",
      "<strong>Experience / Projects:</strong> 3-Month Summer Internship at NextSem Digital (documented user guides &amp; assisted client support).",
      "<strong>Achievements &amp; Interests:</strong> Winner of Inter-College Debate 2025; Reading &amp; Community Volunteering.",
      "<strong>Declaration:</strong> I hereby declare that the above information is true to the best of my knowledge."
    ],
    practice: "Draft your own 1-page CV skeleton with Objective, Education, Skills, and Projects."
  },
  {
    session: "June 2026 TEE",
    qNo: "Sec B • Q5",
    marks: "20 Marks",
    topic: "Interview Q&A (PR Communication Expert)",
    question: "You are planning to appear for an interview for the position of a communication expert in a PR firm. Write down ten meaningful questions you expect to be asked and your answers/responses.",
    solution: [
      "<strong>Q1. Tell us about yourself.</strong> — I am a communication graduate skilled in media writing, crisis messaging, and digital PR campaigns.",
      "<strong>Q2. Why do you want to join our PR firm?</strong> — Your agency's creative brand campaigns align with my passion for strategic storytelling.",
      "<strong>Q3. How do you handle negative publicity?</strong> — Acknowledge facts quickly, issue a transparent statement, and coordinate proactive follow-ups.",
      "<strong>Q4. What makes a press release effective?</strong> — A sharp headline, clear '5Ws &amp; 1H' in the lead, and credible quotes.",
      "<strong>Q5. How do you measure PR success?</strong> — Through media reach, sentiment analysis, engagement, and share of voice.",
      "<strong>Q6–Q10 (Key Topics):</strong> <em>Q6:</em> Handling tight deadlines (prioritisation); <em>Q7:</em> Social media crisis example; <em>Q8:</em> Dealing with difficult clients (active listening); <em>Q9:</em> Biggest strength (adaptability); <em>Q10:</em> Questions for the panel (team structure &amp; goals)."
    ],
    practice: "Write full 2-line answers for Q6, Q7, and Q8 from the list above."
  },
  {
    session: "June 2026 TEE",
    qNo: "Sec B • Q6",
    marks: "20 Marks",
    topic: "Workplace Speech Writing",
    question: "Write a speech you have been asked to deliver at your workplace on 'Gender and Culture Sensitivity at the Workplace.'",
    solution: [
      "<strong>Greeting:</strong> Good morning respected Directors, colleagues, and friends. Today I am honoured to speak on <em>Gender and Culture Sensitivity at the Workplace</em>.",
      "<strong>Body — Meaning &amp; Need:</strong> Modern organisations bring together people of diverse genders, languages, regions, and beliefs. Sensitivity means respecting every individual's dignity and ensuring equal opportunity without bias.",
      "<strong>Key Practices:</strong> Avoid stereotypes and insensitive jokes; use inclusive language; listen respectfully to all team members; ensure safe, bias-free evaluation and zero tolerance for harassment.",
      "<strong>Benefits:</strong> Inclusive workplaces experience higher morale, better creativity, and stronger retention.",
      "<strong>Conclusion:</strong> Let us pledge to make empathy and respect our daily habit. Thank you!"
    ],
    practice: "Write the opening 5 lines of a workplace speech on 'Importance of Teamwork'."
  },
  {
    session: "June 2026 TEE",
    qNo: "Sec B • Q7",
    marks: "20 Marks",
    topic: "Presentations & Customer Service",
    question: "What is the importance of presentations? Write down an outline of a presentation on 'Essentials of Good Customer Service.'",
    solution: [
      "<strong>Importance of Presentations:</strong> Presentations help convey complex ideas clearly, persuade clients/management, align teams, and build professional credibility using visual aids.",
      "<strong>Presentation Outline — 'Essentials of Good Customer Service':</strong>",
      "• <strong>Slide 1 (Title):</strong> Essentials of Good Customer Service — Building Lasting Trust.",
      "• <strong>Slide 2 (Introduction):</strong> Why customer satisfaction drives retention and brand reputation.",
      "• <strong>Slide 3 (Core Pillars):</strong> Active listening, empathy, prompt response time, and product knowledge.",
      "• <strong>Slide 4 (Handling Complaints):</strong> Stay calm, apologise sincerely, offer fast solutions, and follow up.",
      "• <strong>Slide 5 (Conclusion &amp; Q&amp;A):</strong> Key takeaways &amp; open floor for questions."
    ],
    practice: "Create a 5-slide outline on 'Effective Time Management for Students'."
  },

  // ================= DEC 2025 TEE =================
  {
    session: "Dec 2025 TEE",
    qNo: "Sec A • Q1",
    marks: "10 Marks",
    topic: "Vocabulary & Workplace Sentences",
    question: "Use the following words in sentences of your own: (a) Internet, (b) Multinational, (c) Advertisement, (d) Receptive, (e) Strategy.",
    solution: [
      "<strong>(a) Internet:</strong> High-speed <em>Internet</em> connectivity enables teams across continents to collaborate seamlessly.",
      "<strong>(b) Multinational:</strong> She joined a <em>multinational</em> IT corporation as a junior business analyst.",
      "<strong>(c) Advertisement:</strong> The company published a detailed job <em>advertisement</em> in leading national newspapers.",
      "<strong>(d) Receptive:</strong> A good manager stays <em>receptive</em> to constructive feedback from junior staff.",
      "<strong>(e) Strategy:</strong> Our marketing <em>strategy</em> focuses on regional language content to reach Tier-2 cities."
    ],
    practice: "Use in sentences: (a) Collaboration, (b) Innovation, (c) Punctual, (d) Feedback, (e) Negotiate."
  },
  {
    session: "Dec 2025 TEE",
    qNo: "Sec A • Q2",
    marks: "10 Marks",
    topic: "Job Application (Advertising)",
    question: "You are interested in applying for the position of an advertising professional in an advertising agency. Write an application for this position showing how you are suitable for this job.",
    solution: [
      "<strong>From:</strong> Kabir Mehta, 18 MG Road, Bengaluru | <strong>Date:</strong> 10 Dec 2025<br><strong>To:</strong> The Creative Director, Spark Media &amp; Advertising Pvt. Ltd.",
      "<strong>Subject:</strong> Application for the Position of Advertising Executive",
      "<strong>Opening:</strong> Dear Sir/Madam, I am writing to express my keen interest in the Advertising Executive position advertised on your portal.",
      "<strong>Suitability:</strong> With a degree in Mass Communication and 1.5 years of experience designing digital ad campaigns, copywriting, and analysing consumer trends, I have helped boost client engagement by 30%. My creativity and deadline discipline make me an ideal fit.",
      "<strong>Closing:</strong> Please find my CV and portfolio attached. Yours faithfully, Kabir Mehta."
    ],
    practice: "Write the middle 'Suitability' paragraph for applying as a Junior Graphic Designer."
  },
  {
    session: "Dec 2025 TEE",
    qNo: "Sec A • Q3",
    marks: "10 Marks",
    topic: "Body Language in Interviews",
    question: "Discuss how body language can be used effectively during interviews.",
    solution: [
      "<strong>Role of Body Language:</strong> Non-verbal communication conveys confidence, honesty, and enthusiasm even before you speak.",
      "<strong>1. Firm Handshake &amp; Greeting:</strong> Greet the panel with a polite smile and confident posture.",
      "<strong>2. Eye Contact:</strong> Maintain natural eye contact with all panel members to show attentiveness and sincerity.",
      "<strong>3. Upright Posture:</strong> Sit straight without slouching or crossing arms defensively.",
      "<strong>4. Controlled Hand Gestures:</strong> Use natural hand movements to emphasise key points; avoid fidgeting, tapping feet, or checking your watch.",
      "<strong>5. Active Nodding:</strong> Nod gently while listening to questions to show engagement."
    ],
    practice: "List 3 positive body-language habits and 3 habits to strictly avoid in an interview."
  },
  {
    session: "Dec 2025 TEE",
    qNo: "Sec A • Q4",
    marks: "10 Marks",
    topic: "Short Notes (Gender & Culture)",
    question: "Write short notes on: (a) Gender perceptions, (b) Cultural awareness at the workplace.",
    solution: [
      "<strong>(a) Gender Perceptions:</strong> Gender perceptions refer to preconceived assumptions about roles, abilities, and behaviour based on gender (e.g., assuming leadership suits only men). Overcoming stereotypes ensures fair hiring, equal pay, respectful communication, and merit-based growth for all genders.",
      "<strong>(b) Cultural Awareness at the Workplace:</strong> Cultural awareness means understanding and respecting differences in language, festivals, food habits, communication styles, and values among colleagues. It prevents misunderstandings, reduces bias, and builds harmonious, high-performing global teams."
    ],
    practice: "Write a 50-word example of how cultural awareness helps a diverse project team."
  },
  {
    session: "Dec 2025 TEE",
    qNo: "Sec B • Q1",
    marks: "20 Marks",
    topic: "Workplace / College Profile",
    question: "Write a profile of any one person in your college/workplace in about 400–450 words.",
    solution: [
      "<strong>Title:</strong> <em>Profile of Prof. Rajesh Nair — Mentor &amp; Academic Coordinator</em>",
      "<strong>Introduction:</strong> Prof. Rajesh Nair has served as Senior Coordinator at our institute for 12 years and is widely admired for his clarity, warmth, and dedication.",
      "<strong>Background &amp; Expertise:</strong> Holding a Ph.D. in English, he has authored three communication handbooks and mentored over 1,500 students in interview and writing skills.",
      "<strong>Work Style &amp; Qualities:</strong> Known for arriving early and keeping an open-door policy, he listens patiently to student problems and resolves administrative issues calmly. His workshops on resume writing and ethics are always interactive.",
      "<strong>Conclusion:</strong> Prof. Nair's integrity and empathy make him a true role model in our academic community."
    ],
    practice: "Write a 100-word profile outline of a colleague or teacher you admire."
  },
  {
    session: "Dec 2025 TEE",
    qNo: "Sec B • Q2",
    marks: "20 Marks",
    topic: "Creative Job Hunting",
    question: "What do you understand by 'Creative Job Hunting'? Explain with suitable examples.",
    solution: [
      "<strong>Meaning:</strong> Creative job hunting means going beyond routine job-portal applications to proactively discover opportunities and showcase your value to employers.",
      "<strong>1. Professional Networking:</strong> Connecting with alumni, mentors, and industry peers on LinkedIn or seminars to learn about unadvertised openings (hidden job market).",
      "<strong>2. Cold Emailing / Pitching:</strong> Sending a crisp value-proposition email + portfolio directly to startups or firms you want to work with.",
      "<strong>3. Demonstrating Work Publicly:</strong> Sharing blogs, GitHub projects, or design case studies online so recruiters find you.",
      "<strong>4. Internships &amp; Volunteering:</strong> Turning short-term freelance or volunteer roles into full-time offers through strong performance."
    ],
    practice: "Write 3 creative ways a BCA student can find a job without relying only on job portals."
  },
  {
    session: "Dec 2025 TEE",
    qNo: "Sec B • Q3",
    marks: "20 Marks",
    topic: "Curriculum Vitae (CV)",
    question: "Prepare a CV (Curriculum Vitae) for a job that you wish to apply for. Organise your points under various headings like educational qualifications, professional qualifications etc.",
    solution: [
      "<strong>PRIYA SINGH</strong> | priya.singh@email.com | +91-99XXXXXXXX | Lucknow",
      "<strong>Career Summary:</strong> Detail-oriented graduate seeking an Executive Trainee role in HR / Administration.",
      "<strong>Educational Qualifications:</strong> B.A. (Hons) English (2025, 76%) | Class XII (2022, 86%) | Class X (2020, 88%).",
      "<strong>Professional Qualifications:</strong> Diploma in Office Automation &amp; HR Analytics (2025); Certificate in Business Communication.",
      "<strong>Core Competencies:</strong> Recruitment Coordination, MS Excel, Minutes of Meeting, Interpersonal Communication.",
      "<strong>Work Experience:</strong> 6-Month HR Intern at Apex Solutions — screened resumes and scheduled 40+ interviews.",
      "<strong>References:</strong> Available upon request."
    ],
    practice: "Add a 'Professional Qualifications' and 'Core Competencies' block to your CV draft."
  },
  {
    session: "Dec 2025 TEE",
    qNo: "Sec B • Q4",
    marks: "20 Marks",
    topic: "Interview Q&A (Assistant HR Manager)",
    question: "You are planning to appear for an interview for the position of an Assistant Manager in an HR firm. Write about ten questions you expect to be asked and your answers/responses.",
    solution: [
      "<strong>Q1. Why HR management?</strong> — I enjoy aligning people's strengths with organisational goals and building positive work culture.",
      "<strong>Q2. How do you screen candidates?</strong> — Match core skills, verify project depth, and assess cultural fit.",
      "<strong>Q3. How do you handle workplace conflict?</strong> — Listen neutrally to both sides, focus on facts, and mediate a fair resolution.",
      "<strong>Q4. What HR tools do you know?</strong> — ATS platforms, MS Excel, Google Workspace, and onboarding trackers.",
      "<strong>Q5. How do you ensure confidentiality?</strong> — Strictly lock salary/personal records and share only on a need-to-know basis.",
      "<strong>Q6–Q10 (Key Topics):</strong> <em>Q6:</em> Reducing employee attrition (feedback &amp; growth); <em>Q7:</em> Conducting exit interviews; <em>Q8:</em> Handling an angry employee; <em>Q9:</em> Biggest achievement; <em>Q10:</em> Why hire you?"
    ],
    practice: "Write complete 2-line answers for Q6, Q8, and Q10."
  },
  {
    session: "Dec 2025 TEE",
    qNo: "Sec B • Q5",
    marks: "20 Marks",
    topic: "Speech Writing (Discipline)",
    question: "Write out a speech you have been asked to deliver to a group of young persons in your community on 'Importance of discipline in life.'",
    solution: [
      "<strong>Opening:</strong> Good morning dear friends and community members. Today I want to share a simple truth about the <em>Importance of Discipline in Life</em>.",
      "<strong>Core Message:</strong> Discipline is not punishment—it is the bridge between our dreams and reality. Motivation gets us started, but discipline keeps us going when things get tough.",
      "<strong>Practical Habits:</strong> Waking up on time, limiting screen distractions, respecting commitments, and studying/working consistently every day compound into massive success.",
      "<strong>Closing:</strong> Small daily discipline builds extraordinary confidence and freedom. Let us start with one disciplined habit today. Thank you!"
    ],
    practice: "Write a 60-word closing appeal for a youth speech on 'Digital Discipline'."
  },
  {
    session: "Dec 2025 TEE",
    qNo: "Sec B • Q6",
    marks: "20 Marks",
    topic: "Business E-mails (Do's & Don'ts)",
    question: "Discuss the do's and don'ts while writing business e-mails by giving suitable examples.",
    solution: [
      "<strong>DO's of Business E-mails:</strong>",
      "• Use a clear, specific <strong>Subject Line</strong> (e.g., <em>'Q3 Sales Report — Due 20 Dec'</em>).",
      "• Start with a polite professional salutation (<em>'Dear Ms. Rao,'</em>) and keep paragraphs brief with bullet points.",
      "• Proofread grammar, verify attachments before sending, and include a clean signature block.",
      "<strong>DON'Ts of Business E-mails:</strong>",
      "• Never use slang, emojis, or ALL CAPS (which looks like shouting).",
      "• Avoid vague subjects like <em>'Urgent!!'</em> or <em>'Hi'</em>, and never hit 'Reply All' unnecessarily or send emails in anger."
    ],
    practice: "Rewrite this bad email subject & opener professionally: Subject: 'hey' | Body: 'pls send the file asap thx'."
  },
  {
    session: "Dec 2025 TEE",
    qNo: "Sec B • Q7",
    marks: "20 Marks",
    topic: "Group Discussions in Recruitment",
    question: "What is the purpose of discussions in a recruitment process? Identify the skills and attitudes needed when participating in a discussion.",
    solution: [
      "<strong>Purpose of Group Discussions (GD):</strong> Employers use GDs to evaluate how candidates think, communicate, collaborate, and lead in a real team setting—qualities a written test or CV cannot reveal.",
      "<strong>Key Skills Needed:</strong> Clear articulation, logical structuring of points, active listening, time management, and summarising ability.",
      "<strong>Key Attitudes Needed:</strong> Respecting differing opinions, remaining calm under disagreement, avoiding interrupting or dominating others, and encouraging quieter members to speak.",
      "<strong>Conclusion:</strong> A balanced contributor who adds value and builds consensus stands out positively."
    ],
    practice: "List 4 polite phrases you can use to disagree constructively in a Group Discussion."
  }
];

const CSS = `
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  html, body { margin: 0; padding: 0; background: #fff; font-family: "Segoe UI", Arial, sans-serif; color: #0f172a; }
  .page {
    width: 210mm; height: 297mm; padding: 9mm 11mm 7mm 16mm;
    page-break-after: always; page-break-inside: avoid; overflow: hidden;
    display: flex; flex-direction: column; justify-content: space-between;
    position: relative; background: #fff;
  }
  .punch { position: absolute; left: 5mm; top: 8mm; bottom: 8mm; width: 6mm; border-right: 1.5px dashed #94a3b8; }

  .top-bar { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0f172a; padding-bottom: 4px; margin-bottom: 6px; }
  .brand { font-size: 9pt; font-weight: 900; color: #0f172a; }
  .pill { background: #0f172a; color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 7.5pt; font-weight: 800; }
  .pill-green { background: #dcfce7; color: #065f46; border: 1px solid #059669; padding: 2px 8px; border-radius: 4px; font-size: 7.5pt; font-weight: 800; }

  .cov-hero { border: 2px solid #0f172a; border-left: 6px solid #059669; border-radius: 8px; padding: 14px 16px; background: #f8fafc; display: flex; justify-content: space-between; align-items: center; gap: 14px; margin: 10px 0; }
  .tbl { width: 100%; border-collapse: collapse; font-size: 8.8pt; margin-top: 8px; }
  .tbl th, .tbl td { border: 1px solid #cbd5e1; padding: 6px 9px; text-align: left; }
  .tbl th { background: #0f172a; color: #fff; font-weight: 800; }
  .ref-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 8px; }
  .ref-card { border: 1.5px solid #0f172a; border-radius: 6px; padding: 9px 11px; background: #f8fafc; font-size: 8.2pt; line-height: 1.38; }
  .ref-card h3 { margin: 0 0 5px 0; font-size: 9.2pt; color: #065f46; border-bottom: 1px solid #cbd5e1; padding-bottom: 3px; }

  .qp-grid { display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 6px; flex: 1; margin: 4px 0; }
  .qp-cell { border: 1.5px solid #0f172a; border-radius: 5px; padding: 3px; background: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; overflow: hidden; }
  .qp-cell-lbl { font-size: 7.5pt; font-weight: 900; color: #0f172a; background: #e2e8f0; width: 100%; text-align: center; padding: 1px 0; border-radius: 3px; margin-bottom: 2px; }
  .qp-cell img { max-width: 100%; max-height: 118mm; object-fit: contain; }

  .q-shot-box { border: 1.6px solid #0f172a; border-radius: 6px; padding: 6px 10px; background: #ffffff; margin-bottom: 8px; }
  .q-lbl { font-size: 8.5pt; font-weight: 900; text-transform: uppercase; color: #1e3a8a; letter-spacing: 0.04em; margin-bottom: 4px; }
  .q-shot-img { max-width: 100%; max-height: 62mm; object-fit: contain; display: block; margin: 0 auto; }

  .sol-box { border: 1.8px solid #059669; border-left: 5px solid #059669; border-radius: 6px; padding: 10px 13px; background: #f0fdf4; margin-bottom: 8px; }
  .sol-lbl { font-size: 9.5pt; font-weight: 900; text-transform: uppercase; color: #065f46; border-bottom: 1.5px solid #a7f3d0; padding-bottom: 4px; margin-bottom: 7px; }
  .sol-pt { font-size: 12pt; line-height: 1.48; margin-bottom: 6px; color: #0f172a; }

  .prac-box { flex: 1; border: 1.5px dashed #475569; border-radius: 6px; padding: 7px 11px; display: flex; flex-direction: column; gap: 4px; min-height: 22mm; }
  .prac-q { font-size: 10.5pt; font-weight: 800; color: #0f172a; line-height: 1.32; }
  .ans-lines { flex: 1; background-image: repeating-linear-gradient(to bottom, transparent, transparent 7.5mm, #cbd5e1 7.5mm, #cbd5e1 7.8mm); font-size: 8pt; color: #64748b; font-weight: 700; }

  .ftr { display: flex; justify-content: space-between; align-items: center; border-top: 1.5px solid #0f172a; padding-top: 3px; font-size: 7.4pt; font-weight: 800; color: #334155; }
`;

function renderCover(qrSvg, totalPages) {
  return `
  <div class="page">
    <div class="punch"></div>
    <div>
      <div class="top-bar">
        <span class="brand">NextSem Academy • IGNOU BCA / BAG (Semester 1)</span>
        <span class="pill">DUPLEX A4 • SPIRAL READY (16mm)</span>
      </div>
      <div class="cov-hero">
        <div>
          <div style="font-size:8.5pt;font-weight:900;color:#059669;letter-spacing:0.06em;">BEGLA-136 : ENGLISH AT THE WORKPLACE • SOLVED PYQ WORKBOOK</div>
          <h1 style="margin:4px 0 6px 0;font-size:21pt;font-weight:900;line-height:1.12;">IGNOU TEE Question Papers &amp; Model Solutions</h1>
          <div style="font-size:9pt;font-weight:700;color:#334155;">Official Questions + Step-by-Step Model Answers + Practice Tasks with Ruled Answer Space (22 Complete Questions • June 2026 &amp; Dec 2025 TEE)</div>
        </div>
        <div style="width:76px;height:76px;border:1.5px solid #0f172a;padding:3px;background:#fff;border-radius:6px;flex-shrink:0;">${qrSvg}</div>
      </div>

      <table class="tbl">
        <thead>
          <tr><th>#</th><th>TEE Exam Session</th><th>Questions Covered</th><th>Page Range</th><th>Status</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td><strong>Cover &amp; Quick Formats Sheet</strong></td><td>Index + CV / Letter / Email / Speech Guide</td><td>Pages 1 – 2</td><td><span class="pill-green">Included</span></td></tr>
          <tr><td>2</td><td><strong>June 2026 TEE</strong></td><td>Complete Paper (P.3) + 11 Screenshot Solutions</td><td>Pages 3 – 14</td><td><span class="pill-green">Solved</span></td></tr>
          <tr><td>3</td><td><strong>December 2025 TEE</strong></td><td>Complete Paper (P.15) + 11 Screenshot Solutions</td><td>Pages 15 – 26</td><td><span class="pill-green">Solved</span></td></tr>
        </tbody>
      </table>

      <div style="margin-top:14px;border:1.5px solid #0f172a;border-radius:6px;padding:10px 14px;background:#f8fafc;font-size:8.6pt;line-height:1.45;">
        <strong>Course Structure (16 Units • 4 Blocks):</strong><br>
        • <strong>Block 1:</strong> Exploring the Job Market (Profiling, Job Ads, CV, Portfolios)<br>
        • <strong>Block 2:</strong> Preparing for Job Interviews (Job Applications, Interview Q&amp;A, Body Language)<br>
        • <strong>Block 3:</strong> Skills for the Workplace-I (Work Ethics, Teamwork, Gender &amp; Cultural Sensitivity)<br>
        • <strong>Block 4:</strong> Skills for the Workplace-II (Business Emails, Presentations, Group Discussions, Speeches)
      </div>
    </div>

    <div>
      <div style="border:1.5px solid #0f172a;border-radius:6px;padding:10px 14px;display:grid;grid-template-columns:1fr 1fr;gap:8px 18px;font-size:9pt;font-weight:800;margin-bottom:8px;">
        <div>Student Name: ___________________________</div>
        <div>Enrollment No: __________________________</div>
        <div>Course: BEGLA-136 (English at the Workplace)</div>
        <div>Author: Er. Manoj Kumar • NextSem Academy</div>
      </div>
      <div class="ftr">
        <span>Built by NextSem Academy • https://bca.nextsem.online</span>
        <span>Page 1 of ${totalPages}</span>
      </div>
    </div>
  </div>`;
}

function renderRefSheet(totalPages) {
  return `
  <div class="page">
    <div class="punch"></div>
    <div>
      <div class="top-bar">
        <span class="brand">BEGLA-136 • Quick-Reference Formats Sheet (Back of Cover)</span>
        <span class="pill">EXAM CHEAT SHEET</span>
      </div>
      <div class="ref-grid">
        <div class="ref-card">
          <h3>1. Job Application Letter Format</h3>
          • <strong>Sender's Address &amp; Date</strong> (Top Left)<br>
          • <strong>Receiver's Designation &amp; Address</strong><br>
          • <strong>Subject:</strong> Application for the Post of [Title]<br>
          • <strong>Salutation:</strong> Dear Sir/Madam,<br>
          • <strong>Para 1:</strong> Reference to advertisement + post applied for.<br>
          • <strong>Para 2:</strong> Qualifications, experience &amp; why you fit.<br>
          • <strong>Para 3:</strong> Reference to enclosed CV + interview request.<br>
          • <strong>Sign-off:</strong> Yours sincerely, [Name]
        </div>
        <div class="ref-card">
          <h3>2. Curriculum Vitae (CV) Headings</h3>
          • <strong>Header:</strong> Name, Phone, Email, City<br>
          • <strong>Career Objective:</strong> 2 lines tailored to job<br>
          • <strong>Educational Qualifications:</strong> Reverse chronological table<br>
          • <strong>Professional Qualifications / Certifications</strong><br>
          • <strong>Work Experience / Internships</strong><br>
          • <strong>Key Skills:</strong> Technical + Soft Skills<br>
          • <strong>Achievements, Hobbies &amp; Declaration</strong>
        </div>
        <div class="ref-card">
          <h3>3. Business E-mail Do's &amp; Don'ts</h3>
          • <strong>Do:</strong> Clear specific Subject, polite greeting, bulleted points, clean signature, proofread.<br>
          • <strong>Don't:</strong> No slang/emojis, no ALL CAPS, no vague subjects ('Hi'/'Urgent'), no angry replies.<br>
          • <strong>Always:</strong> Check attachments before clicking Send!
        </div>
        <div class="ref-card">
          <h3>4. Workplace Speech &amp; Presentation</h3>
          • <strong>Greeting:</strong> Address Chairperson, Colleagues &amp; Audience.<br>
          • <strong>Opening:</strong> Hook + clear statement of topic.<br>
          • <strong>Body:</strong> 3–4 logical points with workplace examples.<br>
          • <strong>Closing:</strong> Actionable takeaway + 'Thank you!'
        </div>
        <div class="ref-card">
          <h3>5. Interview Body Language &amp; GD</h3>
          • Maintain natural eye contact, upright posture, polite smile.<br>
          • Avoid fidgeting, crossing arms, or interrupting.<br>
          • In Group Discussions: listen actively, add structured points, respect differing views.
        </div>
        <div class="ref-card">
          <h3>6. Exam Strategy (100 Marks • 3 Hours)</h3>
          • <strong>Section A (2×10 = 20M):</strong> Vocab sentences, short notes, letters.<br>
          • <strong>Section B (4×20 = 80M):</strong> CV, 10 Interview Q&amp;A, Speech, Presentation outline, Creative Job Hunting.<br>
          • Underline keywords &amp; use clear headings!
        </div>
      </div>
    </div>
    <div class="ftr">
      <span>BEGLA-136 Quick-Reference Sheet • Duplex Print Ready</span>
      <span>Page 2 of ${totalPages}</span>
    </div>
  </div>`;
}

const IMG_DIR = path.join(OUT_DIR, "begla136_imgs");

function renderQuestionPaperPage(session, prefix, pageNo, totalPages) {
  const cells = [1, 2, 3, 4].map((p) => {
    const uri = `file:///${path.join(IMG_DIR, `${prefix}_p${p}.png`).replace(/\\/g, "/")}`;
    return `<div class="qp-cell"><div class="qp-cell-lbl">${session} — Official Paper Page ${p} of 4</div><img src="${uri}" /></div>`;
  }).join("");
  return `
  <div class="page">
    <div class="punch"></div>
    <div style="display:flex;flex-direction:column;flex:1;">
      <div class="top-bar">
        <span class="brand">NS • BEGLA-136 • ${session} — COMPLETE OFFICIAL QUESTION PAPER</span>
        <span class="pill">ALL 4 PAGES ON 1 SHEET</span>
      </div>
      <div class="qp-grid">${cells}</div>
    </div>
    <div class="ftr">
      <span>Official IGNOU TEE Question Paper • ${session} • BEGLA-136</span>
      <span>Page ${pageNo} of ${totalPages}</span>
    </div>
  </div>`;
}

function renderQuestionPage(it, imgName, pageNo, totalPages) {
  const imgUri = `file:///${path.join(IMG_DIR, imgName).replace(/\\/g, "/")}`;
  const solHtml = it.solution.map((s) => `<div class="sol-pt">${s}</div>`).join("");
  return `
  <div class="page">
    <div class="punch"></div>
    <div>
      <div class="top-bar">
        <span class="brand" style="font-size:10pt;">NS • BEGLA-136 • ${it.session} • ${it.qNo} (${it.marks})</span>
        <span class="pill-green" style="font-size:8.5pt;">${it.topic}</span>
      </div>
      <div class="q-shot-box">
        <div class="q-lbl">1. Official IGNOU Question Screenshot (${it.session} • ${it.qNo})</div>
        <img class="q-shot-img" src="${imgUri}" />
      </div>
      <div class="sol-box">
        <div class="sol-lbl">2. Complete Exam-Ready Model Solution</div>
        ${solHtml}
      </div>
    </div>
    <div class="prac-box">
      <div class="prac-q">3. Practice: ${it.practice}</div>
      <div class="ans-lines">Answer Space</div>
    </div>
    <div class="ftr" style="margin-top:5px;">
      <span>IGNOU Exam-Ready Solution • BEGLA-136 • Er. Manoj Kumar</span>
      <span>Page ${pageNo} of ${totalPages}</span>
    </div>
  </div>`;
}

function renderAllSessionPages(totalPages) {
  const j26 = ITEMS.filter((x) => x.session === "June 2026 TEE");
  const d25 = ITEMS.filter((x) => x.session === "Dec 2025 TEE");
  let out = "";
  let pg = 3;
  out += renderQuestionPaperPage("June 2026 TEE", "j26", pg++, totalPages);
  j26.forEach((it, idx) => {
    out += renderQuestionPage(it, `j26_q${String(idx + 1).padStart(2, "0")}.png`, pg++, totalPages);
  });
  out += renderQuestionPaperPage("Dec 2025 TEE", "d25", pg++, totalPages);
  d25.forEach((it, idx) => {
    out += renderQuestionPage(it, `d25_q${String(idx + 1).padStart(2, "0")}.png`, pg++, totalPages);
  });
  return out;
}

(async () => {
  const totalPages = ITEMS.length + 4;
  const qrSvg = await QRCode.toString(PORTAL_URL, { type: "svg", margin: 0 });
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${renderCover(qrSvg, totalPages)}${renderRefSheet(totalPages)}${renderAllSessionPages(totalPages)}</body></html>`;
  const htmlPath = path.join(OUT_DIR, "BEGLA-136_Duplex_Workbook_NextSem.html");
  const pdfPath = path.join(OUT_DIR, "BEGLA-136_Duplex_Workbook_NextSem.pdf");
  fs.writeFileSync(htmlPath, html, "utf8");
  const prof = path.join(process.env.TEMP, "chrome_begla136_" + Date.now());
  cp.execFileSync(CHROME, ["--headless=new", "--disable-gpu", `--user-data-dir=${prof}`, "--no-pdf-header-footer", `--print-to-pdf=${pdfPath}`, "file:///" + htmlPath.replace(/\\/g, "/")], { stdio: "inherit" });
  fs.rmSync(prof, { recursive: true, force: true });
  console.log("Built BEGLA-136 Workbook:", pdfPath, fs.statSync(pdfPath).size, "bytes");
})();
