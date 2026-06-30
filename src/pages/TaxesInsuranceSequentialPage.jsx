import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashTopbar from '../components/layout/DashTopbar.jsx';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';

const STORAGE_KEY = 'taxesInsuranceState';
const PAGE_KEY = 'pf-taxes-insurance';
const MAX_HEARTS = 5;
const COIN_PER_CORRECT = 5;
const SKIP_COIN_PER_LESSON = 30;
const MASTERY_PASS_PCT = 0.6;

const LESSONS = [
  {
    id: 1, title: 'Understanding the U.S. Tax System', icon: '📊',
    content: [
      "Taxes are the single largest expense in most Americans' financial lives - yet the majority of people have only a surface-level understanding of how the system actually works 📊\n\nThis ignorance is expensive: the IRS estimates that Americans overpay their taxes by billions annually - not because of fraud, but because of missed deductions, wrong filing status, and misunderstood rules.\n\nThis lesson gives you complete mastery of the U.S. tax system architecture.",
      "The federal income tax structure - progressive brackets 📈\n\nThe U.S. federal income tax is progressive: higher income is taxed at higher rates. But a critical misconception causes many people to misunderstand how this works.\n\nCommon misconception: 'If I earn $50,000 I'm in the 22% bracket, so I pay 22% on all $50,000.'\n\nReality: You pay 10% on the first $11,600, 12% on income from $11,601–$47,150, and 22% only on income from $47,151–$100,525 (2024 single filer rates).\n\nThe 22% bracket means your next dollar is taxed at 22% - not that all your income is taxed at 22%.\n\nYour effective tax rate (actual taxes ÷ total income) is always lower than your marginal rate (rate on the last dollar earned).",
      "The 2024 federal tax brackets - single and married filing jointly 🔢\n\nSingle filers:\n\n10%: $0–$11,600\n12%: $11,601–$47,150\n22%: $47,151–$100,525\n24%: $100,526–$191,950\n32%: $191,951–$243,725\n35%: $243,726–$609,350\n37%: Above $609,350\n\nMarried Filing Jointly (MFJ):\n\n10%: $0–$23,200\n12%: $23,201–$94,300\n22%: $94,301–$201,050\n24%: $201,051–$383,900\n32%: $383,901–$487,450\n35%: $487,451–$731,200\n37%: Above $731,200\n\nThe marriage bonus/penalty: for couples with similar incomes, MFJ filing can push combined income into higher brackets (marriage penalty). For couples with very different incomes, MFJ typically saves taxes (marriage bonus).",
      "Gross income, AGI, and taxable income - the three critical numbers 🔍\n\nGross income: all income from all sources - wages, self-employment, interest, dividends, rental income, capital gains, and more.\n\nAdjusted Gross Income (AGI): gross income minus 'above-the-line' deductions. These deductions reduce AGI regardless of whether you itemize: student loan interest (up to $2,500), IRA contributions (if deductible), HSA contributions, self-employment tax and health insurance, alimony (pre-2019 agreements), educator expenses.\n\nAGI matters because it is the basis for many phase-outs and limitations - Roth IRA eligibility, medical expense deduction threshold, education credits, and more.\n\nTaxable income: AGI minus either the standard deduction or itemized deductions.\n\nStandard deduction (2024): $14,600 (single), $29,200 (MFJ), $21,900 (head of household).\n\nTaxable income is what you actually pay taxes on - not your gross income.",
      "Filing status - the most impactful choice many people overlook 📋\n\nFive filing statuses exist, and choosing the right one significantly impacts your tax liability:\n\nSingle: unmarried with no qualifying dependents.\n\nMarried Filing Jointly (MFJ): married couples filing combined return. Lower rates and higher standard deduction. Usually optimal for married couples.\n\nMarried Filing Separately (MFS): married couples filing separate returns. Higher rates. Often results in more total taxes. Occasionally beneficial for specific situations (income-driven student loan repayment, liability isolation).\n\nHead of Household (HOH): unmarried with a qualifying dependent. Better rates and higher standard deduction than single. Requires paying more than half of household costs for a qualifying person.\n\nQualifying Surviving Spouse: widowed in the past 2 years with a dependent child. MFJ rates for 2 years after spouse's death - significant tax advantage during difficult transition period.",
      "FICA taxes - the paycheck taxes most people ignore 💼\n\nBeyond federal income tax, two additional taxes are taken from every paycheck:\n\nSocial Security tax: 6.2% on wages up to $168,600 (2024 wage base). Employer also pays 6.2%. Self-employed pay both halves: 12.4%.\n\nMedicare tax: 1.45% on all wages. Employer also pays 1.45%. Self-employed pay both halves: 2.9%. Additional Medicare tax: 0.9% on wages above $200,000 (single) / $250,000 (MFJ).\n\nSelf-employment tax reality: self-employed individuals pay both employer and employee FICA - 15.3% on net self-employment income up to the Social Security wage base, plus 2.9% above it. The self-employment tax deduction: half of self-employment tax is deductible as an above-the-line deduction, partially offsetting this burden.\n\nState income taxes: 43 states impose income tax. Rates range from 1% (flat) to over 13% (California). No-income-tax states: Alaska, Florida, Nevada, New Hampshire (on wages), South Dakota, Tennessee (on wages), Texas, Washington, Wyoming.",
    ],
    quiz: [
      { q: 'If a single filer earns $60,000 in 2024, what tax rate applies to income between $47,151 and $60,000?', options: ['12% - the bracket below', '22% - only income above $47,150 is taxed at this rate', '22% applies to all $60,000 in income', '24% - they have crossed into the next bracket'], correct: 1 },
      { q: 'What is the difference between your marginal tax rate and your effective tax rate?', options: ['They are identical - the U.S. uses a flat tax system', 'Marginal rate is the rate on your last dollar; effective rate is actual taxes divided by total income - always lower than marginal', 'Effective rate applies to investment income; marginal rate applies to wages', 'Marginal rate is used for federal taxes; effective rate is used for state taxes'], correct: 1 },
      { q: 'What is AGI and why does it matter beyond tax calculation?', options: ['AGI equals your taxable income after all deductions', 'AGI is gross income minus above-the-line deductions - it determines eligibility for Roth IRA, education credits, medical deductions, and other phase-outs', 'AGI is only relevant for self-employed individuals', 'AGI is your total gross income before any deductions'], correct: 1 },
      { q: 'What is the self-employment tax rate on net self-employment income, and what deduction partially offsets it?', options: ['6.2% - offset by the standard deduction', '15.3% - offset by deducting half of self-employment tax as an above-the-line deduction', '12.4% - offset by the Social Security wage base limit', '7.65% - offset by employer contributions'], correct: 1 },
      { q: 'What is the 2024 standard deduction for a married couple filing jointly?', options: ['$14,600', '$21,900', '$29,200', '$32,000'], correct: 2 },
    ],
  },
  {
    id: 2, title: 'Tax Deductions and Credits - Reducing What You Owe', icon: '💰',
    content: [
      "Tax deductions and credits are the primary tools for legally reducing your tax bill - and they are dramatically underused 💰\n\nThe difference between a deduction and a credit is fundamental and commonly confused.\n\nA deduction reduces your taxable income. A credit reduces your taxes directly, dollar-for-dollar.\n\nA $1,000 deduction saves you $220 if you're in the 22% bracket. A $1,000 credit saves you exactly $1,000. Credits are always more valuable.",
      "The standard deduction vs. itemizing - the first key decision 📋\n\nEvery taxpayer chooses between the standard deduction and itemizing deductions - you take whichever is larger.\n\nStandard deduction (2024): $14,600 single, $29,200 MFJ, $21,900 HOH. Take this if your itemized deductions total less.\n\nItemized deductions include:\n\nMortgage interest: deductible on the first $750,000 of mortgage debt (post-2017 loans).\n\nState and local taxes (SALT): capped at $10,000/year (combined property + income or sales tax).\n\nCharitable contributions: cash gifts up to 60% of AGI; non-cash gifts up to 50%.\n\nMedical expenses: only the amount exceeding 7.5% of AGI. Very few people meet this threshold.\n\nCasualty losses: only from federally declared disasters.\n\nSince the 2017 Tax Cuts and Jobs Act nearly doubled the standard deduction, only about 11% of taxpayers now itemize.",
      "Above-the-line deductions - the most valuable deductions 🌟\n\nAbove-the-line deductions reduce your AGI regardless of whether you take the standard deduction or itemize. Everyone can use these.\n\nRetirement contributions:\n\nTraditional IRA: up to $7,000/year ($8,000 if 50+) if eligible.\n\nSEP-IRA/Solo 401(k): up to $69,000 for self-employed - the most powerful deduction available.\n\n401(k) contributions: reduce taxable income by up to $23,000/year ($30,500 if 50+).\n\nHSA contributions: up to $4,150 individual / $8,300 family - triple tax advantage.\n\nStudent loan interest: up to $2,500, phases out above $80,000 AGI (single) / $165,000 (MFJ).\n\nSelf-employed health insurance: 100% of premiums deductible as above-the-line.\n\nEducator expenses: up to $300 for classroom supply purchases by K-12 teachers.\n\nThese deductions are available to everyone - they stack on top of the standard deduction.",
      "Tax credits - dollar-for-dollar tax reduction 🎯\n\nChild Tax Credit: $2,000 per qualifying child under 17. Partially refundable (up to $1,700 in 2024). Phases out above $200,000 AGI (single) / $400,000 (MFJ).\n\nEarned Income Tax Credit (EITC): refundable credit for low-to-moderate income workers. Maximum: $7,830 for 3+ children (2024). One of the largest anti-poverty tools in the tax code. Frequently unclaimed - verify eligibility at irs.gov/eitc.\n\nChild and Dependent Care Credit: 20–35% of childcare expenses (up to $3,000 for one child, $6,000 for two+). For childcare enabling you to work.\n\nAmerican Opportunity Tax Credit (AOTC): up to $2,500/year for first 4 years of college. 40% refundable. Phase-out begins at $80,000 AGI (single).\n\nLifetime Learning Credit: up to $2,000/year for any post-secondary education or job skills. Not refundable. Phase-out at $80,000 AGI (single).\n\nSaver's Credit: up to $1,000 (single) / $2,000 (MFJ) credit for contributions to retirement accounts. Available at lower income levels only.",
      "Business deductions for self-employed and side gig workers 💼\n\nSelf-employed individuals and gig workers can deduct legitimate business expenses - significantly reducing taxable income.\n\nHome office deduction: if you use part of your home exclusively and regularly for business, you can deduct a proportional share of housing costs. Simplified method: $5 per square foot up to 300 sq ft ($1,500 maximum). Regular method: actual expenses × (office sq ft ÷ total sq ft).\n\nVehicle expenses: business miles at $0.67/mile (2024) OR actual expenses × business use percentage. Must keep mileage log.\n\nHealth insurance premiums: 100% deductible above-the-line for self-employed individuals.\n\nEquipment and software: Section 179 allows immediate deduction of business equipment up to $1,160,000 (2024). Bonus depreciation: 60% first-year deduction on qualified property (2024).\n\nBusiness meals: 50% of the cost of business meals with clients or employees.\n\nProfessional development: courses, books, subscriptions, and conferences directly related to your business.",
      "The Qualified Business Income (QBI) deduction - the self-employed tax break 🏢\n\nThe QBI deduction (Section 199A), created by the 2017 Tax Cuts and Jobs Act, allows pass-through business owners (sole proprietors, partnerships, S-corps) to deduct up to 20% of qualified business income from their taxable income.\n\nExample: $100,000 in self-employment income → $20,000 QBI deduction → only $80,000 subject to income tax (though full $100,000 subject to self-employment tax).\n\nIncome thresholds (2024): the full deduction is available below $191,950 (single) / $383,900 (MFJ). Above these thresholds, limitations apply for 'specified service trades or businesses' (SSTB) - attorneys, doctors, consultants, financial advisors.\n\nW-2 wage limitation: above the thresholds, the deduction is limited to the greater of 50% of W-2 wages paid OR 25% of W-2 wages + 2.5% of qualified property.\n\nSunset: like many 2017 TCJA provisions, QBI is set to expire after 2025 unless Congress renews it.",
      "Tax-loss harvesting and investment tax strategies 📉\n\nTax-loss harvesting: selling investments at a loss to offset capital gains - reducing your tax bill.\n\nHow it works: sell Fund A at a $5,000 loss. Immediately buy Fund B (similar but not identical to avoid wash-sale rule). Your portfolio exposure is maintained. Your $5,000 loss offsets $5,000 in capital gains, or if no gains, offsets up to $3,000 of ordinary income this year with the rest carried forward.\n\nLong-term vs. short-term capital gains: assets held 12+ months → taxed at 0%, 15%, or 20% (preferential rates). Assets held <12 months → taxed as ordinary income (up to 37%). Simply holding an investment one more day can change tax treatment dramatically.\n\nQualified Dividends: dividends from U.S. corporations and qualified foreign corporations taxed at long-term capital gains rates. Non-qualified dividends taxed as ordinary income.\n\nNet Investment Income Tax (NIIT): additional 3.8% tax on investment income for high earners - single above $200,000, MFJ above $250,000. Applies to capital gains, dividends, rental income, and interest.",
    ],
    quiz: [
      { q: 'What is the fundamental difference between a tax deduction and a tax credit?', options: ['Deductions apply to investment income; credits apply to earned income', 'A deduction reduces taxable income (saving you a percentage of its value); a credit reduces taxes owed dollar-for-dollar', 'Credits are only available to low-income taxpayers; deductions are for everyone', 'They are functionally identical - both reduce taxes by the same amount'], correct: 1 },
      { q: 'Why do above-the-line deductions provide more universal value than itemized deductions?', options: ['They offer larger dollar amounts than itemized deductions', 'They reduce AGI regardless of whether you take the standard deduction - available to everyone, stacking on top of the standard deduction', 'They apply only to investment income, which most people have', 'The IRS automatically applies them without requiring documentation'], correct: 1 },
      { q: 'What is the SALT deduction cap and what does it limit?', options: ['A $5,000 cap on sales tax deductions only', 'A $10,000/year cap on combined state and local income/sales tax plus property tax deductions', 'A $15,000 cap on state income tax deductions for high earners', 'SALT deductions are unlimited - there is no cap'], correct: 1 },
      { q: 'What is the QBI deduction and who benefits most from it?', options: ['A deduction for qualified bond investments - available to all investors', 'A deduction allowing pass-through business owners to deduct up to 20% of qualified business income - primarily benefiting sole proprietors and small business owners', 'A deduction for qualified IRA contributions above the standard limit', 'A business deduction available only to corporations'], correct: 1 },
      { q: 'What is the wash-sale rule and when does it apply?', options: ['A rule requiring you to wait 30 days after selling a loss position before buying any investment', "A rule prohibiting repurchase of 'substantially identical' securities within 30 days before or after a loss sale - disallowing the tax loss if violated", 'A rule that washes away capital gains taxes after holding an investment 5 years', 'A wash sale occurs when you sell at a gain less than 30 days after purchase'], correct: 1 },
    ],
  },
  {
    id: 3, title: 'Tax Planning Strategies - Keeping More of What You Earn', icon: '🎯',
    content: [
      "Tax planning is not about tax evasion - it is about legally arranging your financial affairs to minimize taxes within the law 🎯\n\nThe difference between reactive tax filing and proactive tax planning can be worth $5,000–$50,000+ per year depending on your income and situation.\n\nThis lesson covers the strategies that compound most powerfully over a lifetime.",
      "Tax bracket management - filling the bracket strategically 📊\n\nTax bracket management means deliberately timing income and deductions to minimize taxes across years - not just within a single year.\n\nAccelerating deductions into high-income years: if you expect higher income this year than next, accelerate deductible expenses. Prepay January mortgage payment in December. Make January's charitable donation in December. Frontload retirement contributions.\n\nDeferring income into lower-income years: delay bonus until January. Defer business income to next year. Delay Roth conversions to years with lower other income.\n\nBunching deductions for itemizers: if your itemized deductions hover near the standard deduction threshold, alternate years of 'bunching' deductions. Example: make two years of charitable donations in one year (bunched year → itemize), zero donations next year (standard deduction). Net result: higher total deductions over two years.",
      "Roth vs. traditional - the lifetime tax minimization decision 🔄\n\nThe Roth vs. traditional decision is fundamentally a bet on your future tax rate:\n\nChoose traditional (pre-tax) when:\n\nYour current marginal rate is high (32%+). You expect significantly lower income in retirement. You need to reduce taxable income now for cash flow reasons.\n\nChoose Roth when:\n\nYour current marginal rate is relatively low (22% or below). You expect higher income/rates in retirement. You want tax-free income in retirement for Social Security optimization. You want maximum tax flexibility.\n\nThe often-missed strategy: tax diversification. Accumulate both traditional and Roth assets. In retirement, having both allows you to draw from traditional in low-income years and Roth in high-income years - strategically controlling your effective tax rate each year.\n\nThe Roth conversion window: the gap between retirement and Social Security/RMD onset is often the lowest-income period of your adult life. Convert traditional IRA funds to Roth up to the top of your target bracket during this window.",
      "Charitable giving strategies - maximizing impact and tax benefit 🎗️\n\nDonor Advised Fund (DAF): contribute cash or appreciated assets to a DAF. Receive the full charitable deduction in the year of contribution. Direct grants to charities over multiple years.\n\nBunching strategy with a DAF: contribute 2–5 years of charitable giving into the DAF in one year → itemize that year (exceeding standard deduction) → take standard deduction in other years. Net result: higher total tax benefit than giving the same amount annually.\n\nDonating appreciated securities: instead of donating cash, donate appreciated stock or mutual fund shares directly to charity. You avoid paying capital gains tax on the appreciation. The charity receives the full value. You deduct the full fair market value.\n\nExample: $10,000 in stock with $7,000 in long-term gains. Selling and donating cash: owe ~$1,050 in capital gains tax, deduct $10,000. Donating stock directly: zero capital gains tax, deduct $10,000. Tax savings: $1,050.\n\nQualified Charitable Distribution (QCD): if 70½ or older, directly transfer up to $105,000/year from an IRA to charity. Counts toward RMD. Excluded from income entirely - better than a deduction for many retirees.",
      "Small business and self-employment tax strategies 💼\n\nRetirement account contributions: the most powerful tax deduction for the self-employed. A $69,000 SEP-IRA or Solo 401(k) contribution at a 35% combined federal + state rate saves $24,150 in taxes immediately.\n\nS-Corporation election: self-employed individuals above approximately $40,000 in net profit may benefit from S-Corp election. The owner pays themselves a 'reasonable salary' (subject to payroll taxes), then takes remaining profit as distributions (not subject to payroll tax). Potential savings: 15.3% FICA on the distribution portion.\n\nExample: $120,000 in self-employment income. As sole proprietor: $120,000 × 15.3% FICA = $18,360. As S-Corp with $70,000 salary: $70,000 × 15.3% = $10,710 FICA. $50,000 distribution: no FICA. Annual savings: ~$7,650. S-Corp administration costs: $1,000–$2,000/year. Net benefit: $5,000–$6,000/year.",
      "The tax implications of major life events 📅\n\nMarriage: your tax situation changes completely - review withholding immediately. The marriage penalty can be significant for dual-income couples with similar earnings. Update W-4 at work.\n\nHaving children: Child Tax Credit ($2,000/child), Child and Dependent Care Credit, dependent care FSA ($5,000/year pre-tax), and potential Head of Household filing status all reduce taxes.\n\nBuying a home: mortgage interest deduction (if itemizing), property tax deduction (within SALT cap), and the eventual home sale exclusion ($250,000/$500,000 in capital gains excluded if primary residence for 2 of last 5 years).\n\nInheritance: inherited assets in taxable accounts receive a step-up in basis - no capital gains taxes on appreciation during the deceased's lifetime. Inherited IRAs: beneficiaries must empty inherited IRAs within 10 years (for non-spouse beneficiaries post-SECURE Act) - plan distributions to minimize tax impact.\n\nJob loss: unemployment benefits are taxable income. COBRA premiums may be partially deductible (if itemizing). Roth conversion opportunity - low-income year is ideal for converting traditional IRA funds at lower rates.",
      "Tax filing mechanics - doing it right 📋\n\nFiling deadlines: April 15 for most individuals. October 15 with extension (but extension to file ≠ extension to pay - taxes owed are due April 15 regardless).\n\nEstimated taxes: if you have significant non-wage income (self-employment, investments, rental), you must pay quarterly estimated taxes. Due dates: April 15, June 17, September 16, January 15. Underpayment penalty: IRS charges interest on underpaid estimated taxes - currently 8% (2024).\n\nSafe harbor rules to avoid underpayment penalties:\n\nPay 100% of prior year's tax liability (110% if prior year AGI exceeded $150,000).\n\nOR pay 90% of current year's actual tax liability.\n\nFree filing options: IRS Free File for AGI below $79,000. VITA (Volunteer Income Tax Assistance) for AGI below $67,000. Direct File: IRS's new direct filing tool for simple returns in participating states.",
    ],
    quiz: [
      { q: "What is the 'bunching' deduction strategy and when is it most effective?", options: ['Contributing to multiple retirement accounts in a single year', 'Concentrating two or more years of deductible expenses into one year to exceed the standard deduction - then taking the standard deduction in other years', 'Filing taxes early each year to avoid penalties', 'Maximizing charitable donations in years when stock prices are highest'], correct: 1 },
      { q: 'Why is donating appreciated securities to charity better than donating cash?', options: ['Charities receive more value from securities than from cash', 'You avoid paying capital gains tax on the appreciation while still deducting the full market value - saving both the capital gains tax and getting the deduction', 'The IRS provides a double deduction for security donations', 'Donated securities are deductible at 150% of their market value'], correct: 1 },
      { q: 'What is a Qualified Charitable Distribution (QCD) and what makes it superior to a regular charitable deduction for retirees?', options: ['A donation made from a brokerage account - superior because there are no limits', 'Direct IRA-to-charity transfer (up to $105,000) for those 70½+ that counts toward RMD and is excluded from income entirely - better than a deduction for retirees whose Social Security would be taxed on higher income', 'A government matching program for charitable donations', 'A deduction available only for donations to federally recognized disaster relief funds'], correct: 1 },
      { q: 'What is the S-Corporation FICA tax saving strategy for self-employed individuals?', options: ['S-Corps pay no FICA taxes on any income', "S-Corp owners pay a reasonable salary (subject to FICA) then take remaining profit as distributions (not subject to FICA) - saving 15.3% on the distribution portion", 'S-Corps can defer all FICA payments until dissolution', 'S-Corp election reduces the FICA rate from 15.3% to 7.65%'], correct: 1 },
      { q: 'What is the safe harbor rule to avoid underpayment penalties on estimated taxes?', options: ["Pay at least 50% of the prior year's tax by January 15", "Pay 100% of prior year's tax liability (or 110% if prior year AGI exceeded $150,000) OR 90% of current year's actual liability", 'File your return by April 1 to guarantee penalty-free status', 'Underpayment penalties only apply if you owe more than $5,000'], correct: 1 },
    ],
  },
  {
    id: 4, title: 'Health Insurance - Understanding and Optimizing Your Coverage', icon: '🏥',
    content: [
      "Health insurance is the most important insurance most people carry - and the most confusing 🏥\n\nA misunderstood plan, wrong coverage choice, or missed enrollment window can cost thousands of dollars in unexpected medical bills.\n\nThis lesson gives you complete health insurance literacy: from the mechanics of how plans work to strategies for minimizing your total healthcare cost.",
      "Health insurance plan types - the alphabet soup explained 📋\n\nHMO (Health Maintenance Organization): requires selecting a primary care physician (PCP) who coordinates your care. Referrals needed for specialists. Must use in-network providers (except emergencies). Lower premiums. Less flexibility.\n\nPPO (Preferred Provider Organization): see any doctor in or out of network without referral. Higher premiums. More flexibility. Out-of-network costs are higher but covered.\n\nEPO (Exclusive Provider Organization): use only in-network providers (except emergencies). No referrals needed. Middle ground between HMO and PPO on cost.\n\nHDHP (High-Deductible Health Plan): higher deductible ($1,600+ individual, $3,200+ family in 2024), lower premiums, and HSA eligibility. Best for: healthy individuals who rarely use medical care and want to build HSA assets for future healthcare costs.\n\nThe plan selection trade-off: lower premium = higher out-of-pocket risk when you need care. The right plan depends on your expected healthcare utilization and financial ability to absorb high deductibles.",
      "Key health insurance terms - the vocabulary you must know 💡\n\nPremium: the monthly cost to maintain coverage - paid regardless of whether you use any healthcare.\n\nDeductible: the amount you pay out-of-pocket before insurance begins paying. Example: $3,000 deductible - you pay the first $3,000 of medical bills each year.\n\nCopay: a fixed amount you pay per visit or service after the deductible (or sometimes before). $25 copay for a doctor visit.\n\nCoinsurance: your percentage share of costs after the deductible. 20% coinsurance: you pay 20%, insurance pays 80%.\n\nOut-of-pocket maximum: the maximum you pay in a year. After reaching this, insurance covers 100% of in-network costs for the rest of the year. 2024 limits: $9,450 individual, $18,900 family.\n\nIn-network vs. out-of-network: in-network providers have negotiated rates with your insurer. Out-of-network providers may not - and balance billing can leave you with enormous unexpected costs.\n\nFormulary: the list of drugs covered by your plan. Before enrolling, verify your specific medications are covered and at what tier.",
      "The HSA strategy - maximizing health insurance tax benefits 🏦\n\nThe Health Savings Account works only with HDHPs - but when available, the HSA strategy is one of the most powerful financial tools available.\n\n2024 HSA limits: $4,150 individual, $8,300 family, $1,000 catch-up at age 55+.\n\nThe triple tax advantage: contributions are pre-tax (or deductible), growth is tax-free, qualified medical withdrawals are tax-free.\n\nHDHP + HSA total cost comparison:\n\nPremium savings vs. PPO: a family HDHP might cost $400/month vs. $1,000/month PPO. Annual savings: $7,200.\n\nHSA contribution (family, 2024): $8,300 in pre-tax dollars. At 22% bracket: $1,826 in tax savings.\n\nThe long-term strategy: invest HSA funds in index funds. Pay current medical expenses out-of-pocket (preserve receipts). Let HSA compound for 20–30 years. Use accumulated balance for retirement healthcare costs - entirely tax-free.",
      "ACA marketplace plans - for those without employer coverage 🌐\n\nThe Affordable Care Act (ACA) created state and federal marketplaces where individuals can purchase health insurance with potential premium subsidies.\n\nPremium Tax Credit (PTC): income-based subsidy that reduces monthly premiums. Available for individuals with household income 100–400% of the federal poverty level (FPL) - and with no income cap under the American Rescue Plan Act extension (available through 2025).\n\nCost-sharing reductions: additional reduction in deductibles and copays for those with income 100–250% of FPL. Only available with Silver plans.\n\nEnrollment periods:\n\nOpen enrollment: November 1 – January 15 for coverage starting the following year.\n\nSpecial enrollment period (SEP): triggered by qualifying life events - losing other coverage, marriage, divorce, having a child, moving to a new coverage area.\n\nIncome optimization for early retirees: ACA subsidies use MAGI (Modified Adjusted Gross Income). Early retirees with low income can potentially qualify for significant subsidies by managing Roth conversions, capital gains realizations, and other income sources carefully.",
      "COBRA and coverage transitions - avoiding gaps 🔗\n\nCOBRA allows continuation of employer health insurance for up to 18 months after leaving employment.\n\nCOBRA cost reality: you pay the full premium - including the portion your employer was paying. Often $500–$1,500/month for individual coverage, $1,500–$2,500 for family. Expensive but guarantees continuity and access to in-network providers.\n\nCOBRA election timing: you have 60 days to elect COBRA after losing coverage. If you don't elect within 60 days, you permanently lose the option for that qualifying event.\n\nCOBRA vs. ACA marketplace:\n\nIf income qualifies for ACA subsidy: ACA marketplace plan is often dramatically cheaper.\n\nIf ongoing care with specific in-network providers is critical: COBRA may justify the cost.\n\nIf healthy and cost is primary concern: HDHP through ACA marketplace may be optimal.\n\nMedicare and COBRA: if you are approaching 65 and on COBRA, Medicare enrollment timing is critical. COBRA does not create a Special Enrollment Period for Medicare - you must still enroll during your Initial Enrollment Period to avoid late penalties.",
      "Understanding and fighting medical billing 💪\n\nMedical billing is one of the most error-prone financial systems in American life - and errors almost always favor the provider.\n\nRequest an itemized bill: always request a complete itemized bill for any hospital stay or significant procedure. Errors are extremely common: duplicate charges, charges for services not received, wrong billing codes.\n\nNegotiate medical bills: hospitals have financial assistance programs for patients below income thresholds. Nonprofit hospitals are legally required to have charity care policies. Always ask before paying any large bill: 'Do you have a financial assistance program or hardship policy?'\n\nCash pay discounts: for non-emergency services, ask about cash pay pricing. Cash prices are often dramatically lower than insurance billed rates.\n\nBalance billing protections: the No Surprises Act (2022) prohibits surprise billing for most out-of-network emergency services and out-of-network providers at in-network facilities. If you receive a surprise bill, you have the right to dispute it.\n\nMedical debt and credit: new rules (2022–2023) removed most paid medical collections from credit reports, and medical debt under $500 no longer appears.",
    ],
    quiz: [
      { q: 'What is an out-of-pocket maximum and what happens after you reach it?', options: ['The maximum premium you can be charged per year', 'The maximum deductible allowed under the ACA', 'The maximum you pay out-of-pocket in a year - after which insurance covers 100% of in-network costs for the remainder of the year', 'The maximum copay per doctor visit'], correct: 2 },
      { q: 'What makes an HDHP + HSA combination potentially better than a PPO even in years with significant medical needs?', options: ['HDHPs have no deductibles', 'The premium savings (often $3,000–7,200/year for families) combined with HSA tax savings frequently outweigh the higher out-of-pocket exposure', 'HDHPs always have lower out-of-pocket maximums than PPOs', 'Insurance companies are required to give HSA users priority care access'], correct: 1 },
      { q: 'What are cost-sharing reductions on ACA marketplace plans and which metal tier must you choose to receive them?', options: ['Reductions in premiums for healthy individuals - available with any metal tier', 'Additional reductions in deductibles and copays for income 100–250% FPL - only available with Silver plans', 'Government matching of HSA contributions - available with any HDHP', 'Automatic premium credits for families with children - available with Gold plans'], correct: 1 },
      { q: 'What does the No Surprises Act (2022) protect patients from?', options: ['Any medical bill exceeding $500', 'Premium increases during the policy year', 'Surprise billing for most out-of-network emergency services and out-of-network providers at in-network facilities', 'Prescription drug price increases mid-year'], correct: 2 },
      { q: 'If you are on COBRA approaching age 65, what critical Medicare mistake must you avoid?', options: ['Enrolling in Medicare while still on COBRA creates a double-coverage penalty', 'COBRA does not create a Special Enrollment Period for Medicare - you must still enroll during your Initial Enrollment Period to avoid permanent late penalties', 'COBRA automatically converts to Medicare at age 65', 'You must cancel COBRA 90 days before Medicare eligibility'], correct: 1 },
    ],
  },
  {
    id: 5, title: 'Life and Disability Insurance - Protecting Your Income', icon: '🛡️',
    content: [
      "Your ability to earn income is your most valuable financial asset - yet most people leave it almost entirely unprotected 🛡️\n\nA 35-year-old earning $75,000/year who works to 65 will earn approximately $2.25 million - before raises and inflation.\n\nLife insurance protects the people who depend on that income if you die. Disability insurance protects you if illness or injury prevents you from earning it.\n\nBoth are essential for anyone whose income supports others or themselves.",
      "Life insurance - the fundamentals 💼\n\nLife insurance provides a death benefit to named beneficiaries when you die. It serves one purpose: replacing income (or fulfilling financial obligations) that others depend on.\n\nWho needs it: people with dependents (children, non-working spouse) who rely on your income. People with significant debts that would burden survivors (mortgage co-signer). Business owners with key-person exposure or buy-sell agreements.\n\nWho does NOT need it: single individuals with no dependents. Couples with sufficient assets that neither partner requires the other's income. Children - they produce no income to replace.\n\nHow much: multiply your annual income by 10–12 as a starting estimate. More precisely: add up mortgage balance + income replacement (years until youngest child is independent × annual income) + future education costs + final expenses. Subtract existing assets.\n\nTwo primary types: term (pure death benefit for a defined period) and permanent (lifelong coverage with cash value component).",
      "Term life insurance - the right choice for most people 📋\n\nTerm life insurance provides a death benefit for a specified period (10, 15, 20, or 30 years) with level premiums.\n\nWhy term is almost always the right choice:\n\nLow cost: a healthy 35-year-old can get $500,000 of 20-year term for approximately $25–35/month.\n\nSimple: pure insurance - you pay premiums, and if you die during the term, your beneficiaries receive the death benefit.\n\nAligns with need: you need life insurance when you have dependents and insufficient assets. By the time a 20-year term expires, your children are likely independent and your investments have grown.\n\nThe 'buy term and invest the difference' strategy: term premiums might be $400/year. Equivalent whole life premiums might be $4,000/year. Invest the $3,600 difference in a Roth IRA over 20 years at 8% → approximately $178,000. This vastly exceeds the cash value accumulated in a typical whole life policy.",
      "Permanent life insurance - when it makes sense and when it doesn't 🔍\n\nPermanent life insurance (whole, universal, variable universal) provides lifetime coverage and accumulates cash value.\n\nArguments for permanent life:\n\nYou have an irrevocable life insurance trust (ILIT) for estate planning.\n\nYou are a business owner needing permanent key-person or buy-sell coverage.\n\nYou have a dependent with permanent special needs who will always need financial support.\n\nYou have maxed all other tax-advantaged accounts and want additional tax-deferred growth.\n\nArguments against (for most people):\n\nHigh premiums with poor investment returns (typically 1–5% internal return).\n\nHigh fees, surrender charges (often 7–10 years to exit without penalty).\n\nComplexity that benefits insurance agents more than policyholders.\n\nA common sales pitch is that whole life is a 'forced savings' vehicle - but the savings rate and returns are almost always inferior to disciplined term + invest-the-difference approach.\n\nRule: if an insurance agent is recommending whole or universal life as an investment or savings vehicle - seek a second opinion from a fee-only fiduciary advisor.",
      "Disability insurance - the most important coverage most people skip 💪\n\nYou are far more likely to become disabled than to die prematurely - yet most working-age adults have little or no disability insurance.\n\nThe statistics:\n\nAt age 40: 25% chance of a disability lasting 90+ days before age 65.\n\nAt age 50: 21% chance.\n\nThe average long-term disability lasts 2.5 years. Many last decades.\n\nShort-term disability (STD): typically employer-provided, covers 60–70% of salary for 3–6 months. Fills the gap before long-term disability begins.\n\nLong-term disability (LTD): the essential coverage. Should replace 60–70% of pre-disability income.\n\nDefinitions of disability (from strongest to weakest):\n\nOwn-occupation: pays if you cannot perform your specific occupation. A surgeon who loses use of their hand receives benefits even if they could work as a hospital administrator. Gold standard.\n\nAny-occupation: only pays if you cannot perform ANY job. Significantly weaker.",
      "Disability insurance shopping and features to demand 🛒\n\nGroup vs. individual policies:\n\nGroup (through employer): typically cheaper, easier to qualify for. Benefit is often taxable if employer pays premiums. Coverage ends when employment ends - not portable. May have less favorable definitions of disability.\n\nIndividual policy: portable (follows you regardless of employer). Benefits are tax-free if you pay premiums with after-tax dollars. Own-occupation definition available. More expensive.\n\nRecommended features for individual policies:\n\nOwn-occupation definition: non-negotiable for professional, skilled, or high-income workers.\n\nNon-cancelable and guaranteed renewable: insurer cannot raise premiums or cancel the policy as long as you pay premiums.\n\nResidual benefits rider: pays partial benefits if you can work but at reduced capacity or income.\n\nCost-of-living adjustment (COLA) rider: benefit increases annually with inflation. Critical for long-duration disabilities.\n\nFuture increase option (FIO): allows you to increase coverage as income grows without new medical underwriting.\n\nBest time to buy: while young and healthy. Underwriting is based on your health at time of application - pre-existing conditions can result in exclusions or denial.",
      "Life stages and insurance needs - matching coverage to life 📅\n\nEarly career (22–30), single with no dependents:\n\nLife insurance: probably not needed. Term if anyone depends on your income.\n\nDisability: YES. Even without dependents, you need to support yourself. Group coverage from employer is the starting point - add individual if group is weak.\n\nFamily formation (30–45), dependents and mortgage:\n\nLife insurance: essential. 20-year term, 10–12× income. Both working spouses should be insured.\n\nDisability: essential. Own-occupation individual policy. Supplement weak group coverage.\n\nUmbrella liability: important as net worth grows and liability exposure increases (teen drivers, swimming pools, etc.).\n\nPre-retirement (50–65), growing net worth:\n\nLife insurance: term coverage may be expiring. Reassess need - if assets are sufficient, insurance may no longer be required.\n\nDisability: maintain until retirement.\n\nRetirement (65+): focus shifts from income protection (disability) to asset protection and healthcare coverage.",
    ],
    quiz: [
      { q: "According to the 'buy term and invest the difference' strategy, what is the approximate value of investing the $3,600 annual premium difference between term and whole life insurance over 20 years at 8%?", options: ['About $72,000', 'About $120,000', 'About $178,000', 'About $250,000'], correct: 2 },
      { q: "What is the 'own-occupation' disability insurance definition and why is it the gold standard?", options: ['A policy you own personally rather than through an employer', 'Pays if you cannot perform your specific occupation - a surgeon who loses use of their hand receives benefits even if they could do a different job', 'Only covers disabilities that occur while performing work duties', 'A definition that covers any occupation you choose to pursue'], correct: 1 },
      { q: 'What is the key advantage of a non-cancelable and guaranteed renewable disability policy?', options: ['Benefits are paid tax-free regardless of who pays premiums', 'The insurer cannot raise premiums or cancel the policy as long as you pay premiums - protection against premium increases as you age or health changes', 'Coverage automatically doubles at age 50', 'The policy converts to life insurance at retirement'], correct: 1 },
      { q: 'What is a residual benefits rider on a disability policy?', options: ['A rider that pays benefits after death if disability caused early mortality', 'Pays partial benefits if you can work but at reduced capacity or income - critical for professionals who may return part-time after disability', 'A residual cash value that remains after policy cancellation', 'Coverage for pre-existing conditions that were excluded from the main policy'], correct: 1 },
      { q: 'Why are individual disability insurance benefits tax-free while group disability benefits are often taxable?', options: ['Individual policies are purchased through a tax-exempt trust', 'If you pay premiums with after-tax dollars (individual policy), benefits are tax-free. If the employer pays premiums (group), benefits are taxable income', 'Group benefits are taxable because they replace business income', 'Tax treatment is identical - the difference is in the benefit amount, not taxability'], correct: 1 },
    ],
  },
  {
    id: 6, title: 'Property, Liability, and Specialty Insurance', icon: '🏠',
    content: [
      "Property and liability insurance protect the assets you've built against damage, theft, and legal judgment 🏠\n\nUnderestimating these risks or buying inadequate coverage means one event can undo years of financial progress.\n\nThis lesson covers homeowners, renters, auto, umbrella, and specialty insurance - including the features most people miss and the mistakes that leave them underinsured.",
      "Homeowners insurance - what you have and what you need 🏡\n\nHomeowners insurance covers four major categories:\n\n1. Dwelling coverage: the cost to rebuild your home. Should reflect replacement cost - not market value. Construction costs have increased dramatically. Many homeowners are significantly underinsured. Rule: your dwelling coverage should equal your home's full rebuild cost, not what you paid for it.\n\n2. Other structures: detached garage, fence, shed. Typically 10% of dwelling coverage.\n\n3. Personal property: furniture, electronics, clothing, appliances. Schedule high-value items (jewelry, art, firearms) separately - standard policies have low sub-limits for these categories.\n\n4. Liability: if someone is injured on your property, this covers legal defense and judgments up to your policy limit (typically $100,000–$300,000 - often insufficient without an umbrella policy).\n\nAdditional living expenses (ALE): covers temporary housing if your home is uninhabitable due to a covered loss.",
      "Replacement cost vs. actual cash value - the critical coverage distinction 💡\n\nActual Cash Value (ACV): pays what the item was worth at the time of loss - the depreciated value. Your 5-year-old $1,500 laptop is worth $400 at time of theft → $400 claim payment. Your 15-year-old roof worth $3,000 (depreciated) is damaged in a storm → $3,000 payment, not enough to replace it.\n\nReplacement Cost Value (RCV): pays what it costs to replace with a new equivalent item. Same laptop → $1,500 replacement. Same roof → full replacement cost.\n\nExtended Replacement Cost: an endorsement that covers rebuild costs even if they exceed your policy limit by 20–50%. Critical protection against construction cost inflation between policy renewals.\n\nAlways choose replacement cost coverage for both dwelling and personal property. The premium difference is typically $100–$200/year - far less than the potential cost of ACV coverage during a significant claim.\n\nInventory your possessions: create a video or photo inventory of all personal property. Store it in the cloud. Without documentation, proving what you owned after a fire or theft is extremely difficult.",
      "Renters insurance - the most underused essential insurance 🏢\n\nApproximately 60% of renters carry no renters insurance - leaving their personal belongings and liability completely unprotected.\n\nWhat renters insurance covers:\n\nPersonal property: your possessions (furniture, electronics, clothing, appliances) inside the rental unit and often worldwide.\n\nLiability: if a guest is injured in your apartment, or if you accidentally cause damage to a neighbor's unit (kitchen fire spreading), liability coverage protects you.\n\nAdditional living expenses: if your unit becomes uninhabitable due to a covered event, ALE covers temporary housing.\n\nCost: typically $15–$30/month. One of the best insurance values available.\n\nYour landlord's insurance does NOT cover your possessions or your liability. It covers only the building structure.\n\nCommon misconception: 'If my roommate has it, I'm covered' - incorrect. Renters insurance covers specifically named insureds unless roommates are explicitly added to the policy.",
      "Auto insurance - coverage types and optimization 🚗\n\nAuto insurance consists of several coverages - some required by law, others optional but important:\n\nLiability (required in almost all states): pays others when you are at fault. Bodily injury per person / bodily injury per accident / property damage (expressed as 100/300/100). Most state minimums are dangerously inadequate - a serious accident can exceed $100,000 per person easily. Recommended minimums: 100/300/100 or higher.\n\nUninsured/Underinsured Motorist (UM/UIM): pays YOU when the at-fault driver has no insurance or insufficient insurance. Approximately 13% of drivers are uninsured nationally. UM/UIM is among the most important auto coverages and frequently neglected.\n\nCollision: covers damage to your car from accidents regardless of fault. Worth carrying on new or newer vehicles. Consider dropping on older vehicles where annual premium exceeds 10% of the car's value.\n\nComprehensive: covers non-collision damage (theft, weather, animals, vandalism). Required by lenders. Consider keeping even on older vehicles - theft and hail are unpredictable.",
      "Umbrella insurance - the liability backstop 🌂\n\nAn umbrella policy provides liability coverage above and beyond the limits of your underlying homeowners and auto policies - protecting you from financially devastating judgments.\n\nHow it works: your auto liability is $300,000. A serious accident results in a $1.2 million judgment against you. Without umbrella: $300,000 covered, $900,000 personal exposure. With $1M umbrella: $1.2 million fully covered.\n\nCost: $150–$350/year for $1 million in coverage. $200–$450/year for $2 million. Extraordinarily low cost for the protection provided.\n\nWho especially needs umbrella coverage: parents with teenage drivers. Dog owners (dog bite liability is significant). Homeowners with pools, trampolines, or other attractive nuisances. High-net-worth individuals with larger asset exposure.\n\nRule: purchase umbrella insurance when your net worth exceeds $200,000, or when your income and future earning capacity represent significant attachment risk in a lawsuit.",
      "Specialty insurance - what you may be missing 🎯\n\nHomeowners and auto policies have significant gaps. Specialty insurance fills them:\n\nFlood insurance: homeowners insurance does NOT cover flood damage. Required for homes in high-risk flood zones with federally backed mortgages. Available through the National Flood Insurance Program (NFIP) and some private insurers. Average flood claim: $42,000. Even low-risk areas flood - 25% of flood claims come from outside high-risk zones.\n\nEarthquake insurance: standard homeowners policies do not cover earthquake damage. Available as a separate policy or endorsement. High deductibles (10–25% of dwelling coverage) are common. Essential in seismically active regions.\n\nIdentity theft insurance: covers costs of recovering from identity theft - legal fees, lost wages, credit monitoring. Often available as a homeowners endorsement for $25–50/year.\n\nJewelry, art, and collectibles: homeowners policies have sub-limits ($1,000–$2,500 for jewelry is typical). High-value items require a 'floater' or 'inland marine' policy. Requires appraisal documentation.\n\nPet insurance: veterinary care can cost $5,000–$20,000+ for serious illness or injury. Pet insurance reimburses a percentage of vet bills. Worth evaluating for younger pets - premiums increase significantly with age.",
    ],
    quiz: [
      { q: "Why should dwelling coverage equal rebuild cost rather than the home's market value?", options: ["Market value is always higher than rebuild cost - you would be over-insured", "Rebuild cost reflects actual construction expenses - what you need to replace the structure. Market value includes land and location factors that are irrelevant to reconstruction", "Insurance companies legally require coverage at rebuild cost", "Market value-based coverage triggers higher premiums unnecessarily"], correct: 1 },
      { q: "What does your landlord's homeowners insurance cover regarding your belongings as a renter?", options: ["Everything inside the unit up to $10,000", "Your personal electronics and furniture only", "Nothing - the landlord's policy covers only the building structure, not your possessions or your personal liability", "Your belongings if the damage was caused by building malfunction"], correct: 2 },
      { q: 'What is Uninsured/Underinsured Motorist (UM/UIM) coverage and why is it critically important?', options: ['Coverage that pays other drivers when you are uninsured', 'Coverage that pays YOU when the at-fault driver has no insurance or insufficient coverage - important because approximately 13% of drivers are uninsured nationally', 'A government program covering drivers who cannot afford insurance', 'Coverage for damage caused by hit-and-run drivers only'], correct: 1 },
      { q: 'How does an umbrella policy work with underlying auto liability insurance?', options: ['Umbrella replaces auto liability - you do not need both', 'Umbrella covers the gap above your auto and homeowners liability limits - if a $1.2M judgment exceeds your $300K auto limit, the umbrella covers the remaining $900K', 'Umbrella only applies to homeowners claims, not auto', 'Umbrella reduces your auto liability premium by 50%'], correct: 1 },
      { q: 'What percentage of flood insurance claims come from outside officially designated high-risk flood zones?', options: ['About 5%', 'About 10%', 'About 25%', 'About 50%'], correct: 2 },
    ],
  },
  {
    id: 7, title: 'Financial Protection Strategies - Building a Defense System', icon: '🔐',
    content: [
      "Financial protection goes beyond insurance - it encompasses all the systems, legal structures, and strategies that protect your wealth from erosion, theft, liability, and fraud 🔐\n\nThis lesson covers the complete financial protection toolkit: from emergency funds and emergency planning to legal structures, fraud prevention, and consumer rights.",
      "The emergency fund - your first line of financial defense 🛡️\n\nAn emergency fund is not savings - it is financial armor. It is what prevents every unexpected expense from becoming a financial crisis.\n\nTarget: 3–6 months of essential living expenses in a High-Yield Savings Account (HYSA) at a separate bank.\n\nMinimum starter target: $1,000. This alone prevents the majority of common financial emergencies (car repairs, minor medical bills, appliance replacement) from requiring debt.\n\nThe rule: nothing triggers an emergency fund withdrawal until it meets all three criteria simultaneously: unexpected, necessary, and urgent.\n\nRebuild immediately after any use: a depleted emergency fund must be Priority #1 until restored. Every day without it is a day of financial exposure.\n\nProtection against: job loss (covers bills while job searching), unexpected medical costs (bridges the gap to insurance payment), emergency home repairs (replaces borrowed money), car breakdown (avoids high-interest emergency loans).",
      "Legal financial protection - the structures that shield assets 🏛️\n\nBusiness structure and liability protection:\n\nSole proprietorship: no separation between personal and business assets. Business liability is personal liability. Avoid for any business with meaningful liability exposure.\n\nLLC (Limited Liability Company): separates personal assets from business liabilities. A judgment against the business cannot attach personal assets (if the corporate veil is maintained - separate accounts, no commingling). Single-member LLCs are taxed as sole proprietors by default.\n\nS-Corporation: provides liability protection + potential FICA tax savings on profits above reasonable salary.\n\nPersonal asset protection strategies:\n\nTenancy by the Entirety: in states that recognize it, property held by married couples in this form is protected from individual creditors.\n\nRetirement accounts: 401(k)s and IRAs have significant - sometimes unlimited - protection from creditors in bankruptcy under ERISA. Protect your retirement accounts - they are some of the most asset-protected funds you have.",
      "Fraud prevention - protecting your financial identity 🔒\n\nIdentity theft affects millions of Americans annually - and the financial and emotional cost of recovery is enormous.\n\nThe credit freeze: the single most effective fraud prevention tool. Free to place at all three bureaus (Equifax, Experian, TransUnion) and ChexSystems. Prevents new accounts from being opened in your name. Temporarily thaw when applying for credit - takes minutes online.\n\nTwo-factor authentication (2FA): enable on every financial account. Use an authenticator app (Google Authenticator, Authy) rather than SMS - SIM swapping can intercept SMS codes.\n\nPassword hygiene: unique, complex password for every financial account. A password manager (1Password, Bitwarden) makes this feasible. Never use the same password for financial accounts and other sites.\n\nRegular monitoring: check all financial accounts weekly for unauthorized transactions. Review credit reports annually at AnnualCreditReport.com. Set up real-time transaction alerts on all accounts.\n\nPhishing defense: banks never ask for your password, PIN, or full SSN via email or phone. When in doubt, hang up and call the official number on the back of your card.",
      "Consumer financial protection rights - your legal armor 📋\n\nFair Credit Billing Act (FCBA): gives you the right to dispute billing errors on credit cards. The card issuer must investigate within 30 days and respond within 90 days. You do not have to pay disputed amounts during investigation.\n\nFair Debt Collection Practices Act (FDCPA): prohibits debt collectors from harassment, false statements, and unfair practices. You can demand in writing that a collector stop contacting you. Violations entitle you to sue the collector.\n\nFair Credit Reporting Act (FCRA): entitles you to free annual credit reports, the right to dispute inaccurate information, and protection against improper use of your credit information.\n\nTruth in Lending Act (TILA): requires lenders to disclose APR, total interest, and all loan terms before you sign. Required for mortgages, auto loans, and credit cards.\n\nConsumer Financial Protection Bureau (CFPB): file complaints at consumerfinance.gov/complaint against any financial institution. Many disputes are resolved quickly once a formal CFPB complaint is filed.",
      "Scam recognition and prevention - the financial threats most people underestimate 🚨\n\nFinancial scams cost Americans over $10 billion annually - and the most sophisticated victims are often the most educated.\n\nCommon financial scams:\n\nImpersonation scams: someone calls claiming to be the IRS, Social Security Administration, Medicare, or your bank. They demand immediate payment or threaten arrest. The IRS never calls to demand immediate payment. Social Security never threatens benefit suspension. Banks never ask for your online password.\n\nInvestment scams: if it sounds too good to be true, it is. Guaranteed high returns, 'exclusive' opportunities, pressure to invest quickly.\n\nRomance scams: increasingly sophisticated long-term relationship-building followed by a request for financial help.\n\nThe grandparent scam: someone calls claiming to be your grandchild who needs bail money or emergency help. Always verify through a known number before sending any money.\n\nProtection rule: never send money via wire transfer, gift cards, cryptocurrency, or Zelle to anyone you cannot verify in person through an independent channel.",
      "Building your complete financial protection system 🏗️\n\nA comprehensive financial protection system has five layers:\n\nLayer 1 - Emergency fund: 3–6 months expenses. First line of defense against unexpected expenses.\n\nLayer 2 - Insurance: health, life, disability, property, liability, umbrella. Transfers catastrophic risk to an insurance company.\n\nLayer 3 - Legal structures: LLC for business, appropriate asset titling, retirement account protections.\n\nLayer 4 - Fraud prevention: credit freeze, 2FA, password manager, real-time alerts, credit monitoring.\n\nLayer 5 - Legal protections: knowledge of consumer rights (FCBA, FDCPA, FCRA, TILA), CFPB complaint process, state consumer protection laws.\n\nThe review cycle:\n\nMonthly: review all account statements. Check for unauthorized transactions.\n\nAnnually: review all insurance coverage. Verify credit freeze is in place. Pull credit reports. Update emergency contacts and beneficiaries. Review legal documents for needed updates.\n\nAfter major life events: marriage, divorce, children, job change, home purchase - each triggers a complete review of all five protection layers.",
    ],
    quiz: [
      { q: 'What are the three criteria that must all be met simultaneously before withdrawing from an emergency fund?', options: ['Expensive, painful, and uninsured', 'Unexpected, necessary, and urgent', 'Unbudgeted, large, and recurring', 'Financial, medical, and housing-related'], correct: 1 },
      { q: 'How are 401(k)s and IRAs protected under ERISA?', options: ['They are protected up to $250,000 per account by the FDIC', 'They have significant - often unlimited - protection from creditors in bankruptcy, making them among the most asset-protected funds you have', 'They are protected only from IRS liens, not private creditors', 'Protection applies only if contributions were made for more than 10 years'], correct: 1 },
      { q: 'Under the Fair Debt Collection Practices Act, what happens if you demand in writing that a collector stop contacting you?', options: ['The debt is forgiven after the request', 'You are granted a 90-day collection moratorium', 'The collector must stop contacting you - violations entitle you to sue the collector', 'The debt is transferred to a government agency for collection'], correct: 2 },
      { q: 'Why is an authenticator app preferred over SMS for two-factor authentication?', options: ['Authenticator apps generate longer codes that are harder to guess', 'SMS 2FA is vulnerable to SIM swapping - criminals can intercept SMS codes by taking over your phone number', 'Banks require authenticator apps by federal regulation', 'SMS 2FA delays access by 30 seconds, creating security risk'], correct: 1 },
      { q: 'What is the safest rule for payment methods when asked to send money in an emergency or high-pressure situation?', options: ['Wire transfers are the safest option as they are federally monitored', 'Credit cards are always the safest payment method in any situation', 'Never send money via wire transfer, gift cards, cryptocurrency, or Zelle to anyone you cannot verify in person through an independent channel', 'PayPal buyer protection covers all types of payment if you file within 30 days'], correct: 2 },
    ],
  },
  {
    id: 8, title: 'Tax-Advantaged Savings - Maximizing Every Dollar', icon: '🚀',
    content: [
      "Tax-advantaged accounts are legal mechanisms that allow your money to grow more efficiently by deferring or eliminating the tax drag that reduces compounding returns in taxable accounts 🚀\n\nBeyond the retirement accounts covered earlier in this series, several additional tax-advantaged vehicles deserve dedicated attention for their role in comprehensive financial protection and growth.",
      "Flexible Spending Accounts (FSAs) - use it or lose it, but powerful 💊\n\nHealthcare FSA: contribute up to $3,200/year (2024) in pre-tax dollars for qualified medical expenses. Employer may contribute. Key advantage: the full annual contribution is available from Day 1 of the plan year - you don't need to wait until you've contributed the full amount. Annual contribution at 22% bracket: $3,200 contribution saves $704 in federal income taxes immediately.\n\nThe use-it-or-lose-it rule: unused funds are forfeited at year end (with a grace period or $640 rollover in some plans). Plan contributions carefully based on known upcoming medical costs.\n\nDependent Care FSA (DCFSA): up to $5,000/year pre-tax for qualifying childcare (daycare, after-school care, summer day camps). At 22% bracket, $5,000 DCFSA saves $1,100 in federal taxes annually plus FICA savings.\n\nDifference from HSA: FSAs have contribution limits, no investment options, and are use-it-or-lose-it. HSAs carry over indefinitely, can be invested, and have no expiration.",
      "529 College Savings Plans - education tax-advantaged growth 🎓\n\n529 plans are tax-advantaged savings accounts specifically for education expenses. Contributions are made with after-tax dollars, but growth and qualified withdrawals are completely tax-free at the federal level.\n\n2024 updates: 529 plans can now fund K-12 tuition (up to $10,000/year), apprenticeship programs, and student loan repayment (up to $10,000 lifetime). SECURE 2.0 allows rolling unused 529 funds to a Roth IRA for the beneficiary (up to $35,000 lifetime, after 15 years of plan existence).\n\n5-year gift tax election (superfunding): contribute up to 5 years of the annual gift tax exclusion ($18,000 × 5 = $90,000 per beneficiary in 2024) in a single year without gift tax consequences. Married couples: $180,000 per child in a single year. Removes assets from your taxable estate immediately.\n\nFlexibility: beneficiary can be changed to another family member. If child doesn't use it for college, funds can go to siblings, cousins, or roll to a Roth IRA. The 'leftover 529 problem' is largely solved by the Roth IRA rollover provision.",
      "ABLE Accounts - tax-advantaged savings for disability 🌟\n\nABLE (Achieving a Better Life Experience) accounts allow individuals with disabilities to save money without losing means-tested government benefits (SSI, Medicaid).\n\nQualification: disability that occurred before age 26 (changing to age 46 under the ABLE Age Adjustment Act, effective 2026).\n\n2024 limits: $18,000/year contribution from any contributor. If the beneficiary is employed and not contributing to an employer retirement plan, an additional contribution up to $14,580/year is allowed.\n\nTax treatment: contributions are after-tax. Growth and qualified withdrawals are tax-free.\n\nAsset protection: up to $100,000 in ABLE account assets are excluded from SSI asset limits. Medicaid eligibility is not affected by any ABLE account balance.\n\nQualified expenses: housing, transportation, education, employment, healthcare, assistive technology, financial management.",
      "Coverdell Education Savings Account (ESA) - the forgotten education account 📚\n\nCoverdell ESAs are education accounts with more flexibility than 529s but lower contribution limits.\n\nContribution limit: $2,000/year per beneficiary from all contributors combined. Income phase-out: contributions phase out above $95,000 AGI (single) / $190,000 (MFJ).\n\nTax treatment: contributions are after-tax. Growth and qualified withdrawals for education expenses are tax-free - same as 529.\n\nAdvantages over 529: broader qualified expenses (K-12 private school tuition, uniforms, tutoring, special needs services). More investment flexibility: any brokerage-style investments.\n\nDisadvantages: low contribution limit ($2,000/year vs. $18,000 annual gift exclusion for 529). Age limit: must be used or transferred by beneficiary's 30th birthday. Income limits restrict eligibility for higher earners.\n\nBest use case: use a Coverdell ESA alongside a 529 plan for K-12 private school tuition up to the $2,000/year limit.",
      "I-Bonds - inflation-protected savings 🏛️\n\nI-Bonds (Series I Savings Bonds) are U.S. government bonds with an interest rate that adjusts semiannually based on inflation - providing guaranteed purchasing power protection.\n\nKey features: interest rate = fixed rate + inflation rate (CPI-based), updated every May and November. Backed by the full faith and credit of the U.S. government. Cannot lose principal.\n\nPurchase limits: $10,000 per person per year through TreasuryDirect.gov. Additional $5,000 can be purchased using a federal tax refund (paper bonds).\n\nTax treatment: federal tax only (no state or local tax). Tax can be deferred until redemption or maturity (30 years). Tax-free if used for qualified education expenses.\n\nRedemption rules: must hold for at least 1 year. Penalty of 3 months' interest if redeemed before 5 years.\n\nBest use: emergency fund supplement or short-term savings during high-inflation periods. Excellent for money you won't need for at least 1 year.",
      "Real estate tax advantages - the homeowner's tax benefits 🏠\n\nHomeownership provides several significant tax advantages that renters do not receive:\n\nMortgage interest deduction: deductible if itemizing, on the first $750,000 of mortgage debt (post-2017). At $300,000 mortgage at 7%: approximately $21,000 in first-year interest. If itemizing, this alone likely pushes you over the standard deduction threshold.\n\nProperty tax deduction: included in the $10,000 SALT cap when itemizing.\n\nHome office deduction: if self-employed and working from home, a dedicated office space entitles you to deduct a proportional share of housing costs.\n\nHome sale exclusion: when you sell your primary residence, you can exclude up to $250,000 (single) / $500,000 (MFJ) in capital gains from taxes - if you've lived in the home for 2 of the last 5 years. A significant tax-free wealth transfer opportunity after property appreciation.\n\nRental property: rental income is taxable, but offset by depreciation (over 27.5 years for residential), repairs, mortgage interest, property management, insurance, and other expenses.",
    ],
    quiz: [
      { q: 'What is the key advantage of a Healthcare FSA over an HSA regarding contribution availability?', options: ['FSAs allow higher annual contributions than HSAs', "The full annual FSA contribution is available from Day 1 of the plan year - you don't need to wait until you've actually contributed the full amount", 'FSAs can be invested in index funds for long-term growth', 'FSA contributions carry over indefinitely without any forfeiture risk'], correct: 1 },
      { q: "What is the SECURE 2.0 provision that solved the 'leftover 529 problem'?", options: ['Unused 529 funds can now be used for any purpose without tax penalty', 'Unused 529 funds (up to $35,000 lifetime, after 15 years) can be rolled to a Roth IRA for the beneficiary', '529 funds can now be returned to the contributor tax-free', 'States are required to refund unused 529 contributions upon request'], correct: 1 },
      { q: 'What is the home sale capital gains exclusion for a married couple who have lived in the home for 2+ of the last 5 years?', options: ['$100,000', '$250,000', '$500,000', 'All capital gains are excluded regardless of amount'], correct: 2 },
      { q: 'What qualifies an individual for an ABLE account?', options: ['Any individual with a diagnosed medical condition requiring ongoing treatment', 'A disability that occurred before age 26 (changing to age 46 under the ABLE Age Adjustment Act in 2026)', 'Individuals with income below 200% of the federal poverty line', 'Veterans with service-connected disabilities of any age'], correct: 1 },
      { q: 'What is the I-Bond annual purchase limit per person through TreasuryDirect.gov?', options: ['$5,000', '$10,000', '$25,000', '$50,000'], correct: 1 },
    ],
  },
  {
    id: 9, title: 'Your Complete Tax, Insurance & Financial Protection Plan', icon: '🗺️',
    content: [
      "You now have A+ mastery of three interconnected pillars of financial health 🗺️\n\nTaxes - understanding the system, reducing what you owe legally, and planning across decades.\n\nInsurance - protecting against events that could destroy a lifetime of savings.\n\nFinancial protection - the systems, legal structures, and strategies that shield everything you've built.\n\nThis final lesson assembles everything into one complete, immediately actionable plan.",
      "Your tax optimization action plan - this year 📋\n\nImmediately:\n\n✓ Verify your W-4 withholding is correct. Too much withheld: you're giving the IRS an interest-free loan. Too little: you face underpayment penalties. Adjust at work if needed.\n\n✓ Confirm you are capturing all above-the-line deductions: maxing 401(k), contributing to IRA, contributing to HSA, deducting student loan interest.\n\n✓ If self-employed: verify quarterly estimated taxes are scheduled.\n\nBefore year-end (October–December):\n\n✓ Tax-loss harvesting review: any losing positions that could offset gains?\n\n✓ Charitable bunching: will you itemize this year? Consider accelerating or deferring charitable donations.\n\n✓ Roth conversion opportunity: is this a lower-income year? Consider a Roth conversion before December 31.\n\n✓ Max out all tax-advantaged accounts before the deadline: 401(k) by December 31. IRA and HSA by April 15.",
      "Your insurance audit - this month 🛡️\n\nHealth:\n\n✓ Do you have health coverage? What is your deductible and out-of-pocket maximum?\n\n✓ If on an HDHP: are you maximizing HSA contributions?\n\n✓ Annual enrollment period: review plan options - compare total cost (premium + expected out-of-pocket).\n\nLife:\n\n✓ Do you have dependents? If yes: do you have term life insurance equal to 10–12× your income?\n\n✓ Is your coverage level still appropriate? Income may have increased since purchase.\n\nDisability:\n\n✓ What is your current disability coverage? Group coverage through employer? Individual policy?\n\n✓ Is the definition own-occupation? Is it non-cancelable?\n\n✓ Would 60–70% income replacement actually cover your expenses?\n\nProperty and liability:\n\n✓ Homeowners: is dwelling coverage at replacement cost? Are high-value items scheduled?\n\n✓ Do you have renters insurance if renting?\n\n✓ Umbrella: if net worth exceeds $200,000 - do you have umbrella coverage? Is the limit sufficient?",
      "Your financial protection checklist - this week 🔐\n\nEmergency fund:\n\n✓ Is your emergency fund fully funded (3–6 months of essential expenses)?\n\n✓ Is it in a HYSA at a separate bank from your checking account?\n\nFraud prevention:\n\n✓ Are your credit files frozen at all three bureaus (Equifax, Experian, TransUnion)?\n\n✓ Is 2FA enabled on all financial accounts? Are you using an authenticator app?\n\n✓ Is a unique strong password in use for every financial account (via a password manager)?\n\n✓ Are real-time transaction alerts active on all bank and credit card accounts?\n\nLegal and estate:\n\n✓ Are all retirement account and life insurance beneficiary designations current?\n\n✓ If you have minor children: do you have a will naming a guardian?\n\n✓ Have you reviewed your estate documents in the past 3 years or after any major life event?",
      "The annual review - sustaining your financial protection 📅\n\nSchedule a 2-hour annual financial review. This date - the same every year - prevents important items from slipping through the cracks.\n\nTax review:\n\nDid you capture all available deductions and credits? Review last year's return for missed opportunities. Do you need to adjust withholding or estimated taxes?\n\nInsurance review:\n\nHas your life situation changed? Income, dependents, net worth, health? Every change is a potential insurance adjustment trigger. Review all policies for adequacy and price competitiveness.\n\nFinancial protection review:\n\nCredit report review at AnnualCreditReport.com (stagger three bureaus through the year). Verify credit freeze is in place. Review all account access and security settings. Update emergency contacts on all accounts.\n\nEstate document review:\n\nAre beneficiary designations still correct? Do estate documents reflect current wishes? Have relationships changed that affect the plan?",
      "The lifetime value of this chapter - what consistent execution produces 🌊\n\nEvery pillar in this chapter compounds over a lifetime:\n\nTax optimization over 30 years: an investor who consistently captures all available deductions, uses tax-advantaged accounts optimally, and manages capital gains strategically saves approximately $200,000–$500,000 in lifetime taxes compared to a financially uninformed person with identical income.\n\nInsurance protection over 40 years: adequate disability and life insurance prevents the financial devastation that wipes out accumulated wealth for millions of unprepared families annually. One prevented catastrophe can preserve $500,000–$1,000,000 in lifetime wealth.\n\nFinancial protection over decades: avoiding a single major fraud incident, maintaining clean credit for optimal loan rates, and legal asset protection from liability exposure - the cumulative value is enormous.\n\nThe knowledge you now have is comprehensive and actionable. The execution is straightforward. The compounding effect of doing these things right, consistently, over a working lifetime - is the difference between financial security and financial fragility.\n\nStart this week. One action today begins the compounding. Every year of delay is expensive.",
      "Your quick reference guide - the rules that matter most 📌\n\nTaxes:\n\nCapture every available above-the-line deduction first. Standard deduction vs. itemize: take whichever is larger. Invest in tax-advantaged accounts in priority order. Never let taxes drive investment decisions that are financially wrong for other reasons.\n\nHealth Insurance:\n\nUnderstand your deductible and out-of-pocket maximum. If on HDHP: maximize HSA every year. Never ignore an open enrollment period. Request itemized bills and negotiate large medical expenses.\n\nLife and Disability:\n\nTerm life only if you have dependents. Own-occupation, non-cancelable disability insurance is non-negotiable for income-dependent households. Review coverage as income and assets change.\n\nProperty and Liability:\n\nReplacement cost coverage on homeowners. Renters insurance if renting (no exceptions). Umbrella when net worth exceeds $200K. UM/UIM coverage on auto policies.\n\nFinancial Protection:\n\nEmergency fund before everything. Credit freeze now. 2FA everywhere. Annual review without fail. Know your consumer rights - they are powerful and free to use.",
    ],
    quiz: [
      { q: 'What two things indicate you need to adjust your W-4 withholding?', options: ["If you received a refund over $1,000 (you're giving the IRS an interest-free loan) or owe more than $1,000 (underpayment risk)", 'If your income changed by more than 5% or if you changed jobs', 'W-4 should only be adjusted when getting married or divorced', 'W-4 adjustments are only needed for self-employed individuals'], correct: 0 },
      { q: 'What is the optimal annual financial review timing strategy for credit reports?', options: ['Pull all three reports at once annually in January', 'Stagger the three bureau reports through the year - Equifax, Experian, TransUnion every 4 months - for continuous free monitoring', 'Only pull reports when applying for credit', 'Credit monitoring apps replace the need for annual report reviews'], correct: 1 },
      { q: 'What is the approximate lifetime tax savings from consistent tax optimization for someone with identical income to an uninformed peer?', options: ['About $20,000–$50,000', 'About $50,000–$100,000', 'About $200,000–$500,000', 'Tax optimization savings are minimal for middle-income earners'], correct: 2 },
      { q: 'What rule governs when to take the standard deduction vs. itemizing?', options: ['Always itemize - it produces more deductions', "Always take the standard deduction - it's simpler", 'Take whichever is larger - the standard deduction or your total itemized deductions', 'Itemize only if you own a home; otherwise always take the standard deduction'], correct: 2 },
      { q: 'What net worth threshold triggers the recommendation to purchase umbrella liability insurance?', options: ['$50,000', '$100,000', '$200,000', '$500,000'], correct: 2 },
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

export default function TaxesInsuranceSequentialPage() {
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
    const lesson = LESSONS[currentLessonIdx];
    const isCorrect = optIdx === lesson.quiz[quizQIdx].correct;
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
            <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 8 }}>Taxes, Insurance & Financial Protection → {lesson.title}</p>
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
