import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashTopbar from '../components/layout/DashTopbar.jsx';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';

const STORAGE_KEY = 'retirementPlanningState';
const PAGE_KEY = 'pf-retirement';
const MAX_HEARTS = 5;
const COIN_PER_CORRECT = 5;
const SKIP_COIN_PER_LESSON = 30;
const MASTERY_PASS_PCT = 0.6;

const LESSONS = [
  {
    id: 1, title: 'Why Retirement Planning Starts Today', icon: '🎯',
    content: [
      'Retirement planning is not a task for your 50s - it is a decades-long project that begins the day you earn your first paycheck 🎯\n\nThe decisions you make in your 20s and 30s about saving and investing for retirement will have more impact on your retirement security than any decisions you make in your 50s and 60s.\n\nThis is not hyperbole. It is compound mathematics - and this chapter gives you complete mastery of every concept, tool, and strategy involved.',
      'The retirement funding crisis - why planning is not optional 🚨\n\nSocial Security was designed as a supplement to personal savings - not a complete retirement income solution.\n\nThe average Social Security retirement benefit in 2024: approximately $1,907/month ($22,884/year). For most people, this covers 30–40% of pre-retirement income - the rest must come from personal savings.\n\nThe retirement savings reality: the median retirement savings for Americans aged 55–64 is approximately $185,000. At the standard 4% safe withdrawal rate, this produces $7,400/year in additional income - a total of $30,284/year combined with average Social Security. Below the federal poverty line for a two-person household.\n\nConclusion: relying on Social Security alone or saving minimally is not a retirement strategy - it is a plan for financial hardship.',
      'The three-legged stool of retirement income 🪑\n\nTraditional retirement planning uses the three-legged stool metaphor:\n\nLeg 1 - Social Security: government-provided income based on work history and claiming age. Inflation-adjusted. Guaranteed for life.\n\nLeg 2 - Employer retirement plans (pension/401k): workplace-based savings. Pensions (defined benefit) are increasingly rare. 401(k)s (defined contribution) are now the primary employer-based tool.\n\nLeg 3 - Personal savings and investments: IRAs, taxable brokerage accounts, HSAs, real estate equity, and other accumulated assets.\n\nA stable retirement requires all three legs. Removing one creates an unstable platform.',
      'The retirement planning timeline - what happens when 📅\n\nAge 22–35: Foundation building. Maximize employer match. Open Roth IRA. Build emergency fund. Start the habit. Time advantage is enormous - every dollar saved now is worth 8–16x at retirement.\n\nAge 35–50: Acceleration. Increase savings rate with rising income. Max all tax-advantaged accounts. Diversify beyond retirement accounts. Refine retirement income projections.\n\nAge 50–60: Final approach. Catch-up contributions begin ($7,500 extra in 401k, $1,000 extra in IRA). Sequence-of-returns risk management. Social Security strategy analysis. Debt elimination before retirement.\n\nAge 60–65: Pre-retirement. Final savings push. Healthcare bridge planning (gap between retirement and Medicare at 65). Withdrawal strategy designed. Transition from accumulation to decumulation mindset.\n\nAge 65+: Retirement. Social Security claiming. Medicare enrollment. Portfolio withdrawal execution. Estate plan implementation.',
      'The retirement number - how much do you actually need? 🧮\n\nThe most important calculation in retirement planning: how large does your portfolio need to be to fund retirement?\n\nThe 4% Rule (Bengen/Trinity Study): withdraw 4% of your portfolio in the first year of retirement, then adjust for inflation annually. Historically, this has sustained a 30-year retirement in 95%+ of historical scenarios.\n\nYour retirement number formula: Annual retirement spending ÷ 0.04 = Required portfolio.\n\nExamples:\n\n$40,000/year spending → $1,000,000 portfolio.\n$60,000/year spending → $1,500,000 portfolio.\n$80,000/year spending → $2,000,000 portfolio.\n\nSocial Security adjustment: subtract your expected annual Social Security benefit from your spending before calculating. If you need $60,000/year and expect $24,000/year from Social Security, your portfolio only needs to cover $36,000/year → $900,000 required portfolio.\n\nFor longer retirements (40+ years): use 3.5% withdrawal rate for higher safety. Required portfolio increases 14%.',
      'The savings rate required to reach your number 📊\n\nOnce you know your retirement number, you can calculate the savings rate required to reach it.\n\nKey variables: current age, target retirement age, current savings, monthly contribution, assumed return rate (7–8% for a diversified equity-heavy portfolio).\n\nRepresentative targets:\n\nStarting at 25 with $0: saving $500/month at 8% → $1.74M by 65. Covers $70,000/year in retirement spending at 4%.\n\nStarting at 35 with $50,000: saving $1,000/month at 8% → $1.56M by 65. Covers $62,000/year.\n\nStarting at 45 with $100,000: saving $2,000/month at 8% → $1.05M by 65. Covers $42,000/year.\n\nThe earlier you start, the lower your required monthly savings. The delay premium: waiting 10 years to start typically requires 2–3x higher monthly savings to reach the same retirement number.',
    ],
    quiz: [
      { q: 'What is the average monthly Social Security retirement benefit in 2024?', options: ['About $900/month', 'About $1,400/month', 'About $1,907/month', 'About $2,500/month'], correct: 2 },
      { q: 'What are the three legs of the retirement income stool?', options: ['Social Security, pension, and real estate', 'Social Security, employer retirement plans, and personal savings/investments', 'Federal benefits, state benefits, and private savings', 'Stocks, bonds, and cash'], correct: 1 },
      { q: 'Using the 4% rule, how large a portfolio is required to sustain $60,000/year in retirement spending?', options: ['$600,000', '$1,000,000', '$1,500,000', '$2,400,000'], correct: 2 },
      { q: 'If you expect $24,000/year from Social Security and need $60,000/year in retirement, what portfolio size is required?', options: ['$1,500,000', '$1,200,000', '$900,000', '$600,000'], correct: 2 },
      { q: 'What happens to your required monthly savings if you delay starting retirement savings by 10 years?', options: ['Required savings increase by about 10%', 'Required savings double approximately', 'Required savings increase 2–3x to reach the same retirement number', 'The delay has minimal impact if income increases proportionally'], correct: 2 },
    ],
  },
  {
    id: 2, title: 'Social Security - Maximizing Your Most Valuable Retirement Asset', icon: '🏛️',
    content: [
      'Social Security is the most misunderstood and most valuable retirement asset most Americans have 🏛️\n\nFor many households, optimizing the Social Security claiming strategy is worth $100,000–$250,000 in additional lifetime benefits - with zero investment risk.\n\nYet most people claim Social Security without any analysis, leaving enormous amounts of guaranteed income on the table.',
      'How Social Security benefits are calculated 🧮\n\nYour Social Security benefit is based on your Average Indexed Monthly Earnings (AIME) - the average of your 35 highest-earning years, indexed for wage inflation.\n\nIf you work fewer than 35 years: zeros are averaged in for each missing year, reducing your benefit.\n\nThe Primary Insurance Amount (PIA): the benefit you receive if you claim at your Full Retirement Age (FRA).\n\nFull Retirement Age (FRA): 67 for anyone born in 1960 or later. This is the age at which you receive 100% of your PIA.\n\nCheck your projected benefit: create an account at ssa.gov/myaccount. Your personal Social Security statement shows your projected benefit at 62, FRA, and 70 based on your actual earnings history.',
      'The claiming age decision - the highest-stakes retirement choice ⏰\n\nYou can claim Social Security as early as 62 or as late as 70. The difference in lifetime benefits between early and late claiming is dramatic.\n\nClaiming at 62 (earliest): benefit reduced by 25–30% below your FRA benefit. Permanently reduced for life.\n\nClaiming at FRA (67 for most): 100% of your PIA. The baseline.\n\nClaiming at 70 (latest): benefit increased by 8%/year above FRA. Maximum benefit is 124% of your PIA for those with FRA of 67.\n\nExample: FRA benefit of $2,000/month.\n\nAt 62: ~$1,400/month ($16,800/year).\nAt 67: $2,000/month ($24,000/year).\nAt 70: $2,480/month ($29,760/year).\n\nOver a 25-year retirement (ages 65–90), claiming at 70 vs. 62 produces approximately $125,000–$200,000 more in total lifetime benefits in most scenarios.',
      'The break-even analysis - when does delaying pay off? 📊\n\nThe break-even point is the age at which cumulative lifetime benefits from delayed claiming equal cumulative benefits from earlier claiming.\n\nTypical break-even ages:\n\nDelaying from 62 to 67: break-even at approximately age 79–80.\n\nDelaying from 67 to 70: break-even at approximately age 82–83.\n\nIf you expect to live past the break-even age - delaying is financially superior.\n\nLife expectancy context: the average 65-year-old American can expect to live to approximately 83–85. Many live into their 90s. Women live on average 2–3 years longer than men.\n\nHealthy individuals: if you are in good health and have family history of longevity, delaying to 70 is almost always the optimal strategy.',
      `Spousal and survivor benefits - the couples strategy 💑\n\nMarried couples have additional Social Security optimization opportunities through spousal and survivor benefits.\n\nSpousal benefit: a spouse who earned little or no income can receive up to 50% of the higher earner\'s FRA benefit.\n\nSurvivor benefit: when a spouse dies, the survivor inherits the higher of the two benefits. If the higher earner delayed to 70 and receives $3,000/month, the surviving spouse receives $3,000/month (not their own lower benefit).\n\nOptimal couples strategy:\n\nThe lower earner: claim earlier (62–FRA) to provide cash flow during the gap period.\n\nThe higher earner: delay as long as possible (ideally to 70) to maximize the survivor benefit - because whoever lives longer receives the higher earner\'s benefit for the rest of their life.\n\nThis strategy can add $100,000–$250,000 in lifetime benefits for a married couple compared to both claiming at 62.`,
      `Social Security taxation and optimization 💼\n\nUp to 85% of Social Security benefits can be subject to federal income tax depending on your \'combined income\' (AGI + non-taxable interest + 50% of Social Security).\n\nThresholds (2024):\n\nSingle: combined income below $25,000 → 0% of benefits taxable. $25,000–$34,000 → up to 50% taxable. Above $34,000 → up to 85% taxable.\n\nMarried filing jointly: below $32,000 → 0% taxable. $32,000–$44,000 → up to 50% taxable. Above $44,000 → up to 85% taxable.\n\nTax optimization strategy: Roth conversions before claiming Social Security reduce future traditional IRA/401(k) distributions. This lowers future combined income, potentially keeping more Social Security tax-free.`,
      `Social Security myths debunked - what you should actually believe 🔍\n\nMyth 1: \'Social Security will run out of money.\' Partially false. The Trust Fund faces a shortfall around 2033–2035 - at which point benefits could be cut by approximately 20–25% without Congressional action. Full elimination is not projected by any actuarial model.\n\nMyth 2: \'I should claim at 62 to get my money before the system fails.\' This math rarely works out - even with a 20% benefit cut, delayed claiming typically produces more lifetime income for healthy individuals.\n\nMyth 3: \'Working while claiming Social Security is penalized permanently.\' Only before FRA. After FRA, you can earn unlimited income with no benefit reduction.\n\nMyth 4: \'Social Security benefits are the same regardless of when I claim.\' False. The difference between claiming at 62 vs. 70 is 76% more benefit per month.`,
    ],
    quiz: [
      { q: 'What is the Full Retirement Age (FRA) for people born in 1960 or later?', options: ['Age 62', 'Age 65', 'Age 67', 'Age 70'], correct: 2 },
      { q: 'How much does Social Security increase per year of delay from FRA to age 70?', options: ['4% per year', '6% per year', '8% per year', '10% per year'], correct: 2 },
      { q: 'In the optimal couples Social Security strategy, what should the higher earner do?', options: ['Claim at 62 to maximize total years of receiving benefits', 'Both spouses should claim at the same age for simplicity', 'Delay to 70 to maximize the survivor benefit - whoever lives longer receives this higher benefit for life', 'Claim at FRA regardless of the couple\'s health or life expectancy'], correct: 2 },
      { q: 'What is the break-even age for delaying Social Security from age 67 to 70?', options: ['About age 75', 'About age 79', 'About age 82–83', 'About age 87'], correct: 2 },
      { q: 'Up to what percentage of Social Security benefits can be subject to federal income tax for high-income retirees?', options: ['25%', '50%', '75%', '85%'], correct: 3 },
    ],
  },
  {
    id: 3, title: 'Retirement Accounts - The Complete Tax-Advantaged System', icon: '🏦',
    content: [
      'The difference between building retirement wealth inside vs. outside tax-advantaged accounts can be hundreds of thousands of dollars 🏦\n\nTax-advantaged retirement accounts are the most powerful legal wealth-building tools available to ordinary Americans.\n\nThis lesson provides complete mastery of every major retirement account type, their rules, limits, and optimal use.',
      'Traditional 401(k) - the workplace retirement foundation 💼\n\nContributions: pre-tax, reducing your taxable income in the contribution year. At a 22% tax rate, a $10,000 contribution costs you only $7,800 in take-home pay.\n\n2024 limits: $23,000 employee contribution. $69,000 total (including employer contributions). Catch-up (age 50+): additional $7,500.\n\nEarnings grow tax-deferred: no capital gains taxes, dividend taxes, or income taxes on growth inside the account.\n\nWithdrawals in retirement: taxed as ordinary income. 10% penalty + taxes for withdrawals before 59½.\n\nRequired Minimum Distributions (RMDs): beginning at age 73 (SECURE 2.0 Act, 2023), you must withdraw a minimum amount annually. Failure to take RMDs: 25% penalty on the amount that should have been withdrawn.',
      'Roth 401(k) - the employer plan with tax-free growth 🌱\n\nIncreasingly offered alongside the traditional 401(k), the Roth 401(k) combines high contribution limits with tax-free growth.\n\nKey features:\n\nSame contribution limits as traditional 401(k): $23,000/year ($30,500 with catch-up).\n\nNo income limits: unlike Roth IRA, anyone can contribute to a Roth 401(k) regardless of income.\n\nAfter-tax contributions: no upfront tax deduction, but qualified withdrawals in retirement are 100% tax-free.\n\nRMDs: SECURE 2.0 eliminated Roth 401(k) RMDs starting in 2024 - aligning them with Roth IRAs.\n\nWhen to use Roth 401(k): when you expect your tax rate in retirement to be equal to or higher than your current rate - or when you want to maximize tax-free income in retirement regardless.',
      `Traditional and Roth IRAs - the individual retirement accounts 📋\n\nTraditional IRA:\n\n2024 limits: $7,000/year ($8,000 age 50+). Deductible if you don\'t have a workplace plan, OR if you do, deductibility phases out between $77,000–$87,000 (single) and $123,000–$143,000 (married) in 2024.\n\nRoth IRA:\n\n2024 limits: $7,000/year ($8,000 age 50+). Income phase-out: $146,000–$161,000 (single), $230,000–$240,000 (married) in 2024. No RMDs ever. Contributions (not earnings) can be withdrawn at any time penalty-free.\n\nBackdoor Roth: contribute to non-deductible traditional IRA, then convert to Roth. Legal for any income level.`,
      `HSA as a stealth retirement account 🏥\n\nThe Health Savings Account is the most tax-efficient retirement account available.\n\n2024 limits: $4,150 (individual), $8,300 (family). Catch-up: $1,000 additional at age 55+.\n\nThe retirement strategy: Contribute to HSA maximum annually. Invest it. Pay current medical expenses out-of-pocket when possible. Let the HSA grow for decades.\n\nAt age 65: HSA funds can be withdrawn for ANY purpose - taxed as ordinary income (same as traditional IRA). But medical withdrawals remain completely tax-free forever.\n\nHealthcare in retirement reality: Fidelity estimates the average couple needs $315,000 for healthcare expenses in retirement (2023). An HSA that has compounded for 30–40 years can cover this entirely tax-free.\n\nThe contribution priority: HSA before Roth IRA if you\'re eligible. The triple tax advantage exceeds the Roth IRA\'s double tax advantage.`,
      'Pension plans - understanding defined benefit retirement income 📜\n\nApproximately 22 million Americans still participate in defined benefit pension plans - primarily in government and certain union jobs.\n\nHow pensions work: your employer promises a specific monthly benefit in retirement, calculated based on years of service, salary history, and an accrual formula. Example: 2% × 25 years × $80,000 final salary = $40,000/year pension benefit for life.\n\nKey pension decisions:\n\nVesting: most pensions require 5–10 years of service. Leaving before vesting forfeits the pension.\n\nSingle life vs. joint and survivor: single life provides the highest monthly payment but stops at your death. Joint and survivor continues payments to your spouse.\n\nLump sum vs. annuity: compare the lump sum to the present value of lifetime annuity payments. A pension providing $3,000/month for life to a 65-year-old has an actuarial value of approximately $540,000–720,000.',
      `Annuities - guaranteed income for life 📑\n\nAnnuities are insurance products that convert a lump sum into guaranteed income - functioning like a personal pension.\n\nSimple immediate annuity: deposit $300,000, receive $1,500–1,800/month guaranteed for life (2024 rates).\n\nWhen annuities make sense: you have longer-than-average life expectancy, you want to eliminate longevity risk, or you don\'t have a pension but want predictable income.\n\nTypes of annuities:\n\nFixed immediate annuity: guaranteed monthly payment for life or a defined period. Simple, low-cost, predictable.\n\nVariable annuity: payments linked to investment performance. Often high fees (2–3% annually). Rarely recommended by fee-only advisors.\n\nFixed indexed annuity: returns linked to a market index with a floor and cap. Often high surrender charges (7–10 years). Use with extreme caution.\n\nThe annuity rule: only use a simple immediate or deferred income annuity from a highly rated insurer. Avoid variable and indexed annuities.`,
    ],
    quiz: [
      { q: 'At what age must Required Minimum Distributions begin from traditional IRAs and 401(k)s under the SECURE 2.0 Act?', options: ['Age 59½', 'Age 65', 'Age 70½', 'Age 73'], correct: 3 },
      { q: 'What is the key change SECURE 2.0 made to Roth 401(k) accounts starting in 2024?', options: ['Contribution limits were doubled', 'Roth 401(k) RMDs were eliminated - aligning them with Roth IRAs', 'Income limits were introduced for the first time', 'Employer matching was made mandatory'], correct: 1 },
      { q: 'What makes the HSA the most tax-efficient retirement account?', options: ['HSA contributions are matched by the employer', 'HSA funds never expire and earn the highest interest rates', 'HSA offers a triple tax advantage: pre-tax contributions, tax-free growth, and tax-free qualified medical withdrawals', 'HSA has no contribution limits for those over 55'], correct: 2 },
      { q: 'When evaluating a pension lump sum vs. lifetime annuity, what should you compare?', options: ['The lump sum to your current checking account balance', 'The lump sum to the present value of the lifetime annuity payments based on life expectancy', 'Only the first year of annuity payments to the lump sum', 'The lump sum to your expected Social Security benefits'], correct: 1 },
      { q: 'Which type of annuity do fee-only financial advisors most commonly recommend?', options: ['Variable annuity for highest potential returns', 'Fixed indexed annuity for market participation with protection', 'Simple fixed immediate or deferred income annuity from a highly rated insurer', 'Equity-indexed annuity with a 10-year surrender period'], correct: 2 },
    ],
  },
  {
    id: 4, title: 'Healthcare in Retirement - The Most Underestimated Cost', icon: '🏥',
    content: [
      'Healthcare is consistently the most underestimated cost in retirement planning 🏥\n\nFidelity estimates the average retired couple will spend $315,000 on healthcare in retirement (2023). HealthView Services estimates even higher: $662,000 over a 20-year retirement when premiums, copays, and long-term care are included.\n\nFailing to plan for healthcare costs is one of the most common causes of retirement financial distress.',
      'Medicare - the foundation of retirement healthcare coverage 📋\n\nMedicare becomes available at age 65. It is not free - and it is not comprehensive.\n\nMedicare Part A: Hospital coverage. Free for most who paid Medicare taxes for 10+ years.\n\nMedicare Part B: Medical coverage. 2024 standard premium: $174.70/month. Covers doctor visits, outpatient services.\n\nMedicare Part D: Prescription drug coverage. Premiums typically $30–70/month.\n\nMedicare Part C (Medicare Advantage): private insurance alternative. Often includes dental, vision, and drug coverage.\n\nMedigap (Medicare Supplement): supplements original Medicare by covering copays, coinsurance, and deductibles. Predictable costs but higher monthly premiums ($150–300/month).',
      'The Medicare enrollment timing - avoiding costly mistakes ⏰\n\nInitial Enrollment Period (IEP): the 7-month window around your 65th birthday (3 months before, the month of, and 3 months after). Missing the IEP without a qualifying exception triggers permanent premium penalties.\n\nLate enrollment penalties:\n\nPart B: 10% per year late, permanent. If you delay 5 years: 50% higher premiums for life.\n\nPart D: 1% per month late (roughly 12% per year), permanent.\n\nSpecial Enrollment Period (SEP): if still working at 65 with employer coverage, you can delay without penalty and enroll within 8 months of losing employer coverage.\n\nHSA and Medicare: you cannot contribute to an HSA after enrolling in Medicare. Stop contributions at least 6 months before Medicare enrollment - Part A can retroactively apply up to 6 months before your application date.',
      `The pre-Medicare gap - the healthcare bridge 🌉\n\nIf you retire before age 65, you face a healthcare coverage gap between employer coverage ending and Medicare beginning.\n\nCoverage options during the gap:\n\nCOBRA: continue employer\'s health coverage for up to 18 months. Cost: you pay the full premium - often $500–1,500/month individual, $1,500–2,500/month family.\n\nACA Marketplace plans: available through Healthcare.gov. Premium subsidy eligibility based on income - early retirees with low income may qualify for significant subsidies.\n\nSpouse\'s employer plan: if your spouse is still working with employer coverage, often the best option.\n\nHealthcare cost is a primary reason many people cannot retire early - it is a critical variable in retirement timing decisions.`,
      'Long-term care - the retirement risk most people ignore 🧓\n\nLong-term care (LTC) refers to ongoing assistance with activities of daily living due to aging, illness, or disability.\n\nThe statistics:\n\n70% of Americans over 65 will need some form of long-term care.\n\nThe average duration: 3 years. But 20% need care for 5+ years.\n\n2024 median costs:\n\nHome health aide: $61,776/year.\nAssisted living facility: $54,000/year.\nNursing home (private room): $108,405/year.\n\nMedicare does NOT cover most long-term care: it covers only short-term skilled nursing care after a hospital stay.\n\nMedicaid covers long-term care but only after you have spent down most of your assets to near-poverty levels.',
      'Long-term care options and strategies 🛡️\n\nOption 1 - Self-insure: accumulate enough assets to cover potential LTC costs. Requires $200,000–$500,000 set aside. Works for high-net-worth households.\n\nOption 2 - Traditional LTC insurance: purchased in your 50s–60s, pays a daily benefit if you meet care triggers. Premiums can be substantial ($2,000–6,000/year) and have historically increased significantly.\n\nOption 3 - Hybrid life/LTC policy: a life insurance policy with a long-term care rider. If you need LTC, the death benefit is drawn down to pay for care. If you die without needing LTC, the full death benefit passes to heirs.\n\nOption 4 - Combination with home equity: plan to use home equity (reverse mortgage or sale) as a LTC funding source.\n\nPlanning rule of thumb: have a plan for long-term care before you need it.',
      'Health and retirement timing - the physical dimension 🏃\n\nFinancial planning for retirement is only half the picture. Health planning is equally important - and deeply connected to financial outcomes.\n\nHealth determines retirement timing: chronic illness or disability often forces earlier retirement than planned - with reduced Social Security benefits, more healthcare expenses, and shorter accumulation time.\n\nHealth and longevity interact with Social Security strategy: if your health is excellent, delay. If compromised, earlier claiming may be appropriate.\n\nPrevention as retirement planning: maintaining health through exercise, diet, and preventive care is itself a financial planning strategy. Each healthy year is a year of earned income retained, medical costs avoided, and Social Security delay payments earned.\n\nThe financial value of good health: a healthy 65-year-old who delays Social Security to 70 vs. a 65-year-old with serious health conditions who claims at 62 - the difference can exceed $250,000 in lifetime benefits.',
    ],
    quiz: [
      { q: 'What does Fidelity estimate the average retired couple will spend on healthcare in retirement?', options: ['About $100,000', 'About $200,000', 'About $315,000', 'About $500,000'], correct: 2 },
      { q: 'What is the permanent penalty for late enrollment in Medicare Part B?', options: ['A one-time $500 fee', '5% higher premiums per year late', '10% higher premiums per year late - permanent for life', 'Exclusion from coverage for the period of delay'], correct: 2 },
      { q: 'Why must you stop HSA contributions before enrolling in Medicare?', options: ['Medicare makes you ineligible for HDHP coverage required for HSA contributions, and Part A can apply retroactively up to 6 months', 'HSA funds must be spent before Medicare coverage begins', 'IRS rules require converting HSA to a traditional IRA at age 65', 'Medicare enrollment automatically converts your HSA to a Medicare Advantage account'], correct: 0 },
      { q: 'What percentage of Americans over 65 will need some form of long-term care?', options: ['About 30%', 'About 50%', 'About 70%', 'About 90%'], correct: 2 },
      { q: 'What is a hybrid life/LTC policy and what makes it more predictable than traditional LTC insurance?', options: ['A policy combining Medicare and Medicaid coverage', 'A life insurance policy with an LTC rider - if LTC is needed, the death benefit pays for care; if not, the full death benefit passes to heirs', 'A government-sponsored policy available only to veterans', 'A mutual fund that automatically converts to an annuity at age 65'], correct: 1 },
    ],
  },
  {
    id: 5, title: 'Withdrawal Strategies - Making Your Money Last', icon: '💸',
    content: [
      'Accumulating a retirement portfolio is challenging. Making it last 25–35 years while navigating taxes, inflation, and market volatility is an entirely different discipline 💸\n\nThe withdrawal phase - called decumulation - requires a fundamentally different skill set from accumulation.\n\nThis lesson gives you the complete withdrawal strategy playbook.',
      `The 4% rule - and its limitations 📊\n\nThe 4% rule emerged from William Bengen\'s 1994 research and the Trinity Study: withdraw 4% of your portfolio in year one, then adjust the dollar amount annually for inflation. Historically, this has sustained a 30-year retirement in 95%+ of historical periods.\n\nLimitations:\n\n30-year horizon: originally designed for a 30-year retirement. For early retirees with 40+ year horizons, 3.5% may be more appropriate.\n\nFlexibility matters: the 4% rule assumes rigid annual spending. Flexible spending (reducing withdrawals during bad market years) significantly improves success rates.\n\nThe 4% rule is a guideline, not a guarantee. It is a starting point for planning - not a rigid rule to follow without adjustment.`,
      `The sequence of returns risk - retirement\'s most dangerous threat 🌊\n\nSequence of returns risk is the danger that a significant market decline early in retirement - when you are withdrawing from the portfolio - can permanently impair its ability to sustain you.\n\nWhy it matters: when accumulating, a down year is followed by recovery - your contributions buy shares cheaply. When withdrawing, a down year forces you to sell shares at depressed prices.\n\nA 30% market crash in year 1 of a $1,000,000 portfolio with a $40,000 annual withdrawal:\n\nPortfolio drops to $700,000. You withdraw $40,000 - 5.7% of the reduced portfolio. The portfolio is now $660,000. Recovery becomes very difficult.\n\nSame 30% crash in year 15: the portfolio has had 15 years of growth and partial withdrawal - far more resilient to the same shock.`,
      'Sequence of returns risk mitigation strategies 🛡️\n\nStrategy 1 - Cash buffer: maintain 1–2 years of living expenses in cash or short-term bonds. During market declines, draw from this buffer rather than selling equities at depressed prices.\n\nStrategy 2 - Bucket strategy: divide your portfolio into three buckets.\n\nBucket 1 (years 1–3): cash and short-term bonds. No market risk.\n\nBucket 2 (years 4–10): medium-term bonds and dividend stocks. Refills Bucket 1 annually.\n\nBucket 3 (years 10+): growth-oriented stocks. Provides long-term growth.\n\nStrategy 3 - Flexible spending: reduce discretionary spending by 10–20% during poor market years.\n\nStrategy 4 - Partial annuitization: convert a portion of the portfolio (25–40%) to a simple immediate annuity to create a guaranteed income floor.',
      'The withdrawal sequence - which accounts to tap first 📋\n\nThe order in which you withdraw from different account types has significant tax implications and can extend portfolio longevity by years.\n\nGeneral optimal withdrawal sequence:\n\nYear 1–10: draw primarily from taxable accounts. Capital gains are taxed at preferential rates. Managing income in early retirement at lower levels can allow Roth conversions.\n\nMidterm: draw from traditional IRA/401(k). Plan draws to smooth out traditional account distributions before RMDs force large taxable withdrawals at age 73.\n\nLong-term: preserve Roth IRA as long as possible. No RMDs. Tax-free growth. Best legacy asset for heirs.\n\nSocial Security timing integration: delay claiming to 70 while drawing from taxable accounts and Roth contributions in early retirement.',
      `Tax bracket management in retirement - the $100,000 opportunity 💼\n\nMost retirees have an opportunity to manage their tax bracket through strategic withdrawal choices - worth $50,000–$150,000 in lifetime tax savings.\n\nThe opportunity: early in retirement (before Social Security and RMDs begin), income can be very low. This creates space to convert traditional IRA money to Roth at low tax rates and take distributions from taxable accounts at 0% capital gains rate (income below ~$47,000 single in 2024).\n\nRoth conversion window: between retirement and age 73, strategically convert traditional IRA funds to Roth up to the top of your target tax bracket each year. This reduces future RMD amounts, reduces Social Security taxation, and builds tax-free inheritance.\n\nCapital gains harvesting: in low-income years, sell appreciated assets and immediately repurchase - \'harvesting\' gains at 0% federal rate. This resets cost basis without triggering meaningful tax.`,
      'The retirement income floor - building unshakeable security 🏛️\n\nThe most psychologically secure retirement has a guaranteed income floor that covers essential expenses - regardless of what markets do.\n\nBuilding your floor:\n\nSocial Security (delayed to 70 if possible): guaranteed, inflation-adjusted, lifetime income.\n\nPension (if you have one): guaranteed monthly income for life.\n\nSimple immediate annuity (optional): convert a portion of savings to guaranteed income to complete the floor.\n\nThe target: your guaranteed income floor should cover 100% of essential expenses (housing, food, healthcare, utilities, transportation). Then the variable portfolio funds discretionary spending.\n\nThe floor-and-portfolio approach: knowing that essential expenses are covered by guaranteed income eliminates the behavioral risk of panic-selling. The portfolio can be invested more aggressively because it funds non-essential spending.',
    ],
    quiz: [
      { q: 'For early retirees with a 40+ year retirement horizon, what withdrawal rate is more appropriate than the standard 4% rule?', options: ['5% - a longer horizon means more time to recover', '4% - it applies to all retirement lengths equally', '3.5% - for higher safety over longer time periods', '2% - any longer horizon requires halving the withdrawal rate'], correct: 2 },
      { q: 'Why is sequence of returns risk most dangerous in the early years of retirement?', options: ['Tax rates are highest in the early retirement years', 'Early market declines force selling shares at depressed prices - those shares cannot participate in recovery, permanently impairing portfolio longevity', 'Social Security benefits are not yet available to offset withdrawals', 'Inflation is always highest in the first years of retirement'], correct: 1 },
      { q: 'In the bucket strategy, what is the purpose of Bucket 1?', options: ['Maximum growth to sustain the portfolio for 30+ years', '1–3 years of living expenses in cash/short-term bonds - drawn during market declines so equities are not sold at depressed prices', 'International stock diversification for currency protection', 'Fixed income to maximize dividend income'], correct: 1 },
      { q: 'What is the 0% capital gains tax rate opportunity in early retirement?', options: ['All capital gains are tax-free in retirement accounts', 'When income is below approximately $47,000 (single), long-term capital gains are taxed at 0% federal - allowing strategic selling to reset cost basis tax-free', 'Capital gains are always tax-free after age 65', 'A government program for retirees with income below the poverty line'], correct: 1 },
      { q: 'What is the \'floor and portfolio\' retirement income approach?', options: ['Keeping all retirement assets on the ground floor of risk', 'Using guaranteed income (Social Security, pension, annuity) to cover essential expenses, while the investment portfolio funds discretionary spending', 'A real estate strategy using rental income and property appreciation', 'Splitting assets 50/50 between bonds and stocks'], correct: 1 },
    ],
  },
  {
    id: 6, title: 'Estate Planning - Protecting What You\'ve Built', icon: '📜',
    content: [
      'Estate planning is not just for the wealthy - it is for anyone who cares about where their assets go and who makes decisions on their behalf if they cannot 📜\n\nWithout proper estate planning, the state decides who gets your assets, courts appoint guardians for your children, and your wishes may be completely ignored.\n\nThis lesson provides complete estate planning literacy - from the basics to the strategies that protect and transfer wealth most efficiently.',
      `The essential estate planning documents 📋\n\nEvery adult needs these four foundational documents:\n\n1. Will (Last Will and Testament): directs the distribution of assets that must go through probate. Names the executor and guardians for minor children. Without a will, your state\'s intestacy laws determine distribution.\n\n2. Durable Power of Attorney (DPOA): designates someone to manage your financial affairs if you become incapacitated.\n\n3. Healthcare Proxy / Medical Power of Attorney: designates who makes medical decisions if you cannot.\n\n4. Living Will / Advance Healthcare Directive: specifies your wishes regarding end-of-life medical care. Takes the burden off family members during the most difficult moments.`,
      'Beneficiary designations - the documents that override your will 🔑\n\nOne of the most important and most overlooked aspects of estate planning: beneficiary designations.\n\nThese accounts transfer directly to named beneficiaries at death - completely bypassing your will and probate:\n\n401(k), 403(b), 457(b) plans. Traditional and Roth IRAs. Life insurance policies. Bank accounts with POD designations. Brokerage accounts with TOD designations.\n\nCritical insight: your will is irrelevant for these assets. If your ex-spouse is still listed as beneficiary on your 401(k), your ex-spouse inherits it - regardless of what your will says.\n\nAction: review all beneficiary designations annually and after every major life event.',
      `The probate problem - why avoiding it saves time and money ⚖️\n\nProbate is the court-supervised process of validating a will and distributing estate assets.\n\nThe costs of probate:\n\nTime: typically takes 6 months to 2+ years.\n\nCost: attorney fees, court fees, and executor fees typically consume 3–8% of the estate\'s gross value.\n\nPublic record: probated estates become public record - anyone can see what you owned and who inherited it.\n\nAssets that avoid probate: assets with beneficiary designations, jointly held property with right of survivorship, assets held in a living trust.\n\nThe living trust solution: a revocable living trust holds your assets during your lifetime (you remain in full control) and at death, distributes them immediately and privately without probate.`,
      'Trusts - the advanced estate planning tool 🏛️\n\nA trust is a legal entity that holds assets for the benefit of designated beneficiaries, managed by a trustee.\n\nRevocable Living Trust: you create it, fund it with your assets, serve as your own trustee during your lifetime. Avoids probate. Can be changed or revoked at any time. Does NOT provide asset protection from creditors.\n\nIrrevocable Trust: once established, cannot be changed. Provides asset protection from creditors. Can remove assets from your taxable estate.\n\nSpecial Needs Trust: holds assets for a beneficiary with disabilities without disqualifying them from means-tested government benefits.\n\nCharitable Remainder Trust (CRT): transfers appreciated assets to a trust, receives income during your lifetime, provides a charitable deduction, and passes remaining assets to a charity at death.\n\n529 plans: contributions remove assets from your estate while retaining control.',
      'Estate taxes and gift taxes - planning for larger estates 💰\n\n2024 federal estate tax exemption: $13.61 million per person ($27.22 million for married couples). Estates below this threshold owe zero federal estate tax.\n\nSunset provision: the Tax Cuts and Jobs Act doubled the exemption in 2018. This provision expires at the end of 2025 - unless Congress acts, the exemption reverts to approximately $7 million per person.\n\nAnnual gift tax exclusion: you can give up to $18,000 per year (2024) to any individual without gift tax consequences. Married couples can give $36,000/person/year.\n\nStrategies for larger estates:\n\nAnnual gifting program: systematically transfer wealth over time using annual exclusions.\n\nIrrevocable Life Insurance Trust (ILIT): holds a life insurance policy outside the taxable estate.\n\nGrantor Retained Annuity Trust (GRAT): transfers appreciation out of the estate at low gift tax cost.',
      'Digital estate planning - the modern imperative 💻\n\nThe modern estate plan must address digital assets - an area most traditional estate planning completely ignores.\n\nDigital assets requiring planning: Online bank and investment accounts. Cryptocurrency holdings. Password managers and account credentials. Social media accounts. Digital photos and documents. Online business assets.\n\nThe access problem: if your executor cannot access your accounts, they may be unable to manage the estate efficiently. Cryptocurrency with no private key access = permanently lost assets.\n\nSolutions:\n\nPassword manager: store all credentials in a password manager (1Password, Bitwarden). Document how to access it in your estate plan.\n\nDigital asset letter of instruction: a separate document listing all digital assets and access instructions. Update regularly.\n\nLetter of instruction for cryptocurrency: store private keys securely. Consider a hardware wallet. Document the recovery phrase.',
    ],
    quiz: [
      { q: 'What happens to your 401(k) if your will says one person should inherit it but your beneficiary designation names someone else?', options: ['The will overrides the beneficiary designation', 'A court decides which document takes precedence', 'The beneficiary designation controls - retirement accounts bypass your will entirely', 'The IRS determines the rightful heir based on tax records'], correct: 2 },
      { q: 'What four documents constitute the essential estate planning foundation for every adult?', options: ['Will, trust, tax return, and property deed', 'Will, Durable Power of Attorney, Healthcare Proxy, and Living Will/Advance Directive', 'Will, beneficiary form, life insurance, and bank account', 'Trust, executor letter, Medicare form, and Social Security application'], correct: 1 },
      { q: 'What is the primary advantage of a revocable living trust over a will?', options: ['It protects assets from creditors during your lifetime', 'It eliminates all federal estate taxes', 'It distributes assets immediately and privately at death - avoiding the time, cost, and public record of probate', 'It prevents adult children from contesting asset distribution'], correct: 2 },
      { q: 'What is the 2024 annual gift tax exclusion amount per recipient?', options: ['$10,000', '$15,000', '$18,000', '$25,000'], correct: 2 },
      { q: 'What is the critical estate planning issue with cryptocurrency holdings?', options: ['Cryptocurrency is automatically taxed at 100% at death', 'Exchanges freeze accounts at death and require a 10-year waiting period', 'Without documented private key access, cryptocurrency holdings can be permanently inaccessible to heirs', 'Federal law prohibits transferring cryptocurrency to heirs'], correct: 2 },
    ],
  },
  {
    id: 7, title: 'Insurance in Retirement Planning - Protecting the Plan', icon: '🛡️',
    content: [
      'Insurance is the mechanism that prevents one catastrophic event from destroying decades of retirement planning 🛡️\n\nA disability at 45. A premature death. A liability judgment. A long-term care need at 80.\n\nEach of these events, uninsured, can eliminate a retirement plan entirely. The right insurance portfolio prevents any single event from being financially catastrophic.',
      'Life insurance - protecting those who depend on your income 🤝\n\nLife insurance is necessary only if others depend on your income. It is not an investment.\n\nTerm life insurance: pure death benefit for a defined period (10, 20, or 30 years). No cash value. Low cost.\n\nHow much you need: 10–12× your annual income. More precisely: remaining mortgage + income replacement + college funding + final expenses.\n\nWhen you need it: when you have dependents and insufficient assets to provide for them without your income.\n\nTerm is almost always better than whole/universal life: whole life bundles a death benefit with an investment account at dramatically higher premiums. The investment returns are typically poor. Buy term, invest the difference.',
      'Disability insurance - protecting your most valuable asset 💪\n\nFor most working adults, your future earning capacity is your most valuable financial asset - worth far more than any current investment portfolio.\n\nA 35-year-old earning $80,000/year who works to 65 will earn approximately $2.4 million. This asset is largely uninsured by most people.\n\nDisability statistics: at age 40, you have a 25% chance of experiencing a disability lasting 90+ days before retirement.\n\nLong-term disability (LTD): should cover at least 60% of pre-disability income.\n\nOwn-occupation definition: pays if you cannot perform your specific occupation - the gold standard.\n\nAny-occupation definition: pays only if you cannot perform any job - much weaker protection.\n\nGroup vs. individual: group LTD is cheaper but benefits are often taxable and coverage ends with employment.',
      'Umbrella insurance - protecting against catastrophic liability 🌂\n\nAn umbrella insurance policy provides liability coverage above and beyond your auto and homeowners insurance limits.\n\nWhy you need it: a single car accident with serious injuries can result in a $2–3 million judgment. Your auto liability coverage is typically $100,000–$300,000. The gap is your personal exposure.\n\nCost: typically $150–$350/year for $1 million in coverage. Extraordinarily low cost for the protection provided.\n\nWho especially needs it: parents of teenage drivers, dog owners, anyone with a pool or trampoline, high-net-worth individuals.\n\nRule: own umbrella insurance starting when your net worth exceeds $100,000–$200,000.',
      'Property and casualty insurance - the basics you must know 🏠\n\nHomeowners insurance: covers your home and personal property against damage and liability. Coverage should equal the cost to rebuild the home (not its market value). Review annually - many homeowners are underinsured.\n\nActual Cash Value vs. Replacement Cost Coverage:\n\nActual cash value pays what the item was worth at the time of loss (depreciated).\n\nReplacement cost coverage pays what it costs to replace with a new item. Always choose replacement cost coverage.\n\nRenters insurance: often overlooked but critical. Covers personal property and liability. Average cost: $15–30/month.\n\nAuto insurance: beyond required liability minimums, ensure you have Uninsured/Underinsured Motorist coverage (UM/UIM) - protects you when the at-fault driver has no insurance or insufficient insurance.',
      `Long-term care insurance - the retirement plan protector 🧓\n\nWhen to purchase: ideally in your mid-50s. Earlier: cheaper premiums but paying for coverage you won\'t need for 20+ years. Later: health issues may make you uninsurable.\n\nWhat to look for in an LTC policy:\n\nInflation protection: 3–5% compound inflation protection is essential - care costs roughly double every 15–20 years.\n\nElimination period: typically 90 days - the period you pay for care before insurance kicks in.\n\nBenefit period: minimum 3 years (the average LTC need).\n\nBenefit amount: daily benefit should cover 50–75% of current care costs in your area.\n\nAlternative: hybrid life/LTC policies. Pay a single premium for life insurance with an LTC rider. More predictable cost than traditional LTC policies.`,
      `Insurance review as retirement planning maintenance 🔄\n\nInsurance is not set-and-forget. A regular insurance review is essential retirement planning maintenance.\n\nAnnual insurance review checklist:\n\nLife insurance: do you still need it? Once children are independent and you have sufficient assets, term life may no longer be necessary.\n\nDisability insurance: are you earning more than when the policy was purchased? Update the benefit amount.\n\nHomeowners/renters: has your home\'s rebuild value increased? Are you adequately covered?\n\nAuto: as your car ages, is comprehensive/collision coverage still cost-effective?\n\nUmbrella: has your net worth grown beyond your coverage limit? Increase accordingly.\n\nLTC: if purchasing in your 50s, have premiums remained stable? Are benefits still adequate?\n\nThe insurance portfolio that served you at 35 will likely need updating at 45 and significant revision at 55.`,
    ],
    quiz: [
      { q: 'Why is term life insurance almost always recommended over whole life insurance?', options: ['Term insurance pays a higher death benefit', 'Term insurance provides pure death benefit at low cost - whole life bundles poor-return investments at dramatically higher premiums', 'Term insurance builds cash value that can be borrowed', 'Whole life insurance is only available to people over 50'], correct: 1 },
      { q: 'What is the \'own-occupation\' definition of disability and why is it the gold standard?', options: ['You own your disability policy as an individual rather than through an employer', 'The policy pays if you cannot perform YOUR specific occupation - not just any job - providing the strongest protection for skilled professionals', 'Coverage applies only in occupations with an ownership stake', 'Benefits are paid directly to your employer rather than to you'], correct: 1 },
      { q: 'What is the approximate annual cost of a $1 million umbrella insurance policy?', options: ['$1,000–$2,000', '$500–$800', '$150–$350', '$50–$100'], correct: 2 },
      { q: 'What is the difference between Actual Cash Value and Replacement Cost Coverage?', options: ['Actual Cash Value pays today\'s replacement cost; Replacement Cost pays the original purchase price', 'Actual Cash Value pays the depreciated value at time of loss; Replacement Cost pays what it costs to replace with a new equivalent item', 'They are identical - the terms are used interchangeably by insurers', 'Replacement Cost applies only to real property, not personal possessions'], correct: 1 },
      { q: 'What is the ideal age to purchase long-term care insurance and why?', options: ['Age 30 - the younger the cheaper', 'Age 65 - right when you need coverage', 'Mid-50s - premiums are still manageable and health issues that make coverage unavailable haven\'t yet developed for most people', 'Age 75 - when LTC needs are imminent'], correct: 2 },
    ],
  },
  {
    id: 8, title: 'Retirement Planning for Special Situations', icon: '🧭',
    content: [
      'Standard retirement planning advice assumes standard circumstances - but most people have situations that require specialized knowledge 🧭\n\nSelf-employment. Early retirement. Single-income households. Late starters. Cross-border retirement. Divorce. Blended families.\n\nThis lesson addresses the specific retirement planning challenges and strategies for situations where generic advice falls short.',
      'Self-employed retirement planning - higher limits, more responsibility 💼\n\nSelf-employed individuals have access to the most powerful retirement accounts available - but bear full responsibility for funding them.\n\nSEP-IRA: contribute up to 25% of net self-employment income, maximum $69,000 (2024). Simple to open. No Roth option. Best for: sole proprietors who want simplicity.\n\nSolo 401(k): employee contribution up to $23,000. Employer contribution up to 25% of compensation. Total: up to $69,000. Roth option available.\n\nDefined benefit pension for the self-employed: for very high earners (100k+/year), can allow contributions of $200,000+/year. Requires an actuary.\n\nSelf-employed retirement strategy: because no employer match exists, target 20–25% of gross income to retirement accounts.',
      'Early retirement (FIRE) - the specific financial mechanics ⚡\n\nFinancial Independence, Retire Early (FIRE) is the goal of achieving financial independence well before traditional retirement age.\n\nThe FIRE number: annual expenses × 25 (4% withdrawal rate). Annual expenses × 33 (3% withdrawal rate for 40+ year retirement).\n\nThe 72(t) rule: IRS Rule 72(t) (Substantially Equal Periodic Payments) allows penalty-free distributions before 59½ if you commit to taking equal payments for the longer of 5 years or until age 59½.\n\nThe Roth conversion ladder: retire early, do Roth conversions from traditional accounts each year, wait 5 years for each converted amount to become penalty-free, then withdraw as needed.\n\nACA healthcare subsidy optimization: early retirees often qualify for significant ACA premium subsidies by managing income below 400% of the federal poverty level.',
      `Retirement planning after divorce - rebuilding and restarting 💔\n\nDivorce is one of the most financially disruptive life events - often resetting retirement savings at an age where accumulation time is limited.\n\nQDRO (Qualified Domestic Relations Order): the legal mechanism for dividing 401(k), 403(b), and pension assets in divorce. A properly executed QDRO transfers the specified portion to the alternate payee\'s retirement account without triggering taxes or penalties.\n\nIRA division: IRAs are divided by \'transfer incident to divorce\' without tax consequences.\n\nSocial Security and divorce: if married for 10+ years, a divorced spouse can claim up to 50% of their ex-spouse\'s Social Security benefit without affecting the ex-spouse\'s benefit.\n\nPost-divorce retirement reboot: recalculate your retirement number, maximize catch-up contributions if over 50, and update all beneficiary designations immediately.`,
      'Retirement planning for late starters - catching up after 50 🏃\n\nStarting serious retirement saving at 50 feels daunting - but the math is more forgiving than people assume.\n\nCatch-up contributions:\n\n401(k): $7,500 additional (total: $30,500 in 2024).\n\nIRA: $1,000 additional (total: $8,000 in 2024).\n\nHSA: $1,000 additional (total: $5,150 individual in 2024).\n\nAt 50 with no savings: $30,500/year in maximum 401(k) contributions growing at 8% for 15 years = $880,000 by age 65. Plus IRA: additional $100,000+. Total potential: nearly $1 million from zero at 50.\n\nAdditional late-starter strategies: delay retirement (each additional year does triple duty), reduce retirement expenses, delay Social Security.',
      'Cross-border and international retirement planning 🌍\n\nAn increasing number of Americans retire abroad - lower cost of living, better weather, or family connections. International retirement creates significant planning complexity.\n\nTax obligations: the U.S. taxes citizens on worldwide income, regardless of where they live. Even as an expat retiree, you must continue filing U.S. tax returns.\n\nSocial Security abroad: Social Security can generally be received anywhere in the world, with some country-specific exceptions.\n\nMedicare abroad: Medicare does NOT cover healthcare outside the U.S. International health insurance is required.\n\nForeign account reporting: FBAR (FinCEN Form 114) and FATCA (Form 8938) require reporting of foreign financial accounts above certain thresholds. Penalties for non-compliance are severe.',
      `Retirement planning as a couple - optimizing the household 💑\n\nTwo-person households have unique retirement planning opportunities and challenges.\n\nSpousal IRA: a working spouse can contribute to an IRA for a non-working spouse - up to $7,000/year. This doubles the household\'s Roth IRA accumulation.\n\nMedicare coordination: spouses turn 65 at different times. Plan each spouse\'s Medicare enrollment separately.\n\nSurvivor income planning: when a spouse dies, household income typically drops by approximately 30–50% (one Social Security benefit eliminated, pension may reduce, but many fixed expenses remain). Plan explicitly for the survivor\'s financial security.\n\nSequence risk for couples: a couple with different health conditions may have significantly different life expectancies. Model the financial situation for each survivor scenario to ensure neither is left in financial distress.`,
    ],
    quiz: [
      { q: 'What is the maximum total contribution to a Solo 401(k) in 2024 for a self-employed individual?', options: ['$23,000', '$46,000', '$69,000', '$100,000'], correct: 2 },
      { q: 'What is the Roth conversion ladder strategy for early retirees?', options: ['Converting all traditional accounts to Roth immediately upon retirement', 'Converting annually from traditional accounts, then waiting 5 years per conversion for penalty-free access - building a staggered 5-year access schedule', 'Using Roth funds before age 59½ without any conversion necessary', 'Borrowing from a Roth 401(k) to fund early retirement expenses'], correct: 1 },
      { q: 'What is a QDRO and when is it required?', options: ['A government form for self-employed retirement contributions', 'A Qualified Domestic Relations Order - the legal mechanism for dividing workplace retirement accounts (401k, pension) in divorce without taxes or penalties', 'A quarterly distribution requirement for retirement accounts over $500,000', 'A court order allowing early Social Security claiming in divorce situations'], correct: 1 },
      { q: 'What does a late starter with no savings achieve by maximizing the $30,500 401(k) contribution limit from age 50 to 65 at 8% return?', options: ['About $250,000', 'About $500,000', 'About $880,000', 'About $1.5 million'], correct: 2 },
      { q: 'Can a divorced spouse claim Social Security benefits based on their ex-spouse\'s record?', options: ['Never - divorce permanently severs Social Security benefit connections', 'Only if the divorce was finalized after age 60', 'Yes - if married 10+ years, a divorced spouse can claim up to 50% of the ex-spouse\'s benefit without affecting the ex-spouse\'s benefit', 'Only if the ex-spouse has died'], correct: 2 },
    ],
  },
  {
    id: 9, title: 'Your Complete Retirement & Long-Term Plan', icon: '🗺️',
    content: [
      'You now have A+ mastery of every dimension of retirement and long-term planning 🗺️\n\nSocial Security optimization. Every retirement account type. Healthcare planning and Medicare. Withdrawal strategies. Estate planning fundamentals. Insurance protection. Special circumstances.\n\nThis final lesson assembles everything into one complete, actionable lifetime plan - from your actions this week to your final estate distribution.',
      `Your retirement number - calculate it now 🧮\n\nStep 1: Estimate your annual retirement spending. Use 70–80% of current income as a starting estimate, then adjust.\n\nStep 2: Subtract expected annual Social Security. Check ssa.gov/myaccount for your personalized estimate.\n\nStep 3: Subtract any expected pension income.\n\nStep 4: Divide the remaining annual need by 0.04 (or 0.035 for early retirees). This is your required portfolio.\n\nStep 5: Use a retirement calculator (Fidelity, Vanguard, or Bankrate offer excellent free tools) to determine whether your current savings rate and timeline will reach this number.\n\nStep 6: If there\'s a gap - adjust savings rate, target retirement date, or planned spending. Every year of delay and every additional contribution percentage materially changes the outcome.`,
      'Your immediate action checklist - this week 📋\n\nRetirement accounts:\n\n✓ Verify you are capturing 100% of employer 401(k) match.\n\n✓ If no Roth IRA: open one at Fidelity, Vanguard, or Schwab today. Set up automatic monthly contribution.\n\n✓ If eligible for HSA: open one, invest (not just save), stop only when Medicare eligible.\n\nSocial Security:\n\n✓ Create an account at ssa.gov/myaccount. Review your earnings history for errors. Note projected benefits at 62, FRA, and 70.\n\nEstate planning:\n\n✓ Verify beneficiary designations on ALL retirement accounts, life insurance, and bank accounts.\n\n✓ If you have minor children and no will: establish a will immediately.\n\nInsurance:\n\n✓ Verify you have adequate disability insurance coverage.\n\n✓ If net worth exceeds $100,000: get an umbrella insurance quote today.',
      'The decade-by-decade retirement planning roadmap 📅\n\nYour 20s:\n\nCapture full 401(k) match. Open Roth IRA. Build emergency fund. Start the habit. Target 10–15% savings rate.\n\nYour 30s:\n\nIncrease savings rate to 15–20%. Max HSA if eligible. Get disability insurance. Create basic will and beneficiary designations.\n\nYour 40s:\n\nMax all tax-advantaged accounts. Review asset allocation. Purchase LTC or hybrid policy. Update estate planning documents.\n\nYour 50s:\n\nCatch-up contributions. Social Security strategy analysis (opensocialsecurity.com). Healthcare retirement gap planning. Pay off all consumer debt.\n\nYour 60s:\n\nFinal savings push. Medicare enrollment planning. Social Security claiming decision. Transition portfolio toward decumulation. Finalize estate plan.',
      `The post-retirement annual review - sustaining the plan 🔄\n\nRetirement is not the end of financial planning - it is the beginning of a new financial phase.\n\nAnnual post-retirement review checklist:\n\nWithdrawal rate check: is your current withdrawal rate sustainable? If sequence risk has reduced the portfolio significantly, consider temporary spending reduction.\n\nAllocation review: does your stock/bond allocation still match your needs? Rebalance if significantly drifted.\n\nRMD planning: calculate next year\'s RMD for each traditional account. Ensure distributions are taken to avoid penalties.\n\nSocial Security tax minimization: review projected combined income.\n\nHealthcare cost update: review Medicare plan annually during open enrollment (Oct 15 – Dec 7).\n\nEstate plan review: update beneficiaries if any relationships have changed.`,
      'The compounding lifetime of retirement planning - what it produces 🌊\n\nRetirement planning is not a single decision - it is thousands of small decisions made consistently over 40+ years.\n\nThe investor who:\n\nCaptures every employer 401(k) match from age 22.\nMaxes their Roth IRA every year they are eligible.\nOptimizes Social Security claiming (delays to 70).\nMaintains appropriate asset allocation through market cycles.\nImplements the optimal withdrawal sequence in retirement.\nDoes basic estate planning to minimize probate and taxes.\n\nVs. the person who does none of these things - same income, same market returns.\n\nLifetime difference: $500,000–$1,000,000+ in additional retirement wealth from the cumulative effect of these decisions over a career.',
      'Your personal retirement planning summary - the one-page view 📌\n\nYour retirement plan, simplified to its essential commitments:\n\nSave: target 15–20% of gross income. Capture all employer match. Max Roth IRA annually. Max HSA if eligible.\n\nInvest: diversified low-cost index funds. Asset allocation appropriate for your timeline. Rebalance annually.\n\nProtect: adequate disability insurance. Life insurance while dependents need it. Umbrella policy. LTC plan in your 50s.\n\nPlan: Social Security strategy (opensocialsecurity.com). Medicare enrollment timing. Basic estate documents.\n\nReview: annual review of savings rate, allocation, insurance, and estate documents.\n\nAdjust: life changes require plan updates. Marriage, divorce, children, job changes, health changes - each triggers a review.\n\nThis one-page summary - applied consistently for 30–40 years - is all most people need to achieve genuine retirement security.',
    ],
    quiz: [
      { q: 'What is the formula to calculate your required retirement portfolio using the 4% rule?', options: ['Annual retirement spending × 10', 'Annual retirement spending ÷ 0.04 (or annual spending × 25)', 'Total lifetime income × 0.04', 'Monthly expenses × 12 × 30'], correct: 1 },
      { q: 'What is the most urgent estate planning need for someone with minor children and no will?', options: ['Establishing a revocable living trust', 'Creating a will immediately - to name a guardian for minor children and direct asset distribution', 'Purchasing a whole life insurance policy', 'Opening a 529 plan for each child'], correct: 1 },
      { q: 'During the annual post-retirement review, what Medicare review is most important and when is open enrollment?', options: ['Review your Medigap policy each March 1', 'Review Part D drug plan annually during Medicare open enrollment (October 15 – December 7) - formularies change and your current plan may no longer be optimal', 'Review Medicare Advantage every 5 years', 'Medicare plans are guaranteed to never change - no annual review needed'], correct: 1 },
      { q: 'What is the target savings rate range for the most robust retirement planning?', options: ['5–10% of gross income', '10–12% of gross income', '15–20% of gross income', '25–30% of gross income is required for any retirement security'], correct: 2 },
      { q: 'What is the cumulative lifetime financial difference between someone who optimizes retirement planning vs. someone with identical income who does not?', options: ['About $50,000–$100,000', 'About $200,000–$300,000', 'About $500,000–$1,000,000+', 'The difference is minimal - market returns dominate all other factors'], correct: 2 },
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

export default function RetirementPlanningSequentialPage() {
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
              <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 14, padding: 16, textAlign: 'center' }}>
                <div style={{ color: '#6b7280', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: .6, marginBottom: 6 }}>Current Hearts</div>
                <div style={{ color: '#065f46', fontSize: 24, fontWeight: 800 }}>{hearts}/{maxHearts}</div>
              </div>
              <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 14, padding: 16, textAlign: 'center' }}>
                <div style={{ color: '#6b7280', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: .6, marginBottom: 6 }}>Your Tokens</div>
                <div style={{ color: '#047857', fontSize: 24, fontWeight: 800 }}>🪙 {tokens}</div>
              </div>
            </div>
            <div style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 14, padding: 14, marginBottom: 18, textAlign: 'center', color: '#374151', fontWeight: 700 }}>1 Heart = 5 Tokens</div>
            {hearts >= maxHearts ? (
              <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 14, padding: 14, color: '#065f46', textAlign: 'center', fontWeight: 700, marginBottom: 18 }}>Your hearts are already full.</div>
            ) : (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(88px, 1fr))', gap: 10, marginBottom: 18 }}>
                  {Array.from({ length: heartsNeeded }, (_, i) => i + 1).map(qty => {
                    const disabled = tokens < qty * 5;
                    const selected = selectedHeartQty === qty;
                    return (
                      <button key={qty} onClick={() => !disabled && setSelectedHeartQty(qty)} disabled={disabled}
                        style={{ borderRadius: 12, padding: '12px 10px', border: selected ? '2px solid #065f46' : '1px solid #d1d5db', background: selected ? '#ecfdf5' : '#fff', color: disabled ? '#9ca3af' : '#111827', cursor: disabled ? 'not-allowed' : 'pointer', fontWeight: 700 }}>
                        <div>{qty} ❤️</div>
                        <div style={{ fontSize: 12, marginTop: 4 }}>{qty * 5} tokens</div>
                      </button>
                    );
                  })}
                </div>
                {tokens < 5 && <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 14, padding: 12, color: '#047857', textAlign: 'center', fontWeight: 600, marginBottom: 18 }}>Not enough tokens to buy hearts.</div>}
              </>
            )}
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setHeartShopOpen(false)} style={{ flex: 1, padding: '13px 0', background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: 12, fontWeight: 700, color: '#374151', cursor: 'pointer' }}>Cancel</button>
              <button onClick={() => buyHearts(selectedHeartQty)} disabled={hearts >= maxHearts || maxAffordableHearts <= 0}
                style={{ flex: 1.2, padding: '13px 0', background: hearts >= maxHearts || maxAffordableHearts <= 0 ? '#d1d5db' : 'linear-gradient(135deg,#059669,#34d399)', border: 'none', borderRadius: 12, fontWeight: 800, color: '#fff', cursor: hearts >= maxHearts || maxAffordableHearts <= 0 ? 'not-allowed' : 'pointer' }}>
                Buy {selectedHeartQty} Heart{selectedHeartQty > 1 ? 's' : ''} ({selectedHeartQty * 5} tokens)
              </button>
            </div>
          </div>
        </div>
      )}

      {view === 'slideshow' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#065f46 0%,#059669 100%)', zIndex: 200, display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 4, background: 'rgba(255,255,255,.2)' }}><div style={{ height: '100%', background: '#fff', width: `${((slideIdx + 1) / slides.length) * 100}%`, transition: 'width .3s' }} /></div>
          <button onClick={() => setView('overview')} style={{ position: 'absolute', top: 16, right: 20, background: 'rgba(255,255,255,.2)', border: 'none', color: '#fff', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', fontSize: 20, zIndex: 201 }}>×</button>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 40px', textAlign: 'center' }}>
            {slides[slideIdx].type === 'hook' && <div><div style={{ fontSize: 64, marginBottom: 24 }}>{slides[slideIdx].icon}</div><h1 style={{ color: '#fff', fontSize: 'clamp(1.5rem,4vw,2.5rem)', fontWeight: 700, marginBottom: 16 }}>{slides[slideIdx].title}</h1><p style={{ color: 'rgba(255,255,255,.85)', fontSize: '1.1rem' }}>Let's dive in! 🚀</p></div>}
            {slides[slideIdx].type === 'content' && <div style={{ maxWidth: 600 }}><p style={{ color: '#fff', fontSize: 'clamp(1.1rem,2.5vw,1.4rem)', lineHeight: 1.65, whiteSpace: 'pre-line', fontWeight: 500 }}>{slides[slideIdx].text}</p></div>}
            {slides[slideIdx].type === 'cta' && <div><div style={{ fontSize: 64, marginBottom: 24 }}>🧠</div><p style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 700, marginBottom: 24 }}>Ready to test what you learned?</p><button onClick={startQuiz} style={{ background: '#fff', color: '#065f46', border: 'none', borderRadius: 12, padding: '16px 48px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>Take the Quiz →</button></div>}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 24px 32px' }}>
            <button onClick={() => setSlideIdx(i => Math.max(0, i - 1))} disabled={slideIdx === 0} style={{ background: 'rgba(255,255,255,.2)', border: 'none', color: '#fff', borderRadius: 8, padding: '10px 20px', cursor: slideIdx === 0 ? 'not-allowed' : 'pointer', opacity: slideIdx === 0 ? 0.4 : 1, fontWeight: 600 }}>‹ Back</button>
            {slideIdx < slides.length - 1 && <button onClick={() => setSlideIdx(i => i + 1)} style={{ background: 'rgba(255,255,255,.25)', border: 'none', color: '#fff', borderRadius: 8, padding: '10px 20px', cursor: 'pointer', fontWeight: 600 }}>Next ›</button>}
          </div>
        </div>
      )}

      {view === 'quiz' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#064e3b 0%,#065f46 100%)', zIndex: 200, display: 'flex', flexDirection: 'column' }}>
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
            <button onClick={startQuiz} style={{ background: '#065f46', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>Retry</button>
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
            <div style={{ background: 'linear-gradient(135deg,#ecfdf5,#a7f3d0)', border: '1px solid #6ee7b7', borderRadius: 12, padding: 14, marginBottom: 14, textAlign: 'center' }}>
              <p style={{ fontWeight: 700, color: '#065f46', fontSize: 15 }}>🪙 Earn up to <strong>{mastery.maxReward} coins</strong> for skipping ahead!</p>
              <p style={{ fontSize: 12, color: '#047857', marginTop: 3 }}>{mastery.questions.length} questions · need {Math.round(MASTERY_PASS_PCT * 100)}%+ to pass</p>
            </div>
            <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 12, padding: 12, marginBottom: 24 }}>
              <p style={{ color: '#065f46', fontSize: 13, fontWeight: 600 }}>⚠️ Wrong answers cost hearts. This is a high-stakes check.</p>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setMastery(null)} style={{ flex: 1, padding: '13px 0', background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: 10, fontWeight: 600, cursor: 'pointer', color: '#374151', fontSize: 14 }}>Not Right Now</button>
              <button onClick={startMasteryQuiz} style={{ flex: 1.4, padding: '13px 0', background: 'linear-gradient(135deg,#065f46,#059669)', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer', color: '#fff', fontSize: 14 }}>Start Mastery Check →</button>
            </div>
          </div>
        </div>
      )}

      {mastery?.phase === 'quiz' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#064e3b 0%,#065f46 100%)', zIndex: 300, display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 4, background: 'rgba(255,255,255,.15)' }}><div style={{ height: '100%', background: '#6ee7b7', width: `${((mastery.qIdx + 1) / mastery.questions.length) * 100}%`, transition: 'width .3s' }} /></div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button onClick={() => setMastery(null)} style={{ background: 'rgba(255,255,255,.15)', border: 'none', color: '#fff', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', fontSize: 18 }}>×</button>
              <span style={{ background: 'rgba(110,231,183,.25)', borderRadius: 20, padding: '5px 14px', color: '#6ee7b7', fontSize: 13, fontWeight: 700 }}>🚀 MASTERY CHECK</span>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <span style={{ background: 'rgba(255,255,255,.15)', borderRadius: 20, padding: '6px 14px', color: '#fff', fontWeight: 700 }}>🪙 {tokens}</span>
              <span style={{ background: 'rgba(255,255,255,.15)', borderRadius: 20, padding: '6px 14px', color: '#fff', fontWeight: 700 }}>❤️ {hearts}</span>
            </div>
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px 24px' }}>
            <div style={{ maxWidth: 700, width: '100%' }}>
              <p style={{ color: 'rgba(110,231,183,.8)', fontSize: '0.82rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>From: {mastery.questions[mastery.qIdx]?.fromTitle}</p>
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
        <div style={{ position: 'fixed', inset: 0, background: mastery.passed ? 'linear-gradient(180deg,#14532d,#166534)' : 'linear-gradient(180deg,#064e3b,#065f46)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ maxWidth: 480, width: '100%', textAlign: 'center' }}>
            <div style={{ fontSize: 80, marginBottom: 16 }}>{mastery.passed ? '🎉' : '😔'}</div>
            <h2 style={{ color: '#fff', fontSize: '1.9rem', fontWeight: 800, marginBottom: 8 }}>{mastery.passed ? 'Mastery Achieved!' : 'Not Quite There'}</h2>
            <p style={{ color: 'rgba(255,255,255,.85)', fontSize: '1.1rem', marginBottom: 6 }}>{mastery.score}/{mastery.questions.length} correct ({mastery.pct}%)</p>
            {mastery.passed ? (
              <>
                <p style={{ color: 'rgba(255,255,255,.8)', marginBottom: 8 }}>You skipped <strong>{mastery.jumpDistance} {mastery.jumpDistance === 1 ? 'section' : 'sections'}</strong> ahead!</p>
                <div style={{ background: 'rgba(255,255,255,.15)', borderRadius: 14, padding: '14px 24px', marginBottom: 28, display: 'inline-block' }}>
                  <p style={{ color: '#6ee7b7', fontWeight: 800, fontSize: '1.3rem' }}>🪙 +{mastery.coinsEarned} coins earned!</p>
                </div>
              </>
            ) : (
              <p style={{ color: 'rgba(255,255,255,.8)', marginBottom: 28 }}>Need {Math.round(MASTERY_PASS_PCT * 100)}%+ to skip ahead. Keep studying and try again!</p>
            )}
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              {!mastery.passed && <button onClick={() => { const q = generateMasteryQuestions(mastery.progressIdx, mastery.targetIdx); setMastery(m => ({ ...m, phase: 'quiz', questions: q, qIdx: 0, selectedAnswer: null, score: 0, done: false })); }} style={{ background: 'rgba(255,255,255,.2)', border: '2px solid rgba(255,255,255,.4)', color: '#fff', borderRadius: 10, padding: '12px 24px', fontWeight: 600, cursor: 'pointer' }}>Try Again</button>}
              <button onClick={closeMastery} style={{ background: '#fff', color: mastery.passed ? '#166534' : '#065f46', border: 'none', borderRadius: 10, padding: '12px 28px', fontWeight: 700, cursor: 'pointer' }}>{mastery.passed ? `Go to ${LESSONS[mastery.targetIdx]?.title} →` : 'Back to Course'}</button>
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
          <button onClick={openHeartShop} style={{ width: '100%', background: 'linear-gradient(135deg,#f87171,#ef4444)', borderRadius: 10, padding: 14, marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, border: 'none', cursor: hearts < maxHearts ? 'pointer' : 'default' }}>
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
                style={{ display: 'flex', alignItems: 'center', padding: '12px 16px', marginBottom: 8, borderRadius: 8, cursor: 'pointer', transition: 'all .2s', background: isActive ? '#065f46' : st === 'completed' ? '#ecfdf5' : '#f9fafb', border: `1px solid ${isActive ? '#065f46' : st === 'completed' ? '#a7f3d0' : 'transparent'}`, opacity: st === 'locked' && !isSkippable ? 0.45 : 1, color: isActive ? '#fff' : '#374151' }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', flexShrink: 0, marginRight: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, background: isActive ? 'rgba(255,255,255,.25)' : st === 'completed' ? '#059669' : isSkippable ? '#ecfdf5' : '#e5e7eb', color: isActive ? '#fff' : st === 'completed' ? '#fff' : isSkippable ? '#065f46' : '#6b7280' }}>
                  {st === 'completed' ? '✓' : isSkippable ? '🚀' : st === 'locked' ? '🔒' : idx + 1}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: 14, lineHeight: 1.3 }}>{l.title}</p>
                  {isSkippable && <p style={{ margin: '2px 0 0', fontSize: 11, color: '#065f46', fontWeight: 600 }}>Tap to skip ahead</p>}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ background: '#fff', borderRadius: 12, padding: 40, boxShadow: '0 2px 8px rgba(0,0,0,.08)', border: '1px solid #e5e7eb', overflowY: 'auto' }}>
          <div style={{ height: 6, background: '#f3f4f6', borderRadius: 3, marginBottom: 32, overflow: 'hidden' }}>
            <div style={{ height: '100%', background: '#065f46', width: `${(completedLessons.size / LESSONS.length) * 100}%`, transition: 'width .4s', borderRadius: 3 }} />
          </div>
          <div style={{ animation: 'fadeIn .4s ease' }}>
            <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 8 }}>Retirement & Long-Term Planning → {lesson.title}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
              <span style={{ fontSize: 40 }}>{lesson.icon}</span>
              <h1 style={{ margin: 0, fontSize: 'clamp(1.4rem,3vw,2rem)', fontWeight: 700, color: '#111827' }}>{lesson.title}</h1>
            </div>
            <div style={{ background: '#f9fafb', borderRadius: 10, border: '1px solid #e5e7eb', padding: 24, marginBottom: 28 }}>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: '#111827', marginBottom: 12 }}>What you'll learn:</h3>
              {lesson.content.map((para, i) => <p key={i} style={{ color: '#374151', fontSize: 15, lineHeight: 1.6, marginBottom: 10, whiteSpace: 'pre-line' }}>{para}</p>)}
            </div>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <button onClick={startSlideshow} style={{ background: '#065f46', color: '#fff', border: 'none', borderRadius: 8, padding: '13px 28px', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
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
