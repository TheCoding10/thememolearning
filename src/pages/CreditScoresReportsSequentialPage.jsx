import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashTopbar from '../components/layout/DashTopbar.jsx';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';

const STORAGE_KEY = 'creditScoresReportsState';
const PAGE_KEY = 'pf-credit-scores';
const MAX_HEARTS = 5;
const COIN_PER_CORRECT = 5;
const SKIP_COIN_PER_LESSON = 30;
const MASTERY_PASS_PCT = 0.6;

const LESSONS = [
  {
    id: 1, title: 'What Credit Scores Are and Why They Matter', icon: '🔢',
    content: [
      'Your credit score is a three-digit number that quietly determines the cost of your entire financial life 🔢\n\nMortgages. Car loans. Credit cards. Apartment rentals. Insurance premiums. Even some job applications.\n\nAll are influenced - sometimes decisively - by a number most people barely understand.\n\nThis ignorance is extraordinarily expensive. This chapter eliminates it completely.',
      `The scale and what each range means 📊\n\nCredit scores range from 300 to 850. The higher, the better.\n\nPoor: 300–579. Difficulty qualifying for most credit. Secured cards and predatory lenders only. Very high interest rates on anything approved.\n\nFair: 580–669. Some approval options but at significantly elevated rates. May be denied for apartments and some jobs.\n\nGood: 670–739. Qualifies for most products. Competitive but not the best rates.\n\nVery Good: 740–799. Excellent approval odds. Near-best rates on most products.\n\nExceptional: 800–850. Best available rates on all products. Instant approvals. Maximum negotiating power.\n\nThe difference between \'Poor\' and \'Exceptional\' can cost or save hundreds of thousands of dollars over a lifetime.`,
      'The financial stakes - exactly what your score costs you 💵\n\nMortgage (30-year, $400,000 loan):\n\nScore 760+: ~6.5% rate → $2,528/month → $510,080 total interest\n\nScore 620–639: ~8.2% rate → $3,007/month → $682,520 total interest\n\nDifference: $172,440 in additional interest - for the same house, same bank, same loan amount. Only the credit score differs.\n\nCar loan (5-year, $35,000):\n\nScore 750+: ~5.5% → $667/month → $5,020 total interest\n\nScore 580–619: ~14.5% → $829/month → $14,740 total interest\n\nDifference: $9,720 in additional interest.\n\nInsurance premiums: in most states, insurers use credit-based insurance scores. Poor credit can increase auto insurance premiums by 60–115% annually.',
      `The three major credit bureaus - who collects your data 🗂️\n\nEquifax, Experian, and TransUnion are the three major consumer reporting agencies.\n\nThey are private companies - not government agencies. They are regulated by federal law but operated for profit.\n\nWhat they collect: payment history on all credit accounts, account balances and limits, types of credit, length of account history, public records (bankruptcies, tax liens), and collection accounts.\n\nWhat they don\'t collect: income, employment history (for score purposes), bank account balances, investment account balances, or your race, religion, or national origin (prohibited by law).\n\nCritical fact: the three bureaus operate independently. Your report at Equifax may differ from Experian. Not all creditors report to all three. Errors at one bureau do not automatically appear at others.`,
      'FICO vs. VantageScore - the two scoring systems 🆚\n\nFICO Score: created by Fair Isaac Corporation. The dominant scoring model - used in 90%+ of lending decisions. Versions include FICO 8 (most common), FICO 9 (newer, treats medical debt differently), FICO Auto Score, FICO Mortgage Score.\n\nVantageScore: created jointly by the three bureaus. Scale is also 300–850 (matching FICO). Growing in use for credit monitoring apps (Credit Karma uses VantageScore). Treats thin credit files differently - more accessible to people with limited credit history.\n\nWhy both matter: your VantageScore (available free from many services) tracks the trend of your credit health. Your FICO score is what lenders actually use for decisions. They often differ by 10–30 points.\n\nBefore a major loan application: always check your actual FICO score, not just your VantageScore.',
      'Who checks your credit and why 🔍\n\nLenders: when you apply for credit (mortgage, car loan, credit card, personal loan). These are hard inquiries.\n\nLandlords: most run credit checks before approving rental applications. Poor credit can result in denial or required larger security deposits.\n\nEmployers: in many states, employers can check credit reports (not scores) for certain positions - particularly those involving financial responsibility or security clearances.\n\nInsurance companies: use credit-based insurance scores (related to but different from FICO) to set premiums in most states.\n\nUtility companies: may check credit before providing service without a security deposit.\n\nYourself: checking your own credit is a soft inquiry and never affects your score. You should check it frequently - monitoring catches errors and fraud early.',
    ],
    quiz: [
      { q: 'What is the total interest difference between a 760+ score and a 620–639 score on a $400,000 30-year mortgage?', options: ['About $20,000', 'About $75,000', 'About $172,440', 'About $300,000'], correct: 2 },
      { q: 'Which credit score range is considered \'Exceptional\'?', options: ['700–739', '740–799', '800–850', '760–800'], correct: 2 },
      { q: 'What percentage of lending decisions use FICO scores?', options: ['About 40%', 'About 60%', 'About 75%', '90% or more'], correct: 3 },
      { q: 'What is a critical difference between the three major credit bureaus?', options: ['They are government agencies that share all data with each other', 'They operate independently - your report may differ at each bureau since not all creditors report to all three', 'Equifax is the only bureau used for mortgage decisions', 'They all use VantageScore exclusively'], correct: 1 },
      { q: 'Does checking your own credit score affect your credit score?', options: ['Yes - it counts as a hard inquiry and lowers your score by 5 points', 'Yes - but only if you check more than once per month', 'No - checking your own credit is a soft inquiry and never affects your score', 'Only if checked through a third-party app'], correct: 2 },
    ],
  },
  {
    id: 2, title: 'The Five FICO Score Factors - Mastering Each One', icon: '⚖️',
    content: [
      'Your FICO score is not a mystery - it is calculated from five precisely weighted factors ⚖️\n\nUnderstanding each factor, its weight, and exactly how your behaviors affect it is the foundation of all credit score optimization.\n\nThis lesson gives you complete mastery of the FICO formula.',
      'Factor 1: Payment History - 35% of your score 📅\n\nThe single most important factor. Pays on time = good. Late = damaging. The severity scales with how late.\n\n30 days late: significant damage - 50–100 point drop depending on current score and credit history depth. Remains on report for 7 years.\n\n60 days late: more severe than 30 days. Lenders view this as a serious warning sign.\n\n90+ days late: major derogatory. Dramatically impacts all future lending decisions.\n\nCharge-off (180+ days): the creditor has written off the debt as a loss. Extreme damage. Often followed by collections.\n\nThe positive side: every month of on-time payment builds this factor. Perfect payment history on a mature account is the single most powerful credit score asset you can have.',
      'Factor 2: Credit Utilization - 30% of your score 📊\n\nUtilization = your current credit card balances ÷ your total credit card limits × 100.\n\nScore impact by utilization level:\n\n0–9%: excellent. Actively helps your score.\n10–29%: acceptable. Minor negative vs. sub-10%.\n30–49%: meaningful negative impact.\n50–74%: significant damage.\n75–100%: severe damage.\n\nCritical nuance: FICO calculates both overall utilization (all cards combined) AND per-card utilization. A card maxed at 100% hurts your score even if your overall utilization is low.\n\nThe reporting timing trick: utilization is calculated based on the balance reported to bureaus - typically the statement closing balance, not the balance at payment. Pay before the statement closes to report low utilization.',
      `Factor 3: Length of Credit History - 15% of your score 📆\n\nFour sub-components:\n\n1. Age of oldest account (the longer, the better)\n2. Age of newest account (more recent = slightly negative)\n3. Average age of all accounts (higher = better)\n4. Time since each account was last used\n\nImplication: opening many new accounts simultaneously dramatically reduces your average account age.\n\nThe \'never close your oldest card\' rule: your oldest account anchors this factor. Closing it collapses the length of history that\'s been building for years.\n\nPatience is the only strategy here: time cannot be accelerated. Every year of responsible credit management deposits value into this factor.`,
      `Factor 4: Credit Mix - 10% of your score 🔀\n\nFICO rewards having both:\n\nRevolving credit: credit cards, HELOCs - flexible credit with variable balances.\n\nInstallment credit: mortgages, auto loans, student loans, personal loans - fixed payments over a defined term.\n\nHaving only credit cards: modestly lower score than someone with both types.\n\nHaving only installment loans and no credit cards: meaningfully lower than someone with both.\n\nImportant caveat: do not take on debt you don\'t need just to improve credit mix. The interest cost of unnecessary installment loans will always exceed the score benefit. Credit builder loans (offered by many credit unions) are a better option - you build the savings AND improve credit mix simultaneously.\n\nMix matters less than the first three factors. Don\'t over-optimize here.`,
      `Factor 5: New Credit - 10% of your score 🆕\n\nTwo components:\n\n1. Hard inquiries: each application for new credit generates a hard inquiry - a temporary 2–5 point score reduction that remains on your report for 2 years (affecting score for approximately 12 months).\n\n2. New accounts: opening a new account reduces your average account age and signals potential financial stress to scoring models.\n\nRate shopping exception: multiple inquiries of the same type (auto loans, mortgages) within a 14–45 day window are treated as a single inquiry by FICO 8+. Shop aggressively for loan rates within a focused window.\n\nApplications to avoid before major loans: don\'t apply for any new credit in the 6–12 months before a mortgage application. Even a 10-point reduction can push you into a less favorable rate tier.`,
    ],
    quiz: [
      { q: 'Which FICO factor carries the most weight and what percentage does it represent?', options: ['Credit utilization at 30%', 'Payment history at 35%', 'Length of credit history at 15%', 'Credit mix at 10%'], correct: 1 },
      { q: 'How does FICO calculate credit utilization - overall only, or per-card as well?', options: ['Only the total overall utilization across all cards', 'Only the utilization on your most recently opened card', 'Both overall utilization AND per-card utilization - a maxed individual card damages score even with low overall utilization', 'The average utilization across all cards weighted by credit limit'], correct: 2 },
      { q: 'Why is the \'never close your oldest card\' rule so important?', options: ['Closing old cards triggers a penalty fee from the bureau', 'Your oldest account anchors the length of credit history factor - closing it collapses years of accumulated age', 'Old cards have higher credit limits that cannot be replaced', 'Closing accounts converts them from soft to hard inquiries'], correct: 1 },
      { q: 'What is the FICO rate shopping exception for auto and mortgage loan inquiries?', options: ['Only the first inquiry counts regardless of timing', 'Multiple same-type inquiries within 14–45 days are treated as a single inquiry', 'Auto and mortgage inquiries never affect credit scores', 'Banks are prohibited from running more than one inquiry per borrower'], correct: 1 },
      { q: 'What is the correct optimization hierarchy for maximum credit score ROI?', options: ['Credit mix first, then payment history, then utilization', 'New credit management first, then mix, then length of history', 'Payment history first, then utilization below 10%, then preserve account age, then credit mix and new credit management', 'All five factors are equally important and should be addressed simultaneously'], correct: 2 },
    ],
  },
  {
    id: 3, title: 'Reading Your Credit Report - A Complete Guide', icon: '📋',
    content: [
      'Your credit report is the raw data from which your credit score is calculated 📋\n\nIf the report contains errors - and approximately 1 in 5 does - your score is wrong, and you are potentially paying more for every loan and credit product you use.\n\nKnowing how to read, understand, and analyze your credit report is one of the highest-ROI financial skills you can develop.',
      'How to get your credit reports - free, legally, immediately 📥\n\nFederal law (FCRA) entitles you to one free credit report from each bureau (Equifax, Experian, TransUnion) every 12 months.\n\nOfficial source: AnnualCreditReport.com - the only federally mandated free report site.\n\nAdditional free sources: Experian offers free monthly Experian report + FICO score directly. Credit Karma provides free TransUnion and Equifax VantageScore reports updated weekly. Many credit card issuers provide free monthly FICO score access.\n\nStrategy: stagger your free annual reports - pull Equifax in January, TransUnion in May, Experian in September. This gives you a free credit check every 4 months.',
      `The structure of a credit report - section by section 📄\n\nSection 1 - Personal Information: name (including variations/aliases), current and previous addresses, Social Security Number (partial), date of birth, employer information.\n\nReview for: incorrect names, addresses you\'ve never lived at (possible fraud), unknown SSN variations.\n\nSection 2 - Account Summary: total number of accounts, open vs. closed, payment status overview, total balances, total credit limits.\n\nSection 3 - Account Details (the largest section): every credit account - credit cards, mortgages, auto loans, student loans, personal loans. Each entry shows: creditor name, account number (partial), date opened, credit limit/loan amount, current balance, payment status, payment history (typically 24-month grid).\n\nSection 4 - Inquiries: hard inquiries (from applications) and soft inquiries. Hard inquiries remain for 2 years.\n\nSection 5 - Public Records and Collections: bankruptcies, civil judgments (in some states), collection accounts.`,
      `Reading the payment history grid - the most important section 🔍\n\nMost credit reports show a monthly payment history grid for each account - typically 24 months.\n\nCommon notation systems:\n\nOK or ✓: on time\n30, 60, 90, 120: days late\nCO: charge-off\nCOLL or CA: collection\nVO: voluntary surrender\nR1–R9: revolving account status (R1 = current, R9 = bad debt)\nI1–I9: installment account status\n\nWhat to look for:\n\nAny late payment markers - verify each one is accurate.\n\nAccounts you don\'t recognize - potential fraud or mixed files (your data merged with another person\'s).\n\nCharge-offs or collections you were unaware of.\n\nIncorrect account status (showing open when closed, or vice versa).\n\nBalance or limit errors that affect utilization calculation.`,
      `Common credit report errors - what to look for specifically ⚠️\n\nAccording to the Federal Trade Commission, approximately 1 in 5 credit reports contains an error significant enough to potentially affect the consumer\'s creditworthiness.\n\nMost common error types:\n\nAccounts belonging to someone with a similar name - your data mixed with another person\'s file (\'mixed file\').\n\nAccounts opened by identity thieves - fraudulent accounts you didn\'t open.\n\nIncorrect payment status - shows 30 days late when you paid on time. Requires proof.\n\nDuplicate accounts - the same debt listed twice, inflating debt totals.\n\nIncorrect account status - closed account showing as open, or an account discharged in bankruptcy still showing a balance.\n\nOutdated negative information - derogatory items that should have aged off (most negative items: 7 years; bankruptcy: 7–10 years depending on type).\n\nIncorrect credit limit - a lower reported limit than your actual limit, artificially inflating your utilization ratio.`,
      `Specialty consumer reporting agencies - beyond the big three 🔎\n\nBeyond Equifax, Experian, and TransUnion, numerous specialty consumer reporting agencies collect specific types of data:\n\nChexSystems / Early Warning Services: banking history - unpaid overdrafts, fraud, forced account closures. Checked by banks when you apply to open an account. Free annual report at consumerdebit.com.\n\nLexisNexis Risk Solutions: compiles public records data - addresses, lawsuits, driving records, insurance claims. Used by insurers and employers.\n\nMVR (Motor Vehicle Report): your driving record. Used by auto insurers to set premiums. Access through your state DMV.\n\nCLUE Report (Comprehensive Loss Underwriting Exchange): insurance claim history - fire, water damage, theft claims at properties you\'ve owned. Used by home/renters insurers.\n\nKnowing these reports exist and how to access them allows you to review and dispute errors across your complete consumer data footprint.`,
    ],
    quiz: [
      { q: 'What is the only federally mandated free credit report website?', options: ['FreeCreditScore.com', 'AnnualCreditReport.com', 'CreditKarma.com', 'Experian.com/free'], correct: 1 },
      { q: 'According to the FTC, what percentage of credit reports contain errors significant enough to affect creditworthiness?', options: ['About 1 in 20 (5%)', 'About 1 in 10 (10%)', 'About 1 in 5 (20%)', 'About 1 in 3 (33%)'], correct: 2 },
      { q: 'What is a \'mixed file\' error on a credit report?', options: ['An account that appears on all three bureaus with different balances', 'Your credit data merged with another person\'s file - typically someone with a similar name', 'A report that contains both positive and negative items', 'An account converted from installment to revolving credit'], correct: 1 },
      { q: 'Why must errors be disputed at each bureau separately?', options: ['Federal law requires three separate dispute processes for each item', 'The three bureaus operate independently - a dispute filed at one does not fix the same error at another', 'Bureaus charge separate dispute fees for each correction', 'Only the bureau that originated the error can correct it'], correct: 1 },
      { q: 'What does an incorrect (lower) credit limit on a credit report do to your score?', options: ['Improves your score by showing conservative credit use', 'Has no effect since limits are not used in score calculation', 'Artificially inflates your calculated utilization ratio, damaging your score', 'Triggers a hard inquiry to verify the correct limit'], correct: 2 },
    ],
  },
  {
    id: 4, title: 'Disputing Credit Report Errors - Your Complete Rights and Process', icon: '⚖️',
    content: [
      'Disputing credit report errors is one of the highest-ROI actions in personal finance ⚖️\n\nA single error removed from your credit report can increase your score by 10–100+ points - potentially moving you into a better interest rate tier on your next loan.\n\nFederal law gives you powerful rights to dispute and correct errors. This lesson gives you the complete playbook.',
      `Your federal rights under the FCRA 📋\n\nThe Fair Credit Reporting Act (FCRA) is your primary legal protection for credit report accuracy.\n\nKey rights:\n\nRight to free reports: one free report from each bureau annually.\n\nRight to dispute: you can dispute any information you believe is inaccurate or incomplete. The bureau must investigate within 30 days.\n\nRight to accuracy: creditors and bureaus must ensure reported information is accurate. If they can\'t verify disputed information, it must be removed.\n\nRight to a timely response: bureaus must complete their investigation within 30 days (45 days if you provide additional information).\n\nRight to re-dispute: if a dispute is denied but you have additional evidence, you can re-dispute with new documentation.\n\nRight to add a statement: if a dispute is denied, you can add a 100-word consumer statement to your file explaining the situation.`,
      `The dispute process - step by step 🔢\n\nStep 1: Document the error. Identify the specific inaccurate item, gather supporting documentation (bank statements, payment confirmations, correspondence with the creditor).\n\nStep 2: File with the bureau (not the creditor). Dispute online (Equifax, Experian, TransUnion all have dispute portals) or by certified mail.\n\nCertified mail advantage: creates a paper trail. If the bureau doesn\'t respond within 30 days, you have documented evidence for an FCRA violation complaint.\n\nStep 3: Dispute with the furnisher. Also contact the creditor or collection agency that reported the error - they have their own correction obligation under the FCRA.\n\nStep 4: Track the timeline. You should receive results within 30 days. The bureau must notify you of the results in writing.\n\nStep 5: Verify the correction. Pull your report again to confirm the correction was made accurately.`,
      `Dispute letter - the complete template 📝\n\nWhen disputing by mail, your letter should include:\n\nYour full name, address, date of birth, last four of SSN (for identity verification).\n\nClear identification of each item disputed: creditor name, account number, nature of the error.\n\nExplanation of why the information is inaccurate.\n\nRequest for the item to be corrected or removed.\n\nList of enclosed documentation.\n\nRequest for a corrected credit report.\n\nSend via: certified mail with return receipt requested. Keep copies of everything.\n\nKey: be specific. \'This account was paid on time\' with a bank statement showing the payment is far more effective than a vague dispute.`,
      'Goodwill deletion - removing accurate negatives legitimately 💌\n\nFor accurate but isolated negative items (one late payment after years of on-time history), a goodwill deletion request is the legitimate approach.\n\nHow it works: you write a goodwill letter directly to the original creditor (not the bureau) requesting that they delete the negative item as a goodwill gesture, citing your otherwise positive history and explaining the circumstances.\n\nSuccess factors:\n\nLong account history with the creditor before the incident.\n\nIsolated event (one late payment, not a pattern).\n\nExplainable circumstances (job loss, medical emergency, administrative error).\n\nExcellent current status on the account.\n\nSuccess rate: approximately 20–50% for genuinely isolated incidents with long-standing customers.\n\nIf denied: the item will fall off naturally. Most negative items disappear after 7 years.',
      `Credit repair companies - legitimate vs. predatory 🚨\n\nThe credit repair industry is filled with predatory companies that promise results they cannot deliver.\n\nRed flags of credit repair scams:\n\n\'Guaranteed\' score improvements.\n\nRequests for payment before any services are performed (illegal under the Credit Repair Organizations Act - CROA).\n\nAdvice to dispute all negative items even if accurate.\n\nSuggestions to create a \'new credit identity\' using an EIN instead of SSN (illegal - this is federal fraud).\n\nPressure to dispute items using \'debt validation letters\' to overwhelm creditors.\n\nWhat credit repair companies can legally do: the same things you can do yourself for free - dispute inaccurate items and communicate with creditors.\n\nLegitimate help: nonprofit credit counseling agencies (NFCC members) provide free or low-cost legitimate credit counseling.`,
    ],
    quiz: [
      { q: 'Under the FCRA, how many days does a credit bureau have to complete its investigation of your dispute?', options: ['7 days', '15 days', '30 days (45 if you provide additional information)', '60 days'], correct: 2 },
      { q: 'Why is sending a dispute by certified mail often preferred over online disputes?', options: ['Online disputes are not legally accepted under the FCRA', 'Certified mail creates a documented paper trail - proof of non-response constitutes an FCRA violation', 'Certified mail disputes are processed 3x faster than online', 'Bureaus charge fees for online disputes but not mail disputes'], correct: 1 },
      { q: 'What happens to a disputed item if the creditor does not respond to the bureau\'s investigation within 30 days?', options: ['The item remains unchanged until the creditor responds', 'The item must be removed from your credit report', 'The bureau automatically extends the investigation 30 more days', 'The item is marked \'disputed\' but not removed'], correct: 1 },
      { q: 'What is a \'goodwill deletion\' and when is it the appropriate strategy?', options: ['A legal right to remove any negative item after 5 years', 'A bureau program for customers with otherwise excellent payment history', 'A letter to the original creditor requesting removal of an accurate but isolated negative item as a goodwill gesture', 'An agreement with the creditor to delete an item in exchange for payment'], correct: 2 },
      { q: 'Which practice by a credit repair company is a clear sign of fraud?', options: ['Offering to dispute inaccurate items on your behalf', 'Charging a flat monthly fee', 'Advising you to create a \'new credit identity\' using an EIN instead of your SSN', 'Providing credit monitoring services'], correct: 2 },
    ],
  },
  {
    id: 5, title: 'Building Credit From Zero - The Complete Roadmap', icon: '🌱',
    content: [
      `Approximately 45 million Americans are \'credit invisible\' - no credit history, no credit score, no access to mainstream financial products 🌱\n\nMillions more have thin files - too little history to generate a reliable score.\n\nBuilding credit from zero requires a deliberate, sequenced strategy. This lesson is that complete roadmap.`,
      `Why thin files and no files are different from bad credit ❄️\n\nNo credit history (credit invisible): FICO cannot generate a score - requires at least 6 months of reportable account history and at least one account that has been active in the past 6 months.\n\nThin file: 1–3 accounts with limited history. A score can be generated but is often unstable and doesn\'t fully reflect creditworthiness.\n\nBad credit (300–579): active negative items - late payments, collections, charge-offs. Requires both time and consistent positive behavior to rebuild.\n\nThe distinction matters because the strategies differ:\n\nCredit invisible → need to introduce accounts and history\nThin file → need to add accounts and let time work\nBad credit → need to stop negatives, add positives, and wait for negatives to age`,
      'Strategy 1: Secured credit card - the foundation 💳\n\nA secured credit card requires a cash deposit as collateral - your deposit becomes your credit limit.\n\nBest approach: deposit $200–500, receive a card with that limit, use it for one recurring charge (a streaming subscription), set up autopay for the full balance, never touch it otherwise.\n\nResults: the issuer reports your payment behavior to the bureaus monthly. After 6 months, you have a scoreable file. After 12 months, a meaningful score.\n\nTop secured cards:\n\nDiscover it Secured: earns 2% cash back, automatically reviews for upgrade to unsecured after 7 months, matches all cash back earned in the first year.\n\nCapital One Platinum Secured: accepts lower deposit amounts ($49–200) for a $200 limit.\n\nOpenSky Secured: no credit check required - open to anyone regardless of credit or banking history.\n\nAfter graduation: once upgraded to unsecured, keep the card open forever - it becomes your oldest account.',
      `Strategy 2: Authorized user - the fastest credit builder 🚀\n\nA family member or trusted friend with excellent credit adds you as an authorized user on one of their accounts.\n\nHow it works: the account\'s full history - age, payment history, credit limit - appears on your credit report as if it were your own account. You don\'t need to use the card or even receive it.\n\nScore impact: dramatic. An authorized user placement on a 10-year-old account with perfect payment history can add 50–100 points to a thin or new file almost immediately.\n\nRequirements: the primary cardholder must trust you, as your behavior can affect their score (though as authorized user you cannot damage their score - only they control the account). Ensure the issuer reports authorized user accounts to all three bureaus (most major issuers do).\n\nNote: the effect diminishes once you build your own robust credit history. It\'s a launchpad, not a long-term solution.`,
      `Strategy 3: Credit-builder loans - saving while building 🏦\n\nA credit-builder loan is offered by many credit unions, community banks, and online lenders (Self, Kikoff).\n\nHow it works: you \'borrow\' money that is held in a savings account (you cannot access it). You make monthly payments (typically $25–150/month for 12–24 months). Payments are reported to all three bureaus. At the end of the term, you receive the accumulated savings.\n\nDual benefit: builds credit AND forces savings simultaneously.\n\nIdeal use: combine with a secured credit card for maximum credit building - installment loan + revolving credit = credit mix benefit + faster score generation.`,
      'The 24-month credit building timeline - what to expect 📅\n\nMonth 1: open secured credit card and apply for authorized user placement if available. Apply for credit-builder loan at a credit union.\n\nMonth 6: FICO score generated for the first time. Typically 620–660 if secured card is being used correctly and authorized user placement is present.\n\nMonth 12: score typically in the 650–700 range with perfect payment history. Consider applying for a starter unsecured card.\n\nMonth 18: with a secured card, a credit-builder loan, and an authorized user placement, score often reaches 700–720. Consider applying for a mid-tier rewards card.\n\nMonth 24: score typically 720–750+ with clean history. Now eligible for most financial products at good rates. Secured card may have graduated to unsecured automatically. Begin building a proper rewards strategy.',
    ],
    quiz: [
      { q: 'What is required for FICO to generate a credit score from scratch?', options: ['At least 3 years of banking history', 'At least 6 months of reportable account history and at least one account active in the past 6 months', 'A minimum of 3 credit accounts', 'A Social Security Number and proof of income'], correct: 1 },
      { q: 'How does an authorized user placement build credit even without using the card?', options: ['The primary cardholder transfers some of their credit score points to you', 'The full history of the primary account - age, limits, payment history - appears on your report as if it were your own', 'The bank reports you as a secondary borrower on the account', 'You inherit the primary cardholder\'s credit score temporarily'], correct: 1 },
      { q: 'What is the dual benefit of a credit-builder loan?', options: ['It builds credit AND eliminates existing debt simultaneously', 'It builds credit AND forces savings by holding the loan proceeds until the term ends', 'It builds credit AND provides immediate cash for emergencies', 'It builds credit AND improves your ChexSystems report'], correct: 1 },
      { q: 'What is Experian Boost and what is its limitation?', options: ['A paid service that guarantees 50-point score increases - only available to premium subscribers', 'A free program that adds utility, phone, and streaming payment history to your Experian file only - does not affect Equifax or TransUnion', 'A government program providing credit score increases to low-income consumers', 'An automatic score increase applied after 12 months of on-time payments at any institution'], correct: 1 },
      { q: 'What credit score range can someone realistically expect after 24 months of a clean credit-building strategy?', options: ['550–600', '620–660', '680–710', '720–750+'], correct: 3 },
    ],
  },
  {
    id: 6, title: 'Rebuilding Damaged Credit - The Recovery System', icon: '🔧',
    content: [
      'Damaged credit is not permanent - but rebuilding it requires understanding exactly what is holding your score down and addressing each factor systematically 🔧\n\nThis lesson provides the complete, evidence-based credit rebuilding framework - from understanding your starting point to reaching 750+ after severe credit damage.',
      `Understanding what\'s damaging your score - the diagnosis 🔬\n\nBefore you can rebuild, you must know exactly what you\'re dealing with.\n\nPull all three credit reports. For each negative item, document:\n\nType of negative: late payment, collection, charge-off, bankruptcy, foreclosure.\n\nAge of the item: how long ago did it occur? How many years until it falls off?\n\nSeverity: one 30-day late payment vs. a charge-off in collections are vastly different in impact and recovery time.\n\nCurrent status: is the negative item still active (you\'re still late), resolved (paid off, just showing history), or being challenged as inaccurate?\n\nThis analysis gives you a clear picture: which items are disputable errors, which are accurate and time-limited, and which require active resolution.`,
      `Negative item timelines - when damage falls off your report ⏰\n\nLate payments (30, 60, 90+ days): 7 years from the date of the delinquency.\n\nCollection accounts: 7 years from the date of first delinquency on the original account (not from when it was sent to collections).\n\nCharge-offs: 7 years from the date of first delinquency.\n\nChapter 7 bankruptcy: 10 years from the filing date.\n\nChapter 13 bankruptcy: 7 years from the filing date.\n\nUnpaid tax liens: formerly reported indefinitely - the three bureaus removed all tax lien data in 2018.\n\nCivil judgments: also removed by the bureaus in 2018 due to data quality concerns.\n\nCritical nuance: paying off a collection does not remove it from your report - it simply changes the status to \'paid collection.\' The negative item remains for the full 7-year window.`,
      'The pay-for-delete strategy - negotiating removal 📞\n\nPay-for-delete is a negotiation with a collection agency: you offer to pay the debt in exchange for the agency deleting the collection from your credit report.\n\nLegal status: it is legal. The FCRA does not prohibit creditors from voluntarily removing accurate information.\n\nSuccess factors:\n\nThe debt must still be within the statute of limitations for collection (varies by state: typically 3–6 years).\n\nThe agency must own the debt (many original creditors have a policy against pay-for-delete).\n\nGet the agreement in writing BEFORE making any payment - verbal agreements are unenforceable.\n\nRealistic expectations: original creditors rarely agree. Collection agencies may agree 20–40% of the time. Even when they agree, some fail to actually delete after payment - another reason to get it in writing.',
      'Active credit rebuilding strategies 🏗️\n\nWhile waiting for negatives to age off, simultaneously build positive history:\n\nSecured credit card: same as building from zero - but now with a focus on showing the scoring model positive recent history offsetting the older negatives.\n\nBecome an authorized user: same strategy - adds positive account age and clean history.\n\nCredit-builder loan: particularly valuable for someone with no current open accounts.\n\nThe score recovery curve: the most dramatic improvement happens in the first 12–24 months of consistent positive behavior. Negatives lose scoring weight as they age - a 4-year-old late payment damages your score far less than a 1-year-old late payment.',
      `Monitoring your progress - the credit score tracking system 📊\n\nRecovery requires monitoring to verify progress and catch new problems early.\n\nFree monitoring tools:\n\nCredit Karma: free weekly VantageScore from TransUnion and Equifax. Great for trend tracking.\n\nExperian free app: free monthly Experian credit report + FICO Score 8.\n\nCredit card issuer scores: most major issuers (Chase, Discover, Capital One, American Express) provide free monthly FICO scores to cardholders.\n\nWhat to track monthly:\n\nScore trend (is it rising?). New accounts or inquiries (any fraud?). Utilization ratio (is it below 10%?). Payment history status (everything current?). Approaching age-off dates on negative items.\n\nSet a monthly \'credit date\' - 15 minutes to review all dashboards. This habit catches problems within weeks rather than months.`,
    ],
    quiz: [
      { q: 'How long does a Chapter 7 bankruptcy remain on a credit report?', options: ['5 years from the discharge date', '7 years from the filing date', '10 years from the filing date', 'Indefinitely until paid'], correct: 2 },
      { q: 'Does paying off a collection account remove it from your credit report?', options: ['Yes - paying off any collection removes it immediately', 'Yes - but only if paid in full within 12 months of the collection date', 'No - it changes the status to \'paid collection\' but the negative item remains for the full 7-year window', 'Only if the original creditor agrees in writing'], correct: 2 },
      { q: 'What is the \'pay-for-delete\' strategy and what is required for it to be enforceable?', options: ['Paying a credit bureau to remove negative items - requires three bureau approval', 'Negotiating with a collection agency to delete an item upon payment - the agreement must be in writing BEFORE payment', 'A federal program allowing debt settlement in exchange for credit report cleanup', 'A credit card issuer program for removing late payments after 12 months of recovery'], correct: 1 },
      { q: 'How quickly can a credit score recover after Chapter 7 bankruptcy with consistent positive behavior?', options: ['Never - bankruptcy permanently prevents scores above 650', 'Score can reach 720–750 within 4–7 years even with bankruptcy still on file', 'Only after the bankruptcy falls off at 10 years', 'Score recovers to pre-bankruptcy levels within 12 months'], correct: 1 },
      { q: 'What is the correct date from which a collection account\'s 7-year reporting window is measured?', options: ['The date the debt was sold to the collection agency', 'The date you received the first collection notice', 'The date of first delinquency on the original account', 'The date the collection agency files the account with the bureau'], correct: 2 },
    ],
  },
  {
    id: 7, title: 'Credit Freezes, Fraud Alerts, and Identity Theft Protection', icon: '🔒',
    content: [
      'Identity theft and credit fraud affect millions of Americans every year - and the consequences can devastate your credit for years 🔒\n\nThe good news: the tools to prevent, detect, and recover from credit fraud are more powerful than most people realize.\n\nThis lesson gives you the complete protection and recovery framework.',
      'Credit freezes - the most powerful fraud prevention tool 🧊\n\nA credit freeze (also called a security freeze) prevents lenders from accessing your credit report to open new accounts.\n\nIf a thief has your Social Security Number and tries to open a credit card in your name: with a freeze in place, the issuer cannot pull your credit report, the application cannot be processed, and the account cannot be opened.\n\nCost: free - permanently. Legislation passed in 2018 eliminated all freeze fees.\n\nHow to place: freeze must be placed separately at each bureau (Equifax, Experian, TransUnion). Also consider: ChexSystems freeze (prevents fraudulent bank account openings).\n\nTemporary thaw: when you need to apply for credit, temporarily lift the freeze online in minutes, apply, then refreeze. The process takes 1–3 minutes.',
      `Fraud alerts - a lighter protection layer 🚨\n\nA fraud alert is a notice on your credit file that instructs lenders to take extra steps to verify your identity before opening new credit in your name.\n\nInitial fraud alert: lasts 1 year. Free. Placed at one bureau - that bureau is required to notify the other two. Appropriate after a potential data breach or lost wallet.\n\nExtended fraud alert: lasts 7 years. Requires you to submit a copy of an identity theft report (filed with the FTC at identitytheft.gov). Entitles you to two free credit reports from each bureau within 12 months.\n\nActive duty military alert: 1 year. Free. For service members on active duty.\n\nFraud alert vs. freeze: a fraud alert is softer - it asks lenders to verify identity but doesn\'t block access to your report. A freeze is absolute - no access without your explicit lift.`,
      `Detecting fraud early - monitoring that actually works 🔍\n\nThe average identity theft victim doesn\'t discover the fraud for 6 months - during which time thieves can open dozens of accounts.\n\nEffective monitoring approach:\n\nCredit freeze at all three bureaus (prevents new account fraud even if monitoring is delayed).\n\nCredit Karma: free weekly updates on TransUnion and Equifax files. Alerts you to new accounts, inquiries, and score changes.\n\nExperian free app: monthly Experian monitoring plus dark web alerts for email address exposures.\n\nBank and credit card real-time transaction alerts: catch account takeover immediately.\n\nIRS IP PIN: an Identity Protection PIN that prevents fraudulent tax returns filed in your name. Free at irs.gov/identity-protection.\n\nHaveibeenpwned.com: free service that shows if your email address has appeared in known data breaches.`,
      'What to do if you are a victim - the recovery protocol 🆘\n\nStep 1: Place an extended fraud alert and freeze at all three bureaus immediately.\n\nStep 2: File a report with the FTC at IdentityTheft.gov. This generates an official Identity Theft Report used to dispute fraudulent accounts.\n\nStep 3: File a police report. Useful for disputing fraudulent accounts and as documentation.\n\nStep 4: Contact each company where a fraudulent account was opened. Request immediate closure of the fraudulent account. Request the fraudulent inquiry be removed from your credit report.\n\nStep 5: Dispute all fraudulent accounts with each credit bureau. Include your FTC Identity Theft Report as documentation.\n\nStep 6: Monitor all three reports closely for 12+ months for new fraudulent activity.',
      `Child credit protection - a critical and overlooked threat 👶\n\nChild identity theft is a significant problem: children are targeted because their clean SSNs go unmonitored for years.\n\nA child\'s SSN can be used to open accounts for years before anyone notices - often discovered only when the child applies for their first credit card or student loan at 18 and finds a trashed credit history.\n\nProtection: place a credit freeze on your child\'s credit file at all three bureaus. This requires proving your identity as the parent/guardian and proof of the child\'s SSN.\n\nBureau-specific child freeze:\n\nEquifax: accepts child freezes for children under 16.\n\nExperian: accepts child freezes for children under 16 - submit by mail with documentation.\n\nTransUnion: accepts child freezes for minors - submit online with documentation.\n\nCheck your child\'s credit at 16: pull reports to verify no fraudulent history exists before they turn 18 and need credit.`,
    ],
    quiz: [
      { q: 'What is the cost of placing a credit freeze at all three major bureaus?', options: ['$10 per bureau ($30 total)', '$25 total for all three bureaus', 'Free - legislation in 2018 permanently eliminated all freeze fees', 'Free for the first year, then $10/year per bureau'], correct: 2 },
      { q: 'What is the difference between a fraud alert and a credit freeze?', options: ['They are identical in function - only the duration differs', 'A fraud alert asks lenders to verify identity (softer); a credit freeze absolutely blocks all report access without an explicit lift (stronger)', 'A fraud alert costs money; a freeze is free', 'Fraud alerts are placed at bureaus; freezes are placed with individual creditors'], correct: 1 },
      { q: 'How long does an extended fraud alert last and what is required to place one?', options: ['90 days - requires a police report only', '1 year - requires proof of identity', '7 years - requires submission of an identity theft report filed with the FTC', 'Indefinitely - requires a court order'], correct: 2 },
      { q: 'What is the first official step when you discover you are a victim of identity theft?', options: ['Hire a credit repair attorney immediately', 'Call your bank and close all accounts', 'Place an extended fraud alert and freeze at all three bureaus, then file a report at IdentityTheft.gov', 'Wait 30 days to see if the fraudulent accounts resolve themselves'], correct: 2 },
      { q: 'Why should parents place a credit freeze on their child\'s credit file?', options: ['To establish credit history for the child early', 'Children\'s clean SSNs are targeted by thieves and can go unmonitored for years - freezes prevent fraudulent account opening', 'It qualifies children for free credit monitoring services', 'Federal law requires credit freezes for all minors'], correct: 1 },
    ],
  },
  {
    id: 8, title: 'Credit Scores and Major Life Events', icon: '🔄',
    content: [
      'Your credit score interacts with every major financial decision you will ever make 🔄\n\nMarriage. Homeownership. Job applications. Divorce. Starting a business. Retirement.\n\nKnowing exactly how credit scores behave - and how to optimize them - at each life stage is the final layer of complete credit mastery.',
      `Credit and marriage - what actually happens 💍\n\nMyth: your credit scores merge when you get married. False - your credit files remain completely separate.\n\nWhat does happen: joint accounts you open together report to both files. Your spouse\'s late payment on a joint account damages your score, not just theirs.\n\nPre-marriage credit audit: review both partners\' credit reports before marriage. Understand exactly what you\'re financially merging with. This is not romantic - it is essential.\n\nThe partner with lower credit: if one partner has significantly weaker credit, they may not be able to qualify as a co-borrower on a mortgage. The stronger-credit partner may need to apply solo - but then the weaker-credit partner\'s income may not be counted, reducing the loan amount.\n\nCommunity property states (AZ, CA, ID, LA, NV, NM, TX, WA, WI): debts incurred during marriage may be considered joint even if only one spouse signed.`,
      `The mortgage credit score preparation protocol 🏠\n\nA mortgage is typically the largest loan of your life. Credit score preparation deserves dedicated attention 12+ months in advance.\n\n12 months out:\n\nPull all three reports. Dispute every error. Verify negative items have correct dates.\nCalculate utilization on every card. Pay all cards below 10%.\nDo not open any new credit accounts.\n\n6 months out:\n\nRequest credit limit increases (soft inquiry only) to lower utilization ratios.\nVerify all accounts are current - no late payments in the past 24 months.\nDo not close any accounts.\n\n1 month out:\n\nPull scores from all three bureaus. Know your middle score - that\'s what mortgage lenders use.\nShop for rates within a 14–45 day window to count as one inquiry.`,
      `Credit and employment - what employers can and can\'t check 💼\n\nEmployer credit checks: approximately 29% of employers conduct credit checks. Most common for financial services, government, security clearance positions, and senior roles involving financial authority.\n\nWhat they see: your credit REPORT - not your credit SCORE. They see accounts, payment history, balances, and public records. The score number itself is not provided.\n\nWhat they cannot do: check your credit without your written permission (FCRA requirement). Deny employment based on credit in states with credit check restrictions (CA, CO, CT, HI, IL, MD, MN, NV, OR, VT, WA - laws vary).\n\nIf you have credit concerns and are job searching: pull your own report first. Be prepared to explain any negative items proactively.`,
      `Credit and divorce - the financial separation checklist 📋\n\nDivorce is one of the highest-risk periods for credit damage.\n\nImmediate actions:\n\nClose all joint credit accounts where possible - or remove your name as authorized user or joint holder.\n\nRefinance joint loans (mortgage, car) into individual names - or sell the asset if refinancing is not feasible.\n\nDivide and close joint credit cards - any balance must be transferred or paid before closing.\n\nCritical risk: a divorce decree saying your spouse is responsible for a joint debt does NOT affect the lender\'s right to collect from you. If your ex defaults on a joint account, your credit is damaged - regardless of what the decree says.\n\nMonitor monthly: your ex can damage your credit on joint accounts during and after divorce proceedings.`,
      `Credit scores in retirement - the final chapter 🏆\n\nCredit scores in retirement are often excellent - long history, low utilization, no new accounts. But several traps can emerge.\n\nRetirement credit trap 1: closing accounts after paying off mortgage. Many retirees close credit cards they no longer need - but this reduces available credit and may increase utilization on remaining cards.\n\nRetirement credit trap 2: no credit activity. If you use no credit at all in retirement, some accounts become inactive and may be closed by issuers, eventually making your file appear \'inactive.\'\n\nSolution: keep at least two credit cards open. Use them for one small recurring charge each. Pay automatically. Never carry a balance.\n\nWhy it still matters in retirement: reverse mortgages, HELOCs, medical credit (CareCredit), co-signing for children or grandchildren, and continuing to get competitive insurance rates all involve your credit score.`,
    ],
    quiz: [
      { q: 'What happens to your credit score when you get married?', options: ['Your scores are averaged together into one joint score', 'Nothing - credit files remain completely separate regardless of marital status', 'Your score temporarily drops due to the marriage credit inquiry', 'The lower score is adjusted up to match the higher score'], correct: 1 },
      { q: 'What is the most critical credit action to take 12 months before a mortgage application?', options: ['Open several new credit cards to show lenders you are creditworthy', 'Close unused accounts to simplify your credit profile', 'Pull all three reports, dispute errors, pay all cards below 10% utilization, and open no new credit', 'Apply for a pre-qualification to know your rate in advance'], correct: 2 },
      { q: 'If a divorce decree assigns a joint debt to your spouse, and they default, what happens to your credit?', options: ['Your credit is protected by the court order - only your spouse is liable', 'The lender must update the credit bureaus within 30 days to remove you from the account', 'Your credit is damaged regardless of the decree - the lender can still collect from you since you are a joint account holder', 'Federal law prevents credit damage from divorce-assigned debts'], correct: 2 },
      { q: 'Why should retirees keep at least two credit cards open and active?', options: ['To maximize rewards on fixed-income spending', 'Federal law requires maintaining minimum credit accounts after 65', 'To maintain an active credit profile for reverse mortgages, insurance rates, and other credit needs - without carrying any balance', 'To qualify for senior credit card benefits'], correct: 2 },
      { q: 'In community property states, what is the credit risk for married couples?', options: ['Both spouses share credit scores equally', 'Debts incurred during marriage may be considered joint even if only one spouse signed - affecting both credit files', 'All accounts must be held jointly in community property states', 'Community property states prohibit individual credit accounts'], correct: 1 },
    ],
  },
  {
    id: 9, title: 'Your Complete Credit Score and Report Mastery Plan', icon: '🗺️',
    content: [
      'You now have comprehensive A+ knowledge of every aspect of credit scores and credit reports 🗺️\n\nThis final lesson converts that knowledge into a complete, executable system - from your immediate actions this week to your lifetime credit management framework.\n\nKnowledge without action produces no improvement. Action without a system produces inconsistent results. A system produces compounding results over a lifetime.',
      'Immediate actions - this week 📋\n\nDay 1: Pull all three credit reports at AnnualCreditReport.com. Read every section. Document every negative item and every account.\n\nDay 2: Check your credit scores. Credit Karma (free VantageScore). Experian app (free FICO + Experian report). Your credit card issuer (most provide free FICO scores).\n\nDay 3: Place credit freezes at Equifax, Experian, and TransUnion. Also freeze at ChexSystems. This takes 15–20 minutes total and permanently prevents new account fraud.\n\nDay 4: Enable real-time alerts on every bank account and credit card.\n\nDay 5: Sign up for free monitoring - Credit Karma + Experian free app.\n\nDay 6: File for your IRS IP PIN at irs.gov/identity-protection.\n\nDay 7: Add a POD beneficiary to all bank accounts and verify all financial account beneficiaries are current.',
      'The dispute and optimization sprint - Month 1 🔧\n\nWeek 1: Complete the error audit. List every potentially disputable item across all three reports.\n\nWeek 2: File disputes for all inaccurate items at each bureau separately. Use certified mail with return receipt for any item over $500 in potential score impact. Also dispute with the furnisher (original creditor) directly.\n\nWeek 3: Calculate utilization on every credit card. Pay down any card above 10%. If any card is above 30%, prioritize paying it to below 10% before the next statement closing date.\n\nWeek 4: Identify your oldest account. Verify it is open and has recent activity. Set up a small recurring charge (streaming subscription) on autopay to keep it active if it has gone dormant.',
      `The 12-month score optimization roadmap 📈\n\nMonths 1–3: dispute all errors, reduce all card utilization below 10%, verify zero late payments are occurring, set autopay full balance on all cards.\n\nMonths 3–6: follow up on all pending disputes. Request credit limit increases (soft inquiry) on cards that haven\'t been updated in 12+ months. Verify dispute corrections were applied accurately.\n\nMonths 6–9: with clean payment history and low utilization consistently reporting, score should be measurably higher. If under 700, identify remaining barriers.\n\nMonths 9–12: if score has reached your target, proceed with any planned major loan application. If not yet at target, extend the optimization period and avoid any new credit applications.\n\nExpected improvement with no negative items and consistent optimization: 30–70 points in 12 months for most people starting from a clean-but-suboptimal baseline.`,
      `The quarterly credit maintenance ritual ⚙️\n\nEvery 90 days, spend 20 minutes on:\n\nScore check: pull scores from Credit Karma and your card issuer\'s free FICO. Record in a simple tracking spreadsheet. Is the trend positive?\n\nUtilization audit: check every credit card balance and limit. Is everything below 10%? If not - pay down before the next statement closes.\n\nNew inquiry check: any hard inquiries you didn\'t authorize? This is early fraud detection.\n\nNew account check: any accounts you didn\'t open? Immediate fraud response protocol if yes.\n\nNegative item age check: calculate remaining time on any negative items. As they approach removal (within 6 months), your score will improve automatically.`,
      'The lifetime credit score compounding effect 🌊\n\nCredit score management is a lifetime practice that compounds in its rewards.\n\nYears 1–5: build the foundation. Establish payment history. Eliminate errors. Reach 750+.\n\nYears 5–15: optimize the stack. Rewards cards maximized. Score stable in 780+ range. Major life purchases (home, cars) at the best available rates.\n\nYears 15–30: the compound harvest. The mortgage at the lowest rate saves $150,000+ vs. a higher-rate borrower over 30 years.\n\nLifetime value of a 780+ credit score vs. 620 score:\n\nMortgage savings: $150,000–200,000\nAuto loan savings: $20,000–30,000\nCredit card rewards: $30,000–60,000\nInsurance premium savings: $15,000–25,000\nTotal lifetime advantage: $215,000–315,000\n\nThis is the real financial stake of mastering credit scores and credit reports. The knowledge you now have, applied consistently, is worth hundreds of thousands of dollars over your financial lifetime.',
    ],
    quiz: [
      { q: 'According to the immediate action plan, what should you do on Day 3?', options: ['Pull all three credit reports', 'File all credit disputes', 'Place credit freezes at Equifax, Experian, TransUnion, and ChexSystems', 'Apply for a secured credit card'], correct: 2 },
      { q: 'What is the expected score improvement range for most people who optimize with no negative items over 12 months?', options: ['5–10 points', '15–25 points', '30–70 points', '100–150 points'], correct: 2 },
      { q: 'What is one critical check during the annual comprehensive review regarding negative items?', options: ['Verify that all negative items have been paid off', 'Verify that negative items which should have aged off have actually been removed - bureaus sometimes fail to remove them on schedule', 'Request early removal of all items over 5 years old', 'Dispute all remaining negative items regardless of accuracy'], correct: 1 },
      { q: 'What is the total estimated lifetime financial advantage of maintaining a 780+ credit score vs. a 620 score?', options: ['About $50,000', 'About $100,000', 'About $150,000', '$215,000–315,000'], correct: 3 },
      { q: 'During the quarterly credit maintenance ritual, what does finding an unauthorized hard inquiry indicate?', options: ['Your credit score is about to improve', 'A routine bureau error that self-corrects in 30 days', 'Potential fraud - someone may have applied for credit in your name', 'A soft inquiry being incorrectly classified'], correct: 2 },
    ],
  },
];

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw);
    return { currentLessonIdx: p.currentLessonIndex || 0, completedLessons: new Set(p.completedLessons || []), coinsMigrated: Boolean(p.coinsMigrated) };
  } catch (_) { return null; }
}

function persistState(currentLessonIdx, completedLessons, coinsMigrated) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ currentLessonIndex: currentLessonIdx, completedLessons: Array.from(completedLessons), coinsMigrated }));
  } catch (_) {}
}

function generateMasteryQuestions(fromIdx, toIdx) {
  const jumpDistance = toIdx - fromIdx;
  const totalQ = jumpDistance === 1 ? 5 : Math.min(12, jumpDistance * 3);
  const questions = [];
  for (let i = fromIdx; i < toIdx; i++) {
    const shuffled = [...LESSONS[i].quiz].sort(() => Math.random() - 0.5);
    const perLesson = Math.max(1, Math.ceil(totalQ / jumpDistance));
    shuffled.slice(0, perLesson).forEach(q => questions.push({ ...q, fromTitle: LESSONS[i].title }));
  }
  return questions.sort(() => Math.random() - 0.5).slice(0, totalQ);
}

export default function CreditScoresReportsSequentialPage() {
  const navigate = useNavigate();
  const { state, dispatch } = useAppContext();
  const tokens = state.profile.tokens || 0;
  const hearts = state.profile.hearts ?? MAX_HEARTS;
  const maxHearts = state.profile.maxHearts ?? MAX_HEARTS;

  const [initialized, setInitialized] = useState(false);
  const [currentLessonIdx, setCurrentLessonIdx] = useState(0);
  const [completedLessons, setCompletedLessons] = useState(new Set());
  const [coinsMigrated, setCoinsMigrated] = useState(false);
  const [view, setView] = useState('overview');
  const [slideIdx, setSlideIdx] = useState(0);
  const [quizQIdx, setQuizQIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [heartShopOpen, setHeartShopOpen] = useState(false);
  const [selectedHeartQty, setSelectedHeartQty] = useState(1);
  const [mastery, setMastery] = useState(null);

  useEffect(() => {
    const saved = loadSaved();
    if (saved) { setCurrentLessonIdx(saved.currentLessonIdx); setCompletedLessons(saved.completedLessons); setCoinsMigrated(saved.coinsMigrated); }
    setInitialized(true);
  }, []);

  useEffect(() => {
    if (!initialized) return;
    persistState(currentLessonIdx, completedLessons, coinsMigrated);
  }, [initialized, currentLessonIdx, completedLessons, coinsMigrated]);

  function getProgressIdx() {
    for (let i = 0; i < LESSONS.length; i++) { if (!completedLessons.has(LESSONS[i].id)) return i; }
    return LESSONS.length;
  }

  function getLessonState(idx) {
    const lesson = LESSONS[idx];
    if (completedLessons.has(lesson.id)) return 'completed';
    if (idx === 0 || completedLessons.has(LESSONS[idx - 1]?.id)) return 'current';
    return 'locked';
  }

  function selectLesson(idx) {
    const st = getLessonState(idx);
    if (st !== 'locked') { setCurrentLessonIdx(idx); setView('overview'); return; }
    const progressIdx = getProgressIdx();
    const jumpDistance = idx - progressIdx;
    if (jumpDistance <= 0) return;
    const questions = generateMasteryQuestions(progressIdx, idx);
    setMastery({ phase: 'popup', targetIdx: idx, progressIdx, jumpDistance, maxReward: jumpDistance * SKIP_COIN_PER_LESSON, questions, qIdx: 0, selectedAnswer: null, score: 0, done: false, coinsEarned: 0 });
  }

  function startMasteryQuiz() { setMastery(m => ({ ...m, phase: 'quiz' })); }

  function handleMasteryAnswer(optIdx) {
    if (mastery.selectedAnswer !== null) return;
    const isCorrect = optIdx === mastery.questions[mastery.qIdx].correct;
    if (!isCorrect) {
      dispatch({ type: 'ADJUST_HEARTS', payload: { amount: -1 } });
      if (Math.max(0, hearts - 1) === 0) setTimeout(() => { setMastery(null); setView('lockout'); }, 1200);
    }
    setMastery(m => ({ ...m, selectedAnswer: optIdx, score: m.score + (isCorrect ? 1 : 0) }));
  }

  function nextMasteryQuestion() {
    const { qIdx, questions, score, targetIdx, progressIdx, maxReward } = mastery;
    if (qIdx < questions.length - 1) { setMastery(m => ({ ...m, qIdx: m.qIdx + 1, selectedAnswer: null })); return; }
    const pct = score / questions.length;
    const passed = pct >= MASTERY_PASS_PCT;
    const coinsEarned = passed ? Math.round(maxReward * pct) : 0;
    if (passed) {
      const newCompleted = new Set(completedLessons);
      for (let i = progressIdx; i < targetIdx; i++) newCompleted.add(LESSONS[i].id);
      setCompletedLessons(newCompleted);
      setCurrentLessonIdx(targetIdx);
      dispatch({ type: ACTIONS.CLAIM_SEQUENTIAL_REWARD, payload: { key: `${PAGE_KEY}::mastery-${progressIdx}-${targetIdx}`, tokens: coinsEarned, xp: score * 12 } });
    }
    setMastery(m => ({ ...m, phase: 'result', done: true, passed, coinsEarned, pct: Math.round(pct * 100) }));
  }

  function closeMastery() { if (mastery?.passed) setView('overview'); setMastery(null); }
  function startSlideshow() { setSlideIdx(0); setView('slideshow'); }
  function startQuiz() { setQuizQIdx(0); setSelectedAnswer(null); setQuizScore(0); setQuizDone(false); setView('quiz'); }

  function handleAnswerSelect(optIdx) {
    if (selectedAnswer !== null) return;
    const isCorrect = optIdx === LESSONS[currentLessonIdx].quiz[quizQIdx].correct;
    setSelectedAnswer(optIdx);
    if (isCorrect) {
      setQuizScore(s => s + 1);
      dispatch({ type: ACTIONS.CLAIM_SEQUENTIAL_REWARD, payload: { key: `${PAGE_KEY}::lesson-${lesson.id}::q${quizQIdx}`, tokens: COIN_PER_CORRECT } });
    } else {
      dispatch({ type: 'ADJUST_HEARTS', payload: { amount: -1 } });
      if (Math.max(0, hearts - 1) === 0) setTimeout(() => setView('lockout'), 1200);
    }
  }

  function nextQuestion() {
    const lesson = LESSONS[currentLessonIdx];
    if (quizQIdx < lesson.quiz.length - 1) { setQuizQIdx(i => i + 1); setSelectedAnswer(null); }
    else {
      setQuizDone(true);
      const newCompleted = new Set(completedLessons);
      newCompleted.add(lesson.id);
      setCompletedLessons(newCompleted);
      dispatch({ type: ACTIONS.CLAIM_SEQUENTIAL_REWARD, payload: { key: `${PAGE_KEY}::lesson-${lesson.id}::xp`, xp: quizScore * 10 } });
    }
  }

  function goToDashboard() {
    try {
      const key = 'memolearning_progress_v1';
      const raw = localStorage.getItem(key);
      const data = raw ? JSON.parse(raw) : { subjects: {} };
      data.activeSubject = 'finance';
      data.selectedCourse = data.selectedCourse || {};
      data.selectedCourse.finance = 'personal-finance';
      localStorage.setItem(key, JSON.stringify(data));
    } catch (_) {}
    navigate('/dashboard');
  }

  function nextLesson() {
    if (currentLessonIdx < LESSONS.length - 1) { setCurrentLessonIdx(i => i + 1); setView('overview'); }
    else goToDashboard();
  }

  function openHeartShop() { if (hearts >= maxHearts) return; setSelectedHeartQty(1); setHeartShopOpen(true); }

  function buyHearts(quantity = 1) {
    const heartsToAdd = Math.min(quantity, maxHearts - hearts);
    const cost = heartsToAdd * 5;
    if (heartsToAdd <= 0 || tokens < cost) return;
    dispatch({ type: 'ADJUST_HEARTS', payload: { amount: heartsToAdd } });
    dispatch({ type: 'ADJUST_TOKENS', payload: { amount: -cost } });
    setHeartShopOpen(false);
    if (view === 'lockout') setView('quiz');
  }

  const lesson = LESSONS[currentLessonIdx];
  const slides = [{ type: 'hook', icon: lesson.icon, title: lesson.title }, ...lesson.content.map(text => ({ type: 'content', text })), { type: 'cta' }];
  const progressIdx = getProgressIdx();
  const heartsNeeded = maxHearts - hearts;
  const maxAffordableHearts = Math.min(heartsNeeded, Math.floor(tokens / 5));

  return (
    <div style={{ background: '#f4f6f9', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>
      <DashTopbar />

      {heartShopOpen && (
        <div onClick={() => setHeartShopOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 350, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div onClick={e => e.stopPropagation()} style={{ background: '#fff', borderRadius: 20, padding: 28, width: '100%', maxWidth: 460, boxShadow: '0 24px 64px rgba(0,0,0,.22)' }}>
            <div style={{ textAlign: 'center', marginBottom: 22 }}>
              <div style={{ fontSize: 44, marginBottom: 8 }}>❤️</div>
              <h2 style={{ margin: 0, fontSize: 24, color: '#111827', fontWeight: 800 }}>Heart Shop</h2>
              <p style={{ marginTop: 8, color: '#6b7280', fontSize: 14 }}>Restore your hearts to keep playing.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 18 }}>
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 14, padding: 16, textAlign: 'center' }}>
                <div style={{ color: '#6b7280', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: .6, marginBottom: 6 }}>Current Hearts</div>
                <div style={{ color: '#047857', fontSize: 24, fontWeight: 800 }}>{hearts}/{maxHearts}</div>
              </div>
              <div style={{ background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 14, padding: 16, textAlign: 'center' }}>
                <div style={{ color: '#6b7280', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: .6, marginBottom: 6 }}>Your Tokens</div>
                <div style={{ color: '#c2410c', fontSize: 24, fontWeight: 800 }}>🪙 {tokens}</div>
              </div>
            </div>
            <div style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 14, padding: 14, marginBottom: 18, textAlign: 'center', color: '#374151', fontWeight: 700 }}>1 Heart = 5 Tokens</div>
            {hearts >= maxHearts ? (
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 14, padding: 14, color: '#166534', textAlign: 'center', fontWeight: 700, marginBottom: 18 }}>Your hearts are already full.</div>
            ) : (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(88px, 1fr))', gap: 10, marginBottom: 18 }}>
                  {Array.from({ length: heartsNeeded }, (_, i) => i + 1).map(qty => {
                    const disabled = tokens < qty * 5;
                    const selected = selectedHeartQty === qty;
                    return (
                      <button key={qty} onClick={() => !disabled && setSelectedHeartQty(qty)} disabled={disabled}
                        style={{ borderRadius: 12, padding: '12px 10px', border: selected ? '2px solid #047857' : '1px solid #d1d5db', background: selected ? '#f0fdf4' : '#fff', color: disabled ? '#9ca3af' : '#111827', cursor: disabled ? 'not-allowed' : 'pointer', fontWeight: 700 }}>
                        <div>{qty} ❤️</div>
                        <div style={{ fontSize: 12, marginTop: 4 }}>{qty * 5} tokens</div>
                      </button>
                    );
                  })}
                </div>
                {tokens < 5 && <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 14, padding: 12, color: '#991b1b', textAlign: 'center', fontWeight: 600, marginBottom: 18 }}>Not enough tokens to buy hearts.</div>}
              </>
            )}
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setHeartShopOpen(false)} style={{ flex: 1, padding: '13px 0', background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: 12, fontWeight: 700, color: '#374151', cursor: 'pointer' }}>Cancel</button>
              <button onClick={() => buyHearts(selectedHeartQty)} disabled={hearts >= maxHearts || maxAffordableHearts <= 0}
                style={{ flex: 1.2, padding: '13px 0', background: hearts >= maxHearts || maxAffordableHearts <= 0 ? '#d1d5db' : 'linear-gradient(135deg,#f59e0b,#fbbf24)', border: 'none', borderRadius: 12, fontWeight: 800, color: '#fff', cursor: hearts >= maxHearts || maxAffordableHearts <= 0 ? 'not-allowed' : 'pointer' }}>
                Buy {selectedHeartQty} Heart{selectedHeartQty > 1 ? 's' : ''} ({selectedHeartQty * 5} tokens)
              </button>
            </div>
          </div>
        </div>
      )}

      {view === 'slideshow' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#047857 0%,#059669 100%)', zIndex: 200, display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 4, background: 'rgba(255,255,255,.2)' }}><div style={{ height: '100%', background: '#fff', width: `${((slideIdx + 1) / slides.length) * 100}%`, transition: 'width .3s' }} /></div>
          <button onClick={() => setView('overview')} style={{ position: 'absolute', top: 16, right: 20, background: 'rgba(255,255,255,.2)', border: 'none', color: '#fff', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', fontSize: 20, zIndex: 201 }}>×</button>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 40px', textAlign: 'center' }}>
            {slides[slideIdx].type === 'hook' && <div><div style={{ fontSize: 64, marginBottom: 24 }}>{slides[slideIdx].icon}</div><h1 style={{ color: '#fff', fontSize: 'clamp(1.5rem,4vw,2.5rem)', fontWeight: 700, marginBottom: 16 }}>{slides[slideIdx].title}</h1><p style={{ color: 'rgba(255,255,255,.85)', fontSize: '1.1rem' }}>Let's dive in! 🚀</p></div>}
            {slides[slideIdx].type === 'content' && <div style={{ maxWidth: 600 }}><p style={{ color: '#fff', fontSize: 'clamp(1.1rem,2.5vw,1.4rem)', lineHeight: 1.65, whiteSpace: 'pre-line', fontWeight: 500 }}>{slides[slideIdx].text}</p></div>}
            {slides[slideIdx].type === 'cta' && <div><div style={{ fontSize: 64, marginBottom: 24 }}>🧠</div><p style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 700, marginBottom: 24 }}>Ready to test what you learned?</p><button onClick={startQuiz} style={{ background: '#fff', color: '#047857', border: 'none', borderRadius: 12, padding: '16px 48px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>Take the Quiz →</button></div>}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 24px 32px' }}>
            <button onClick={() => setSlideIdx(i => Math.max(0, i - 1))} disabled={slideIdx === 0} style={{ background: 'rgba(255,255,255,.2)', border: 'none', color: '#fff', borderRadius: 8, padding: '10px 20px', cursor: slideIdx === 0 ? 'not-allowed' : 'pointer', opacity: slideIdx === 0 ? 0.4 : 1, fontWeight: 600 }}>‹ Back</button>
            {slideIdx < slides.length - 1 && <button onClick={() => setSlideIdx(i => i + 1)} style={{ background: 'rgba(255,255,255,.25)', border: 'none', color: '#fff', borderRadius: 8, padding: '10px 20px', cursor: 'pointer', fontWeight: 600 }}>Next ›</button>}
          </div>
        </div>
      )}

      {view === 'quiz' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#064e3b 0%,#047857 100%)', zIndex: 200, display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 4, background: 'rgba(255,255,255,.2)' }}><div style={{ height: '100%', background: '#fff', width: `${((quizQIdx + 1) / lesson.quiz.length) * 100}%`, transition: 'width .3s' }} /></div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px' }}>
            <button onClick={() => setView('overview')} style={{ background: 'rgba(255,255,255,.2)', border: 'none', color: '#fff', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', fontSize: 18 }}>×</button>
            <div style={{ display: 'flex', gap: 12 }}>
              <span style={{ background: 'rgba(255,255,255,.2)', borderRadius: 20, padding: '6px 14px', color: '#fff', fontWeight: 700 }}>🪙 {tokens}</span>
              <span style={{ background: 'rgba(255,255,255,.2)', borderRadius: 20, padding: '6px 14px', color: '#fff', fontWeight: 700 }}>❤️ {hearts}</span>
            </div>
          </div>
          {!quizDone ? (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px 24px' }}>
              <div style={{ maxWidth: 700, width: '100%' }}>
                <p style={{ color: 'rgba(255,255,255,.75)', fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>Question {quizQIdx + 1} of {lesson.quiz.length}</p>
                <h2 style={{ color: '#fff', fontSize: 'clamp(1.2rem,3vw,1.6rem)', fontWeight: 700, marginBottom: 32, lineHeight: 1.4 }}>{lesson.quiz[quizQIdx].q}</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {lesson.quiz[quizQIdx].options.map((opt, i) => {
                    const answered = selectedAnswer !== null;
                    const correct = lesson.quiz[quizQIdx].correct;
                    let bg = '#fff', border = 'none', color = '#1f2937';
                    if (answered) {
                      if (i === correct) { bg = '#d1fae5'; border = '3px solid #10b981'; }
                      else if (i === selectedAnswer) { bg = '#fee2e2'; border = '3px solid #ef4444'; }
                    }
                    return <button key={i} onClick={() => handleAnswerSelect(i)} disabled={answered} style={{ background: bg, border: border || '2px solid transparent', borderRadius: 16, padding: '18px 22px', fontSize: '1rem', fontWeight: 500, cursor: answered ? 'default' : 'pointer', textAlign: 'left', color, boxShadow: '0 4px 12px rgba(0,0,0,.12)', transition: 'all .15s' }}>{opt}</button>;
                  })}
                </div>
                {selectedAnswer !== null && <button onClick={nextQuestion} style={{ marginTop: 28, background: '#fff', color: '#064e3b', border: 'none', borderRadius: 12, padding: '14px 48px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'block', margin: '28px auto 0' }}>{quizQIdx < lesson.quiz.length - 1 ? 'Next Question →' : 'See Results'}</button>}
              </div>
            </div>
          ) : (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
              <div style={{ maxWidth: 500, width: '100%', textAlign: 'center' }}>
                <div style={{ fontSize: 72, marginBottom: 16 }}>{quizScore === lesson.quiz.length ? '🎉' : quizScore >= lesson.quiz.length * 0.6 ? '👍' : '📚'}</div>
                <h2 style={{ color: '#fff', fontSize: '2rem', fontWeight: 700, marginBottom: 8 }}>{quizScore}/{lesson.quiz.length} Correct</h2>
                <p style={{ color: 'rgba(255,255,255,.8)', fontSize: '1rem', marginBottom: 24 }}>+{quizScore * COIN_PER_CORRECT} coins earned!</p>
                <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button onClick={startQuiz} style={{ background: 'rgba(255,255,255,.2)', border: '2px solid rgba(255,255,255,.4)', color: '#fff', borderRadius: 10, padding: '12px 24px', fontWeight: 600, cursor: 'pointer' }}>Retry Quiz</button>
                  <button onClick={nextLesson} style={{ background: '#fff', color: '#064e3b', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>{currentLessonIdx < LESSONS.length - 1 ? 'Next Lesson →' : 'Back to Dashboard'}</button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {view === 'lockout' && (
        <div style={{ position: 'fixed', inset: 0, background: '#f9fafb', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', textAlign: 'center', padding: 24 }}>
          <div style={{ fontSize: 80, opacity: .4, marginBottom: 24 }}>💔</div>
          <h2 style={{ fontSize: 28, color: '#111827', marginBottom: 12 }}>Out of Hearts!</h2>
          <p style={{ color: '#6b7280', fontSize: 16, marginBottom: 32 }}>You've run out of hearts. Earn more coins and try again.</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            {tokens >= 5 && hearts < maxHearts && <button onClick={openHeartShop} style={{ background: '#fbbf24', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>Buy 1 Heart (5 🪙)</button>}
            <button onClick={startQuiz} style={{ background: '#047857', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>Retry</button>
            <button onClick={goToDashboard} style={{ background: '#f3f4f6', color: '#374151', border: '1px solid #e5e7eb', borderRadius: 10, padding: '12px 24px', fontWeight: 600, cursor: 'pointer' }}>← Dashboard</button>
          </div>
        </div>
      )}

      {mastery?.phase === 'popup' && (
        <div onClick={() => setMastery(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div onClick={e => e.stopPropagation()} style={{ background: '#fff', borderRadius: 20, padding: 32, maxWidth: 480, width: '100%', boxShadow: '0 24px 64px rgba(0,0,0,0.22)' }}>
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <div style={{ fontSize: 48, marginBottom: 10 }}>🚀</div>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: '#111827', marginBottom: 6 }}>Ready to Jump Ahead?</h2>
              <p style={{ color: '#6b7280', fontSize: 14, lineHeight: 1.5 }}>You're skipping <strong style={{ color: '#374151' }}>{mastery.jumpDistance} {mastery.jumpDistance === 1 ? 'section' : 'sections'}</strong>. Prove you know the material with a quick mastery check.</p>
            </div>
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 12, padding: 16, marginBottom: 14 }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: '#475569', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 }}>What we'll cover</p>
              <ul style={{ margin: 0, paddingLeft: 20 }}>
                {Array.from({ length: mastery.jumpDistance }, (_, i) => <li key={i} style={{ color: '#374151', fontSize: 14, marginBottom: 4 }}>{LESSONS[mastery.progressIdx + i]?.title}</li>)}
              </ul>
            </div>
            <div style={{ background: 'linear-gradient(135deg,#fef3c7,#fde68a)', border: '1px solid #fcd34d', borderRadius: 12, padding: 14, marginBottom: 14, textAlign: 'center' }}>
              <p style={{ fontWeight: 700, color: '#92400e', fontSize: 15 }}>🪙 Earn up to <strong>{mastery.maxReward} coins</strong> for skipping ahead!</p>
              <p style={{ fontSize: 12, color: '#b45309', marginTop: 3 }}>{mastery.questions.length} questions · need {Math.round(MASTERY_PASS_PCT * 100)}%+ to pass</p>
            </div>
            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 12, padding: 12, marginBottom: 24 }}>
              <p style={{ color: '#991b1b', fontSize: 13, fontWeight: 600 }}>⚠️ Wrong answers cost hearts. This is a high-stakes check.</p>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setMastery(null)} style={{ flex: 1, padding: '13px 0', background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: 10, fontWeight: 600, cursor: 'pointer', color: '#374151', fontSize: 14 }}>Not Right Now</button>
              <button onClick={startMasteryQuiz} style={{ flex: 1.4, padding: '13px 0', background: 'linear-gradient(135deg,#047857,#059669)', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer', color: '#fff', fontSize: 14 }}>Start Mastery Check →</button>
            </div>
          </div>
        </div>
      )}

      {mastery?.phase === 'quiz' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#064e3b 0%,#047857 100%)', zIndex: 300, display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 4, background: 'rgba(255,255,255,.15)' }}><div style={{ height: '100%', background: '#6ee7b7', width: `${((mastery.qIdx + 1) / mastery.questions.length) * 100}%`, transition: 'width .3s' }} /></div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button onClick={() => setMastery(null)} style={{ background: 'rgba(255,255,255,.15)', border: 'none', color: '#fff', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', fontSize: 18 }}>×</button>
              <span style={{ background: 'rgba(110,231,183,.25)', borderRadius: 20, padding: '5px 14px', color: '#a7f3d0', fontSize: 13, fontWeight: 700 }}>🚀 MASTERY CHECK</span>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <span style={{ background: 'rgba(255,255,255,.15)', borderRadius: 20, padding: '6px 14px', color: '#fff', fontWeight: 700 }}>🪙 {tokens}</span>
              <span style={{ background: 'rgba(255,255,255,.15)', borderRadius: 20, padding: '6px 14px', color: '#fff', fontWeight: 700 }}>❤️ {hearts}</span>
            </div>
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px 24px' }}>
            <div style={{ maxWidth: 700, width: '100%' }}>
              <p style={{ color: 'rgba(167,243,208,.8)', fontSize: '0.82rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>From: {mastery.questions[mastery.qIdx]?.fromTitle}</p>
              <p style={{ color: 'rgba(255,255,255,.6)', fontSize: '0.9rem', fontWeight: 600, marginBottom: 16 }}>Question {mastery.qIdx + 1} of {mastery.questions.length}</p>
              <h2 style={{ color: '#fff', fontSize: 'clamp(1.15rem,3vw,1.55rem)', fontWeight: 700, marginBottom: 28, lineHeight: 1.4 }}>{mastery.questions[mastery.qIdx]?.q}</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
                {mastery.questions[mastery.qIdx]?.options.map((opt, i) => {
                  const answered = mastery.selectedAnswer !== null;
                  const correct = mastery.questions[mastery.qIdx].correct;
                  let bg = '#fff', border = '2px solid transparent', color = '#1f2937';
                  if (answered) {
                    if (i === correct) { bg = '#d1fae5'; border = '3px solid #10b981'; }
                    else if (i === mastery.selectedAnswer) { bg = '#fee2e2'; border = '3px solid #ef4444'; }
                  }
                  return <button key={i} onClick={() => handleMasteryAnswer(i)} disabled={answered} style={{ background: bg, border, borderRadius: 14, padding: '16px 20px', fontSize: '1rem', fontWeight: 500, cursor: answered ? 'default' : 'pointer', textAlign: 'left', color, boxShadow: '0 4px 12px rgba(0,0,0,.15)', transition: 'all .15s' }}>{opt}</button>;
                })}
              </div>
              {mastery.selectedAnswer !== null && <button onClick={nextMasteryQuestion} style={{ marginTop: 28, background: '#6ee7b7', color: '#064e3b', border: 'none', borderRadius: 12, padding: '14px 48px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'block', margin: '28px auto 0' }}>{mastery.qIdx < mastery.questions.length - 1 ? 'Next Question →' : 'See Results'}</button>}
            </div>
          </div>
        </div>
      )}

      {mastery?.phase === 'result' && (
        <div style={{ position: 'fixed', inset: 0, background: mastery.passed ? 'linear-gradient(180deg,#14532d,#166534)' : 'linear-gradient(180deg,#7f1d1d,#991b1b)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ maxWidth: 480, width: '100%', textAlign: 'center' }}>
            <div style={{ fontSize: 80, marginBottom: 16 }}>{mastery.passed ? '🎉' : '😔'}</div>
            <h2 style={{ color: '#fff', fontSize: '1.9rem', fontWeight: 800, marginBottom: 8 }}>{mastery.passed ? 'Mastery Achieved!' : 'Not Quite There'}</h2>
            <p style={{ color: 'rgba(255,255,255,.85)', fontSize: '1.1rem', marginBottom: 6 }}>{mastery.score}/{mastery.questions.length} correct ({mastery.pct}%)</p>
            {mastery.passed ? (
              <>
                <p style={{ color: 'rgba(255,255,255,.8)', marginBottom: 8 }}>You skipped <strong>{mastery.jumpDistance} {mastery.jumpDistance === 1 ? 'section' : 'sections'}</strong> ahead!</p>
                <div style={{ background: 'rgba(255,255,255,.15)', borderRadius: 14, padding: '14px 24px', marginBottom: 28, display: 'inline-block' }}>
                  <p style={{ color: '#fde68a', fontWeight: 800, fontSize: '1.3rem' }}>🪙 +{mastery.coinsEarned} coins earned!</p>
                </div>
              </>
            ) : (
              <p style={{ color: 'rgba(255,255,255,.8)', marginBottom: 28 }}>Need {Math.round(MASTERY_PASS_PCT * 100)}%+ to skip ahead. Keep studying and try again!</p>
            )}
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              {!mastery.passed && <button onClick={() => { const q = generateMasteryQuestions(mastery.progressIdx, mastery.targetIdx); setMastery(m => ({ ...m, phase: 'quiz', questions: q, qIdx: 0, selectedAnswer: null, score: 0, done: false })); }} style={{ background: 'rgba(255,255,255,.2)', border: '2px solid rgba(255,255,255,.4)', color: '#fff', borderRadius: 10, padding: '12px 24px', fontWeight: 600, cursor: 'pointer' }}>Try Again</button>}
              <button onClick={closeMastery} style={{ background: '#fff', color: mastery.passed ? '#166534' : '#991b1b', border: 'none', borderRadius: 10, padding: '12px 28px', fontWeight: 700, cursor: 'pointer' }}>{mastery.passed ? `Go to ${LESSONS[mastery.targetIdx]?.title} →` : 'Back to Course'}</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ maxWidth: 1400, margin: '20px auto 0', display: 'grid', gridTemplateColumns: '320px 1fr', gap: 20, padding: '0 20px 20px', height: 'calc(100vh - 96px)' }}>
        <div style={{ background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,.08)', border: '1px solid #e5e7eb', overflowY: 'auto' }}>
          <button onClick={goToDashboard} style={{ width: '100%', marginBottom: 16, padding: '10px 16px', background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: 8, cursor: 'pointer', fontWeight: 600, color: '#374151' }}>← Back to Dashboard</button>
          <div style={{ background: 'linear-gradient(135deg,#fbbf24,#f59e0b)', borderRadius: 10, padding: 16, marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, boxShadow: '0 2px 8px rgba(245,158,11,.3)' }}>
            <span style={{ fontSize: 28 }}>🪙</span>
            <span style={{ color: '#fff', fontSize: 22, fontWeight: 700 }}>{tokens}</span>
          </div>
          <button onClick={openHeartShop} style={{ width: '100%', background: 'linear-gradient(135deg,#34d399,#10b981)', borderRadius: 10, padding: 14, marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, border: 'none', cursor: hearts < maxHearts ? 'pointer' : 'default' }}>
            <span style={{ color: '#fff', fontWeight: 600, fontSize: 14 }}>Hearts:</span>
            {Array.from({ length: maxHearts }, (_, i) => <span key={i} style={{ fontSize: 20, opacity: i < hearts ? 1 : 0.3, filter: i < hearts ? 'none' : 'grayscale(100%)' }}>❤️</span>)}
          </button>
          <h2 style={{ color: '#1f2937', fontSize: 18, fontWeight: 600, marginBottom: 16 }}>Topics</h2>
          {LESSONS.map((l, idx) => {
            const st = getLessonState(idx);
            const isActive = idx === currentLessonIdx;
            const isSkippable = st === 'locked' && (idx - progressIdx) >= 1;
            return (
              <div key={l.id} onClick={() => selectLesson(idx)} title={isSkippable ? '🚀 Click to skip ahead - mastery check required' : undefined}
                style={{ display: 'flex', alignItems: 'center', padding: '12px 16px', marginBottom: 8, borderRadius: 8, cursor: 'pointer', transition: 'all .2s', background: isActive ? '#047857' : st === 'completed' ? '#f0fdf4' : '#f9fafb', border: `1px solid ${isActive ? '#047857' : st === 'completed' ? '#d1fae5' : 'transparent'}`, opacity: st === 'locked' && !isSkippable ? 0.45 : 1, color: isActive ? '#fff' : '#374151' }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', flexShrink: 0, marginRight: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, background: isActive ? 'rgba(255,255,255,.25)' : st === 'completed' ? '#10b981' : isSkippable ? '#d1fae5' : '#e5e7eb', color: isActive ? '#fff' : st === 'completed' ? '#fff' : isSkippable ? '#047857' : '#6b7280' }}>
                  {st === 'completed' ? '✓' : isSkippable ? '🚀' : st === 'locked' ? '🔒' : idx + 1}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: 14, lineHeight: 1.3 }}>{l.title}</p>
                  {isSkippable && <p style={{ margin: '2px 0 0', fontSize: 11, color: '#047857', fontWeight: 600 }}>Tap to skip ahead</p>}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ background: '#fff', borderRadius: 12, padding: 40, boxShadow: '0 2px 8px rgba(0,0,0,.08)', border: '1px solid #e5e7eb', overflowY: 'auto' }}>
          <div style={{ height: 6, background: '#f3f4f6', borderRadius: 3, marginBottom: 32, overflow: 'hidden' }}>
            <div style={{ height: '100%', background: '#047857', width: `${(completedLessons.size / LESSONS.length) * 100}%`, transition: 'width .4s', borderRadius: 3 }} />
          </div>
          <div style={{ animation: 'fadeIn .4s ease' }}>
            <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 8 }}>Credit Scores & Credit Reports → {lesson.title}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
              <span style={{ fontSize: 40 }}>{lesson.icon}</span>
              <h1 style={{ margin: 0, fontSize: 'clamp(1.4rem,3vw,2rem)', fontWeight: 700, color: '#111827' }}>{lesson.title}</h1>
            </div>
            <div style={{ background: '#f9fafb', borderRadius: 10, border: '1px solid #e5e7eb', padding: 24, marginBottom: 28 }}>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: '#111827', marginBottom: 12 }}>What you'll learn:</h3>
              {lesson.content.map((para, i) => <p key={i} style={{ color: '#374151', fontSize: 15, lineHeight: 1.6, marginBottom: 10, whiteSpace: 'pre-line' }}>{para}</p>)}
            </div>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <button onClick={startSlideshow} style={{ background: '#047857', color: '#fff', border: 'none', borderRadius: 8, padding: '13px 28px', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
                {completedLessons.has(lesson.id) ? '▶ Review Lesson' : '▶ Start Lesson'}
              </button>
              {completedLessons.has(lesson.id) && <button onClick={startQuiz} style={{ background: '#f3f4f6', color: '#374151', border: '1px solid #e5e7eb', borderRadius: 8, padding: '13px 28px', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>Retake Quiz</button>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
