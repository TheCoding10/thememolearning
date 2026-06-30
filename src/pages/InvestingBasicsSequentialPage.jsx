import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashTopbar from '../components/layout/DashTopbar.jsx';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';

const STORAGE_KEY = 'investingBasicsState';
const PAGE_KEY = 'pf-investing';
const MAX_HEARTS = 5;
const COIN_PER_CORRECT = 5;
const SKIP_COIN_PER_LESSON = 30;
const MASTERY_PASS_PCT = 0.6;

const LESSONS = [
  {
    id: 1, title: 'Why Investing Is Non-Negotiable for Financial Security', icon: '📈',
    content: [
      'Saving money keeps what you have. Investing grows it 📈\n\nThe difference between a saver and an investor - over 30 years - can be the difference between financial struggle in retirement and genuine financial freedom.\n\nYet only about half of Americans invest in the stock market, and many who do invest too little, too late, in the wrong accounts.\n\nThis course gives you complete mastery of investing fundamentals - from why it matters to exactly how to build a portfolio that works for your life.',
      `The purchasing power problem - why saving alone fails 📉\n\nInflation is the silent tax on money that doesn\'t grow.\n\nAt 3% annual inflation: $100 today buys $74 worth of goods in 10 years. $100 in 20 years buys only $55 worth. $100 in 30 years buys only $41 worth.\n\nA savings account earning 0.01% APY loses purchasing power every single year. Even a high-yield savings account at 4.5% barely stays ahead of inflation in high-inflation environments.\n\nOnly investments - assets that participate in economic growth - have historically outpaced inflation over long periods.\n\nConclusion: not investing is not the \'safe\' choice. It is the choice to slowly lose purchasing power with mathematical certainty.`,
      'The compound growth engine - the most powerful force in finance ⚡\n\n$10,000 invested at 8% annual return with no additional contributions:\n\n10 years: $21,589\n20 years: $46,610\n30 years: $100,627\n40 years: $217,245\n\nWith monthly contributions of $500:\n10 years: $93,648\n20 years: $303,534\n30 years: $756,434\n40 years: $1,748,492\n\nThis is the mathematical argument for beginning to invest as early as possible and maintaining contributions without interruption.',
      'The cost of waiting - the irreversible time penalty ⏰\n\nNo financial decision has a greater long-term consequence than the decision to delay investing.\n\nInvestor A starts at 25, invests $300/month for 10 years ($36,000 total), then stops entirely. At 65 at 8% return: $596,000.\n\nInvestor B starts at 35, invests $300/month for 30 years straight ($108,000 total). At 65 at 8% return: $408,000.\n\nInvestor A contributed $72,000 LESS and ends up with $188,000 MORE - because they started 10 years earlier.\n\nTime is the single input into compound growth you cannot buy, borrow, or recover.',
      `Risk and return - the fundamental trade-off 🎯\n\nEvery investment involves a trade-off between potential return and risk of loss.\n\nCash: essentially zero risk. Returns: 0.01–5%. Loses to inflation long-term.\n\nBonds: low to moderate risk. Returns: 2–6% historically. Provides stability and income.\n\nStocks: moderate to high short-term volatility. Returns: 10% average annually (S&P 500 historical). Best long-term wealth builder.\n\nCryptocurrency: very high volatility. Highly speculative.\n\nThe investor\'s task: match risk level to time horizon. Long time horizon (20+ years) → accept higher volatility for higher returns. Short time horizon (<5 years) → prioritize capital preservation.`,
      'The investing priority order - where to start 🏗️\n\nBefore choosing investments, you need to be in the right accounts in the right order.\n\nStep 1: Emergency fund (3–6 months of expenses) - investing before this means a job loss forces you to sell investments, potentially at a loss.\n\nStep 2: Employer 401(k) to the full match - a 100% match is an instant 100% return. No investment ever guarantees this.\n\nStep 3: Pay off high-interest debt (>7% APR) - guaranteed return exceeds expected market returns.\n\nStep 4: Max out Roth IRA ($7,000/year in 2024) - tax-free growth and withdrawals.\n\nStep 5: Max out 401(k) ($23,000/year in 2024) - tax-deferred growth.\n\nStep 6: Taxable brokerage account - no limits, no restrictions, fully flexible.',
    ],
    quiz: [
      { q: 'At 3% annual inflation, what is $100 worth in purchasing power after 30 years?', options: ['About $74', 'About $55', 'About $41', 'About $30'], correct: 2 },
      { q: '$10,000 invested at 8% annual return with no additional contributions grows to approximately how much after 40 years?', options: ['About $46,000', 'About $100,000', 'About $217,000', 'About $500,000'], correct: 2 },
      { q: 'In the Investor A vs. B example, why does Investor A end up with more money despite contributing $72,000 less?', options: ['Investor A earned a higher interest rate', 'Investor A\'s contributions compounded for 10 more years - time is the primary driver of compound growth', 'Investor B paid higher taxes on contributions', 'Investor A reinvested dividends while Investor B did not'], correct: 1 },
      { q: 'Why is the employer 401(k) match the second priority in the investing order - above paying off debt?', options: ['The IRS requires capturing the full match before making debt payments', 'A 100% employer match is an instant 100% return - no investment or debt payoff ever guarantees this', '401(k) contributions reduce your credit utilization ratio', 'Employer match contributions are not taxable'], correct: 1 },
      { q: 'Why is not investing described as a guaranteed loss rather than a safe choice?', options: ['Savings accounts charge fees that exceed any interest earned', 'Inflation erodes purchasing power with mathematical certainty - money that doesn\'t grow loses real value every year', 'The government taxes cash savings at a higher rate than investments', 'Banks can legally seize uninvested savings'], correct: 1 },
    ],
  },
  {
    id: 2, title: 'Investment Vehicles - Stocks, Bonds, Funds, and Beyond', icon: '🗂️',
    content: [
      'Before you can build a portfolio, you need to understand the building blocks 🗂️\n\nStocks. Bonds. Mutual funds. Index funds. ETFs. REITs.\n\nEach has distinct characteristics, risk profiles, costs, and appropriate uses.\n\nThis lesson gives you a precise understanding of every major investment vehicle and exactly when each belongs in a portfolio.',
      'Stocks - ownership in a business 🏢\n\nA stock (share or equity) is a fractional ownership interest in a company.\n\nReturns come from: price appreciation (the stock increases in value) and dividends (companies distribute a portion of earnings to shareholders).\n\nHistorical average return: the S&P 500 has returned approximately 10% annually over the long term (7% after inflation).\n\nRisk: individual stocks can lose 50–100% of their value. In 2022, Meta stock fell 76%. In 2000–2002, many dot-com stocks went to zero.\n\nIndividual stock risk is high - diversification is the solution.',
      `Bonds - lending to governments and corporations 🏛️\n\nA bond is a loan you make to a government or corporation in exchange for interest payments and return of principal at maturity.\n\nKey terms:\nFace value: the amount borrowed - typically $1,000 per bond.\nCoupon rate: the annual interest rate paid. A $1,000 bond at 5% coupon pays $50/year.\nMaturity date: when the face value is repaid.\n\nRisk spectrum: U.S. Treasury bonds (lowest risk) → Investment grade corporate bonds → High yield (\'junk\') bonds (higher risk, higher yield).\n\nBond-stock relationship: bonds and stocks often move inversely - when stocks fall, investors flee to bonds. This makes bonds valuable portfolio stabilizers.`,
      'Mutual funds and passive index funds 📊\n\nA mutual fund pools money from thousands of investors to buy a diversified portfolio of stocks, bonds, or other securities.\n\nActive mutual funds: a portfolio manager selects securities attempting to outperform a benchmark. Research consistently shows 80–90% of active managers underperform their index benchmark over 10+ years.\n\nPassive index mutual funds (e.g., Vanguard VTSAX): track a market index with minimal trading. Extremely low expense ratios (0.03–0.10%). Nearly always outperform active funds over long periods after fees.\n\nKey disadvantage of active funds: expense ratios of 0.5–2.0% deduct from returns, and capital gains distributions can create tax liability.',
      'ETFs - the modern evolution of index investing 📱\n\nExchange-Traded Funds (ETFs) are index funds that trade on stock exchanges throughout the day like individual stocks.\n\nKey advantages:\nLower expense ratios: many ETFs have expense ratios below 0.05%.\nTax efficiency: ETF structure produces fewer taxable capital gains distributions.\nNo minimums: buy one share.\n\nThe most important ETFs for beginning investors:\n\nVTI (Vanguard Total Stock Market ETF): entire U.S. stock market. 0.03% expense ratio.\n\nVXUS (Vanguard Total International Stock ETF): all stocks outside the U.S. 0.07% expense ratio.\n\nBND (Vanguard Total Bond Market ETF): U.S. investment-grade bonds. 0.03% expense ratio.',
      'REITs, commodities, and alternatives 🏠\n\nREITs (Real Estate Investment Trusts): companies that own and operate real estate, required by law to distribute 90%+ of taxable income as dividends. Allow small investors to own real estate without buying property. Returns historically similar to stocks. Example: VNQ (Vanguard Real Estate ETF).\n\nCommodities: physical goods - gold, oil, agricultural products. Gold is a traditional inflation hedge but produces no income (no dividends). Long-term returns significantly below stocks.\n\nCryptocurrency: extreme volatility, no underlying cash flows to value against. Speculative - keep to 0–5% of portfolio if used at all.\n\nFor the vast majority of investors: stocks + bonds + possibly REITs constitute a complete, well-diversified portfolio.',
      `The expense ratio - the fee that silently destroys returns 📉\n\nThe expense ratio is the annual percentage fee deducted from your fund\'s assets to cover operating costs. It compounds against you silently - you never write a check.\n\n$100,000 invested for 30 years at 8% gross return:\n\nExpense ratio 0.03% (index fund): $961,000 final value.\nExpense ratio 0.75% (low-cost active fund): $820,000. Difference: $141,000.\nExpense ratio 1.50% (expensive active fund): $657,000. Difference: $304,000.\n\nThe same market return. The same investor behavior. The only variable is the fee.\n\nRule: never own a fund with an expense ratio above 0.20% when equivalent index options exist below 0.10%.`,
    ],
    quiz: [
      { q: 'What is the approximate historical average annual return of the S&P 500?', options: ['About 4–5%', 'About 7–8%', 'About 10%', 'About 14%'], correct: 2 },
      { q: 'What percentage of active mutual fund managers underperform their index benchmark over 10+ years?', options: ['About 30–40%', 'About 50%', 'About 65%', 'About 80–90%'], correct: 3 },
      { q: 'What is the key structural advantage of ETFs over traditional mutual funds?', options: ['ETFs are guaranteed by the federal government', 'ETFs trade throughout the day, have lower expense ratios, and produce fewer taxable capital gains distributions', 'ETFs have higher expected returns than mutual funds', 'ETFs have no expense ratios at all'], correct: 1 },
      { q: 'On a $100,000 investment over 30 years, what is the approximate cost of a 1.50% expense ratio vs. a 0.03% expense ratio at 8% gross return?', options: ['About $50,000', 'About $141,000', 'About $304,000', 'About $500,000'], correct: 2 },
      { q: 'What are REITs required by law to distribute as dividends?', options: ['At least 50% of taxable income', 'At least 75% of taxable income', 'At least 90% of taxable income', '100% of taxable income'], correct: 2 },
    ],
  },
  {
    id: 3, title: 'Tax-Advantaged Accounts - The Investor\'s Most Powerful Tool', icon: '🏦',
    content: [
      'The single highest-leverage decision most investors make is not which stocks to buy - it is which accounts to invest in 🏦\n\nTax-advantaged accounts (401(k), Roth IRA, HSA) can add tens of thousands of dollars to your lifetime investment returns by legally eliminating or deferring taxes.\n\nFor most investors, maxing tax-advantaged accounts before touching a taxable brokerage is the highest-priority optimization available.',
      `The 401(k) - your employer\'s tax-advantaged gift 💼\n\nA 401(k) is a workplace retirement plan allowing you to contribute pre-tax dollars - reducing your taxable income today while investing for retirement.\n\n2024 contribution limits: $23,000/year employee contribution. Catch-up: additional $7,500/year if age 50+.\n\nThe tax math: if you contribute $1,000 to a traditional 401(k) and you\'re in the 22% tax bracket, your take-home pay only drops by $780.\n\nEmployer match: free money. A 100% match on up to 3% of salary = an instant 100% return. Never leave this uncaptured.\n\nWithdrawals: taxable as ordinary income in retirement. 10% penalty + taxes for withdrawals before age 59½.`,
      'The Roth IRA - tax-free growth for life 🌱\n\nA Roth IRA is funded with after-tax dollars - but grows completely tax-free. Qualified withdrawals in retirement are also 100% tax-free.\n\n2024 limits: $7,000/year ($8,000 if age 50+). Income limit: phases out above $146,000 (single) and $230,000 (married).\n\nThe Roth advantage: $7,000 contributed at 25, growing at 8% for 40 years = $152,000 at 65. Every dollar is tax-free.\n\nThe same $7,000 traditional account = $152,000 before taxes. At 22% rate: $118,560 after taxes. The Roth is worth $33,440 more.\n\nRoth IRA flexibility: contributions (not earnings) can be withdrawn any time without penalty - making it a secondary emergency fund that also grows tax-free.',
      'The HSA - the ultimate triple tax-advantaged account 🏥\n\nThe Health Savings Account (HSA) is the most tax-efficient investment account available.\n\nTriple tax advantage:\n1. Contributions are pre-tax - reduces taxable income.\n2. Growth is tax-free - investments grow without capital gains or dividend taxes.\n3. Qualified withdrawals for medical expenses are tax-free.\n\n2024 limits: $4,150 individual, $8,300 family. Requires enrollment in a High-Deductible Health Plan (HDHP).\n\nOptimal strategy: contribute to HSA, invest it (not just save), pay current medical expenses out-of-pocket, let HSA grow tax-free for decades. At retirement: $100,000+ covers a lifetime of medical expenses tax-free.',
      'Traditional vs. Roth - the tax timing decision 🔀\n\nThe fundamental question: do you pay taxes now (Roth) or later (traditional)?\n\nChoose Roth when:\nYou expect your tax rate in retirement to be HIGHER than your current rate.\nYou are early in your career with lower current income.\nYou want tax-free flexibility and no RMDs.\n\nChoose traditional (pre-tax) when:\nYou are in a high tax bracket now and expect a lower rate in retirement.\nYou need to reduce taxable income now.\n\nFor most people early in their career: Roth is the better choice.\n\nThe tax diversification argument: having both traditional (taxable when withdrawn), Roth (tax-free), and taxable accounts gives you maximum flexibility to control your tax rate in retirement.',
      'The Solo 401(k) and SEP-IRA - for the self-employed 💼\n\nSelf-employed individuals have access to powerful retirement accounts with much higher contribution limits.\n\nSEP-IRA: contribute up to 25% of net self-employment income, maximum $69,000 (2024). Pre-tax. Simple to open. No Roth option.\n\nSolo 401(k): employee contribution up to $23,000. Employer contribution (as business owner) up to 25% of compensation. Total: up to $69,000 (2024). Available in Roth version.\n\nFor self-employed with high income: Solo 401(k) typically allows larger contributions and has a Roth option - making it the superior choice.\n\nFor simplicity: SEP-IRA is simpler to open and maintain at moderate income levels.',
      'Account priority - putting it all together 🎯\n\nWith multiple account types available, the optimal funding sequence maximizes after-tax wealth:\n\nPriority 1 - 401(k) to employer match: free money. Always first.\n\nPriority 2 - HSA to maximum (if eligible): triple tax advantage. No account beats this after employer match.\n\nPriority 3 - Roth IRA to maximum ($7,000): tax-free growth.\n\nPriority 4 - 401(k) to maximum ($23,000): additional pre-tax savings.\n\nPriority 5 - Taxable brokerage: no limits, full flexibility.\n\nThe mathematical impact: an investor who follows this order vs. one who invests only in a taxable account may accumulate $300,000–500,000 more over a 30-year career purely through tax savings.',
    ],
    quiz: [
      { q: 'What is the 2024 annual employee contribution limit for a 401(k)?', options: ['$7,000', '$15,500', '$23,000', '$69,000'], correct: 2 },
      { q: 'What is the triple tax advantage of an HSA?', options: ['Contributions are pre-tax, growth is tax-free, and qualified medical withdrawals are tax-free', 'Contributions, growth, and withdrawals are all completely tax-free for any use', 'The government matches contributions at 100% for low-income earners', 'HSA funds can be used to pay any expense after age 65 without any tax'], correct: 0 },
      { q: 'When is choosing a Roth IRA typically better than a traditional (pre-tax) account?', options: ['When you are in your highest-earning years and in the 35%+ tax bracket', 'When you expect your tax rate in retirement to be higher than your current rate - or want tax-free flexibility', 'When you need to reduce your taxable income significantly this year', 'When you plan to withdraw funds before age 59½'], correct: 1 },
      { q: 'What is the \'backdoor Roth\' strategy for high earners above the income limit?', options: ['Contributing to a 401(k) and immediately converting it to a Roth', 'Contributing to a non-deductible traditional IRA then converting it to a Roth IRA', 'Making after-tax contributions to a brokerage and moving them to a Roth', 'Splitting contributions between traditional and Roth within a single IRA account'], correct: 1 },
      { q: 'What is the primary advantage of a Solo 401(k) over a SEP-IRA for self-employed investors?', options: ['Lower fees and simpler administration', 'No income requirements for contributions', 'Allows higher total contributions and has a Roth option', 'Contributions are matched by the government'], correct: 2 },
    ],
  },
  {
    id: 4, title: 'Asset Allocation and Diversification - Building a Portfolio', icon: '🎯',
    content: [
      'Having the right investments in the right accounts is half the battle 🎯\n\nThe other half is asset allocation - how you divide your portfolio among stocks, bonds, and other asset classes.\n\nResearch consistently shows that asset allocation explains more than 90% of long-term portfolio performance variability - far more than individual security selection.\n\nThis lesson teaches you how to build a properly allocated, fully diversified portfolio matched to your time horizon and risk tolerance.',
      'Asset allocation - the most important portfolio decision 📊\n\nAsset allocation is the percentage of your portfolio divided among different asset classes: stocks, bonds, cash, real estate.\n\nThe age-old rule: subtract your age from 110 (or 120 for aggressive investors) to get your stock percentage. Age 30: 80–90% stocks, 10–20% bonds. Age 50: 60–70% stocks, 30–40% bonds. Age 65: 45–55% stocks, 45–55% bonds.\n\nThe logic: younger investors have more time to recover from downturns - they can accept higher stock allocations for higher expected returns.\n\nModern approach: target-date funds automate this - they start aggressive and automatically shift more conservative as your target retirement year approaches.',
      'Diversification - the only free lunch in investing 🍽️\n\nDiversification is spreading investments across many different securities, sectors, and geographies to reduce risk.\n\nThe math of diversification:\nOwning one stock: if it fails, you lose 100%.\nOwning 10 stocks: if one fails, you lose 10%.\nOwning 500 stocks (S&P 500 index): if one fails, you lose 0.2%.\n\nThe free lunch: diversification reduces risk without proportionally reducing expected return. You can eliminate company-specific risk entirely through diversification.\n\nMarket risk (recessions, interest rates, geopolitical events) remains - but company-specific risk is completely diversifiable away.',
      `Geographic diversification - beyond the U.S. market 🌍\n\nU.S. stocks represent approximately 60% of global stock market capitalization - meaning 40% of the world\'s investment opportunity is outside the United States.\n\nWhy international diversification matters:\nValuation: U.S. stocks often trade at premium valuations. International markets may be lower-valued and outperform.\nEconomic cycles: different countries\' economies move in different cycles.\nHistorical record: during 2000–2010, international stocks significantly outperformed U.S. stocks.\n\nSimple implementation: VTI (U.S. total market) + VXUS (total international) in an 80/20 ratio covers the entire global stock market.\n\nAlternative: VT (Vanguard Total World Stock ETF) - owns both in a single fund.`,
      'The three-fund portfolio - the simplest complete investment strategy 🏆\n\nDeveloped by Vanguard founder John Bogle, the three-fund portfolio provides complete, globally diversified coverage with three ETFs:\n\nFund 1: VTI - U.S. Total Stock Market. Every publicly traded U.S. company. 0.03% expense ratio.\n\nFund 2: VXUS - International Stock Market. Every publicly traded non-U.S. company. 0.07% expense ratio.\n\nFund 3: BND - U.S. Total Bond Market. Investment-grade U.S. bonds. 0.03% expense ratio.\n\nExample for a 30-year-old: 60% VTI, 20% VXUS, 20% BND. Total cost: ~0.04% - $4/year per $10,000 invested.\n\nThis portfolio outperforms the majority of actively managed funds over 20+ years.',
      'Rebalancing - maintaining your target allocation 🔄\n\nOver time, different assets grow at different rates, causing your allocation to drift from your target.\n\nExample: you start with 80% stocks / 20% bonds. Stocks have a great year → portfolio drifts to 88% stocks / 12% bonds. You are now taking more risk than intended.\n\nRebalancing restores your target allocation by selling what has grown and buying what has fallen.\n\nMethods:\nCalendar rebalancing: rebalance annually or semi-annually. Simple. Disciplined.\nThreshold rebalancing: rebalance when any allocation drifts more than 5% from target.\nContribution rebalancing: direct new contributions to the underweight asset class - no selling required. Most tax-efficient method.',
      `Risk tolerance - investing at a level you can sustain 🧠\n\nYour risk tolerance is the amount of portfolio volatility you can withstand without making panic decisions - primarily selling at market lows.\n\nThe greatest risk to your portfolio is not market volatility - it is your behavioral response to market volatility.\n\nInvestors who sold during the March 2020 COVID crash (S&P 500 fell 34%) and didn\'t buy back in missed one of the fastest recoveries in market history.\n\nAssessing your true risk tolerance:\nTheoretical: how much decline can you mathematically tolerate?\nBehavioral: how much decline would cause you to sell? This is your actual risk tolerance.\n\nRule: if a 30% decline would cause you to sell, reduce your stock allocation until a decline at that level would not trigger a sale.`,
    ],
    quiz: [
      { q: 'What does research show explains more than 90% of long-term portfolio performance variability?', options: ['Individual stock selection', 'Market timing', 'Asset allocation', 'Expense ratio management'], correct: 2 },
      { q: 'What is the \'free lunch\' in diversification?', options: ['Index funds have no expense ratios', 'Diversification reduces risk without proportionally reducing expected return - you can eliminate company-specific risk entirely', 'The government reimburses diversified investors for market losses', 'Diversified portfolios are exempt from capital gains taxes'], correct: 1 },
      { q: 'What are the three funds in the classic three-fund portfolio?', options: ['S&P 500 ETF, tech sector ETF, and Treasury bond ETF', 'VTI (U.S. total market), VXUS (international), and BND (U.S. bonds)', 'Growth stocks fund, dividend stocks fund, and real estate fund', 'Large cap, mid cap, and small cap U.S. equity funds'], correct: 1 },
      { q: 'What is the most tax-efficient rebalancing method?', options: ['Selling overweight assets and buying underweight assets annually', 'Rebalancing every quarter regardless of drift', 'Directing new contributions to the underweight asset class - no selling required', 'Using target-date funds that rebalance automatically'], correct: 2 },
      { q: 'Why is a 70/30 portfolio maintained through a downturn potentially better than a 90/10 portfolio panic-sold in a crash?', options: ['70/30 portfolios have lower expense ratios than 90/10 portfolios', 'Staying invested at any reasonable allocation beats selling at a loss and missing the recovery - behavioral consistency trumps theoretical optimization', 'The bond allocation in a 70/30 portfolio generates higher returns than stocks during crashes', 'Tax law favors 70/30 portfolios over more aggressive allocations'], correct: 1 },
    ],
  },
  {
    id: 5, title: 'Index Funds vs. Active Investing - The Evidence-Based Case', icon: '⚖️',
    content: [
      'The most consequential investment decision most people make is not which stock to pick - it is whether to try to beat the market or simply match it ⚖️\n\nDecades of academic research, institutional data, and real-world performance records have produced a clear answer.\n\nThis lesson presents the complete evidence base and the practical implications for how you invest.',
      'The efficient market hypothesis - what it means for investors 📚\n\nThe Efficient Market Hypothesis (EMH), developed by economist Eugene Fama (Nobel Prize, 2013), states that stock prices reflect all publicly available information at all times.\n\nImplication: if prices already reflect all known information, it is impossible to consistently identify undervalued stocks using public data.\n\nWeak form EMH (most accepted): past price patterns cannot predict future price movements. Technical analysis (chart reading) has no persistent edge.\n\nSemi-strong form: all publicly available information is already priced in. Fundamental analysis cannot produce consistent alpha.\n\nThe practical implication: attempting to outperform the market through stock selection or market timing is, on average, a losing game after costs.',
      'The SPIVA report - the definitive performance data 📊\n\nThe S&P Dow Jones Indices SPIVA report provides comprehensive data on active fund performance vs. benchmark indexes.\n\nKey findings:\nOver 1 year: ~51% of U.S. large-cap active funds underperform their benchmark.\nOver 5 years: ~74% underperform.\nOver 10 years: ~86% underperform.\nOver 20 years: ~94% underperform.\n\nSurvivorship bias: these numbers are generous to active management - they exclude funds that were closed or merged (typically the worst performers). Including those, active management fares even worse.\n\nConclusion: in any given year, some active managers outperform. Over 20 years, nearly all underperform their benchmark.',
      'Why active managers consistently underperform 🔍\n\nThe underperformance of active management has structural causes:\n\n1. The cost disadvantage: active funds charge 0.5–1.5% expense ratios. Index funds charge 0.03–0.10%. Active managers must outperform by their fee just to match the index after costs.\n\n2. The zero-sum game: for every active manager who buys a stock at an undervalued price, another sells it. In aggregate, active managers collectively earn the market return - then subtract their fees.\n\n3. The scale problem: as a fund grows larger, it becomes harder to find enough mispriced securities. Large trades themselves move prices.\n\n4. Tax inefficiency: active fund turnover generates taxable capital gains distributions.\n\n5. Manager turnover: even when a fund has a skilled manager, that manager may leave or change strategy.',
      `The case for index funds - Bogle\'s revolution 🏆\n\nJohn Bogle founded Vanguard in 1974 and launched the first retail index fund in 1976. He was widely mocked - why would anyone want \'average\' returns?\n\nThe math he understood: average market return − zero fees = better than average market return − fees. Consistently, every year, compounding.\n\nBuffett\'s famous bet: in 2007, Warren Buffett bet $1 million that a simple S&P 500 index fund would outperform a selection of hedge funds over 10 years. The index fund won - significantly.\n\nBuffett\'s own advice: \'Both large and small investors should stick with low-cost index funds.\'\n\nThe verdict: for the vast majority of investors - including most professionals - low-cost index funds outperform active management over long periods after accounting for fees, taxes, and behavioral costs.`,
      'When active investing might make sense 🎯\n\nAcknowledging the overwhelming evidence for index funds, narrow circumstances where active approaches have theoretical merit:\n\nSmall-cap and emerging market exposure: these markets are less efficiently priced. Skilled active managers may have more edge here - though low-cost index funds still outperform most active peers.\n\nFactor investing (smart beta): evidence-based strategies targeting size, value, momentum, and quality factors have shown persistent historical premiums. Low-cost factor ETFs (Dimensional Fund Advisors, Avantis) can be a middle path.\n\nThe bottom line: for 95%+ of individual investors, a total-market index fund approach is superior to active stock selection.',
      `Dollar-cost averaging - investing systematically regardless of market level 📅\n\nDollar-cost averaging (DCA) is the practice of investing a fixed dollar amount at regular intervals - regardless of market price.\n\nWhen prices are high: your fixed amount buys fewer shares.\nWhen prices are low: your fixed amount buys more shares.\nResult: your average cost per share is lower than the average price per share during the period.\n\nThe behavioral benefit: DCA removes the paralysis of \'waiting for the right time to invest.\' There is no right time. There is only investing consistently over time.\n\nDCA vs. lump sum: academic research shows lump-sum investing outperforms DCA approximately two-thirds of the time - because markets go up more often than they go down. However, for regular contributions from paychecks, DCA is the natural and optimal approach.`,
    ],
    quiz: [
      { q: 'According to SPIVA data, what percentage of U.S. large-cap active funds underperform their benchmark over 20 years?', options: ['About 51%', 'About 74%', 'About 86%', 'About 94%'], correct: 3 },
      { q: 'What is \'survivorship bias\' in active fund performance data?', options: ['Active funds that survive market downturns show superior returns', 'Performance data excludes closed and merged funds - which are typically the worst performers - making active management look better than it is', 'Only funds that survive 20 years are included in SPIVA analysis', 'Managers who survive in their roles longest produce the best returns'], correct: 1 },
      { q: 'What was the result of Warren Buffett\'s 10-year bet that an S&P 500 index fund would beat a selection of hedge funds?', options: ['The hedge funds won, validating active management', 'The bet ended in a draw after 10 years', 'The index fund won - significantly', 'The bet was cancelled due to the 2008 financial crisis'], correct: 2 },
      { q: 'What is the \'zero-sum game\' argument against active management?', options: ['Active managers collectively earn zero returns', 'For every active manager buying a stock at a discount, another is selling it - in aggregate they earn market returns then subtract fees, producing below-market net results', 'Active funds charge zero fees in exchange for performance guarantees', 'Active managers produce zero value compared to passive strategies'], correct: 1 },
      { q: 'When does dollar-cost averaging (DCA) mathematically outperform lump-sum investing?', options: ['Always - DCA is always the superior strategy', 'DCA outperforms in approximately two-thirds of historical periods', 'Lump sum outperforms approximately two-thirds of the time - DCA reduces regret risk but is rarely mathematically superior', 'They produce identical results over any time period'], correct: 2 },
    ],
  },
  {
    id: 6, title: 'Behavioral Finance - Protecting Your Portfolio From Yourself', icon: '🧠',
    content: [
      `The average investor significantly underperforms the average investment 🧠\n\nDalbar\'s Quantitative Analysis of Investor Behavior (QAIB) has tracked this for decades: the S&P 500 returned approximately 9.7% annually over 30 years. The average equity fund investor earned approximately 5.5% annually - a 4.2% annual gap.\n\nThe difference is not the market. It is investor behavior: buying after rallies, selling during crashes, chasing performance, and abandoning strategy during volatility.`,
      `Bias 1: Loss aversion - pain is twice as powerful as pleasure 😰\n\nNobel laureate Daniel Kahneman\'s research established that losses feel approximately twice as painful as equivalent gains feel pleasurable.\n\nThe investing consequence: a $5,000 portfolio loss produces roughly twice the emotional impact of a $5,000 gain - causing investors to overweight the pain of downturns and sell to stop the pain.\n\nInvestors who sold during the March 2020 COVID crash (S&P 500 fell 34%) and didn\'t buy back in missed one of the fastest recoveries in market history.\n\nCountermeasure: automate investments. Set a rule: \'I will not log into my investment accounts during market declines.\' Pre-commit to not selling before a downturn occurs.`,
      'Bias 2: Recency bias - assuming the recent past predicts the future 📈\n\nRecency bias causes investors to extrapolate recent market performance into the future.\n\nBull market manifestation: after years of strong returns, investors assume stocks always go up, increase risk, and invest money they cannot afford to lose - exactly when markets are most overvalued.\n\nBear market manifestation: after a crash, investors assume stocks always go down, sell, and miss the recovery - exactly when markets are most undervalued.\n\nKey data: the 10 best single days in the S&P 500 over any 20-year period typically occur within 2 weeks of the 10 worst days. Selling during crashes almost guarantees missing the recovery.\n\nCountermeasure: invest the same amount every month regardless of headlines.',
      `Bias 3: Overconfidence - most investors think they\'re above average 🏆\n\nStudies consistently show that 70–80% of investors believe they are better than average at selecting stocks or timing markets - a statistical impossibility.\n\nThe confidence-performance gap: the most confident investors tend to trade most frequently, and frequent trading produces worse outcomes through transaction costs, taxes, and behavioral errors.\n\nThe \'hot hand\' fallacy: past outperformance of a stock or fund does not predict future outperformance. Investors who chase last year\'s best performers consistently underperform those who maintain diversified index portfolios.\n\nCountermeasure: embrace deliberate humility. Assume you cannot predict market movements. Own the market. Benefit from everyone else\'s collective intelligence priced into the index.`,
      'Bias 4: Herding - following the crowd off the cliff 🐑\n\nHerd behavior is the tendency to follow what other investors are doing - buying when everyone is buying (market peaks) and selling when everyone is selling (market bottoms).\n\nInflow/outflow data tells the story: fund inflows (investors buying) peak near market tops. Fund outflows (investors selling) peak near market bottoms. The crowd consistently buys high and sells low.\n\nMedia amplification: financial news is designed to maximize engagement - emphasizing drama, danger, and urgency. A calm rising market generates less engagement than a crashing one.\n\nCountermeasure: reduce financial news consumption to zero or near zero. Set quarterly portfolio check-ins. Automate contributions. Create distance between emotional reactions and investment decisions.',
      `Bias 5: Mental accounting and the behavior-proof system 💵\n\nMental accounting causes investors to treat money differently based on where it came from.\n\nExamples: a tax refund ($3,200) is spent freely - \'found money.\' Money in a retirement account feels \'untouchable.\' Gains in a stock account are \'play money\' available for risk-taking.\n\nCountermeasure: think in total portfolio value, not individual account buckets.\n\nBuilding a behavior-proof system:\nAutomate everything: automatic monthly contributions eliminate the decision-point where emotions can intervene.\nOwn total market index funds: removes individual stock selection and overconfidence errors.\nLimit portfolio check frequency: weekly checking correlates with worse behavioral outcomes than quarterly checking. The more you watch, the more you react. The more you react, the worse you do.`,
      `The Investment Policy Statement - your behavioral firewall 🏗️\n\nKnowing about biases is not sufficient. You must build systems that prevent biases from corrupting your behavior.\n\nCreate a written Investment Policy Statement (IPS): document your allocation, your strategy, and - critically - the conditions under which you will NOT change your strategy.\n\n\'I will not sell equities in a market decline of any size\' is a behavioral firewall.\n\nSet a rebalancing rule: rebalance annually or when drift exceeds 5% - not when the market crashes or surges.\n\nThe combined result: someone who automates contributions, owns index funds, and maintains their strategy through downturns consistently outperforms investors who make active decisions - regardless of intelligence, experience, or market knowledge.`,
    ],
    quiz: [
      { q: 'According to Dalbar\'s research, what was the annual return gap between the S&P 500 and the average equity fund investor over 30 years?', options: ['About 1% per year', 'About 2.5% per year', 'About 4.2% per year', 'About 7% per year'], correct: 2 },
      { q: 'What does loss aversion research show about the emotional impact of financial losses vs. gains?', options: ['Gains and losses produce identical emotional intensity', 'Gains feel twice as good as losses feel bad', 'Losses feel approximately twice as painful as equivalent gains feel pleasurable', 'The emotional impact depends entirely on the investor\'s income level'], correct: 2 },
      { q: 'Why is avoiding financial news consumption a valid investment strategy?', options: ['Financial news contains inaccurate information', 'Financial news is biased toward positive stories', 'Financial news is designed for engagement - emphasizing drama and urgency - which triggers herding behavior and panic selling at market bottoms', 'Financial news is only relevant to professional investors'], correct: 2 },
      { q: 'What is an Investment Policy Statement (IPS) and why is it a behavioral firewall?', options: ['A government document required before opening a brokerage account', 'A written document stating your allocation, strategy, and the conditions under which you will NOT change strategy - pre-committing against panic decisions', 'A policy purchased from an insurance company to protect investment accounts', 'A broker\'s agreement outlining their investment recommendations'], correct: 1 },
      { q: 'What does fund inflow and outflow data reveal about investor behavior in aggregate?', options: ['Investors consistently buy low and sell high', 'Investors are neutral - inflows and outflows are evenly distributed', 'Fund inflows peak near market tops and outflows peak near market bottoms - investors collectively buy high and sell low', 'Retail investors outperform institutional investors over long periods'], correct: 2 },
    ],
  },
  {
    id: 7, title: 'Taxes and Investing - Keeping More of What You Earn', icon: '💼',
    content: [
      'Every dollar you pay in investment taxes is a dollar not compounding for your future 💼\n\nTax efficiency is one of the highest-ROI areas of investment management - and one of the most overlooked.\n\nStrategies like tax-loss harvesting, asset location, and holding period management can add 0.5–1.5% to your annual after-tax return - equivalent to reducing your expense ratio to zero.',
      'Capital gains taxes - the basics every investor must know 📋\n\nWhen you sell an investment for more than you paid, the profit is a capital gain - subject to capital gains tax.\n\nShort-term capital gains: assets held less than one year. Taxed as ordinary income at your marginal rate (10–37%).\n\nLong-term capital gains: assets held more than one year. Taxed at preferential rates: 0% (income below ~$47,000 single in 2024), 15% (most middle-income earners), 20% (highest earners).\n\nThe holding period rule: simply holding an investment for one year and one day converts the tax from ordinary income rates (up to 37%) to capital gains rates (maximum 20%). This alone can reduce your tax on a gain by more than half.',
      'Asset location - putting the right investments in the right accounts 🗺️\n\nDifferent investments generate different types of taxable income. The right account type depends on that tax character.\n\nTax-inefficient investments (put in tax-advantaged accounts - 401k, IRA):\nBonds: generate interest income taxed as ordinary income annually.\nHigh-dividend stocks and REITs: generate taxable income every year.\nActively managed funds: generate taxable capital gains distributions.\n\nTax-efficient investments (OK in taxable accounts):\nTotal market index funds: low turnover = few capital gains distributions.\nGrowth stocks (no dividends): appreciation is not taxed until sale.\nMunicipal bonds: interest is exempt from federal tax.\n\nSimple rule: hold bonds in your 401k/IRA. Hold stock index funds in taxable accounts.',
      `Tax-loss harvesting - converting losses into tax savings 🔄\n\nTax-loss harvesting is selling investments that have declined in value to realize a capital loss - which can offset capital gains and reduce your tax bill.\n\nHow it works:\nYou own Fund A with $10,000 in unrealized losses. You sell Fund A, realizing the loss. You immediately buy Fund B (a similar but not identical fund). Your portfolio exposure is maintained. Your $10,000 loss offsets capital gains or up to $3,000 of ordinary income per year.\n\nThe wash-sale rule: you cannot repurchase \'substantially identical\' securities within 30 days of the sale. Selling VTI and buying ITOT satisfies the rule. Selling VTI and buying VTI violates it.\n\nAnnual value: a $10,000 harvested loss at 22% tax rate saves $2,200 in taxes immediately.`,
      `The step-up in basis - the ultimate estate tax planning tool 👴\n\nWhen you die, your taxable investment accounts receive a \'step-up\' in cost basis to the market value at the date of death.\n\nExample: you bought 1,000 shares of VTI at $100/share ($100,000 cost basis). At death, it\'s worth $500/share ($500,000 value). Unrealized gain: $400,000.\n\nWithout step-up: your heirs would owe capital gains taxes on $400,000 - potentially $60,000–80,000 in taxes.\n\nWith step-up: your heirs\' cost basis resets to $500,000. They can sell immediately with zero capital gains tax.\n\nThe implication: extremely appreciated assets in taxable accounts are often best held until death to allow heirs to benefit from the step-up. Note: the step-up applies to taxable accounts only - not IRAs or 401(k)s.`,
      `Roth conversions - the strategic tax management tool 🔄\n\nA Roth conversion is moving money from a traditional IRA or 401(k) into a Roth IRA - paying taxes now to avoid taxes forever on the converted amount.\n\nWhen Roth conversions are valuable:\nIn years with temporarily low income (sabbatical, early retirement, job loss): convert at a lower rate than you\'d pay in retirement.\nIn early retirement before Social Security and RMDs begin: the gap between retirement and mandatory income can be used for strategic conversions.\nWhen leaving assets to heirs: Roth accounts provide tax-free inheritance.\n\nThe \'Roth ladder\' strategy: convert enough each year to fill up lower tax brackets without pushing into higher ones. Over 10–15 years, this dramatically reduces total taxes paid on retirement savings.`,
      `Tax-efficient fund selection 📊\n\nNot all index funds are equally tax-efficient.\n\nMost tax-efficient for taxable accounts:\nETFs: rarely distribute capital gains due to their in-kind redemption mechanism.\nVanguard\'s patented structure: Vanguard\'s mutual funds use their ETF share class to achieve ETF-level tax efficiency.\n\nFunds to avoid in taxable accounts: actively managed funds (high turnover = capital gains), bond funds (interest income taxed annually), REITs (high dividend income).\n\nTax cost ratio: Morningstar calculates the percentage of return lost to taxes. A fund with a 1.0% tax cost ratio loses 1% of its return to taxes annually.\n\nThe combined impact: expense ratio + tax cost ratio = total cost of ownership. An ETF at 0.03% + 0.10% tax cost = 0.13% total vs. an active fund at 1.0% + 0.8% = 1.8% - a 1.67% annual advantage compounding over decades.`,
    ],
    quiz: [
      { q: 'What is the primary tax advantage of holding an investment for more than one year before selling?', options: ['The gain is completely tax-free after one year', 'Gains are taxed at preferential long-term capital gains rates (0%, 15%, or 20%) rather than ordinary income rates (up to 37%)', 'Holding over one year eliminates state tax obligations', 'The holding period determines which tax bracket you fall into'], correct: 1 },
      { q: 'According to the asset location principle, where should bonds be held?', options: ['In taxable brokerage accounts for maximum liquidity', 'In tax-advantaged accounts (401k, IRA) because they generate interest income taxed as ordinary income', 'In HSA accounts exclusively', 'Bonds have no tax preference - location does not matter'], correct: 1 },
      { q: 'What is the wash-sale rule in tax-loss harvesting?', options: ['You cannot sell any investment for a loss more than once per year', 'Losses can only be harvested in December of each tax year', 'You cannot repurchase \'substantially identical\' securities within 30 days of the sale - you must buy a similar but not identical replacement', 'Tax-loss harvesting is only permitted in retirement accounts'], correct: 2 },
      { q: 'What is the step-up in basis and why is it valuable for estate planning?', options: ['A provision allowing investors to increase their cost basis by 10% annually', 'When taxable account assets are inherited, the cost basis resets to the market value at death - eliminating capital gains taxes on all appreciation during the deceased\'s lifetime', 'A rule allowing Roth IRA contributions to be increased each year', 'A tax deduction available to first-time investors'], correct: 1 },
      { q: 'When are Roth conversions most valuable?', options: ['When you are in your highest-earning years with the highest tax rate', 'When you have temporarily lower income and can convert at a lower tax rate than you\'d pay in retirement', 'Only when planning to withdraw within the next 5 years', 'Roth conversions are always taxable events with no net benefit'], correct: 1 },
    ],
  },
  {
    id: 8, title: 'Investing at Every Life Stage', icon: '🔄',
    content: [
      'Your optimal investment strategy evolves as your life changes 🔄\n\nThe right portfolio at 25 is wrong at 45, and wrong again at 65.\n\nThis lesson maps the specific investment priorities, account strategies, and portfolio adjustments that serve you best at each major life stage - from your first paycheck to your final retirement year.',
      'Investing in your 20s - the most valuable decade 🌱\n\nYour 20s are the most financially leveraged decade - every dollar invested now has 40+ years to compound.\n\nPriorities:\n1. Capture 100% of employer 401(k) match.\n2. Build a $1,000 emergency fund, then 3 months, then 6 months.\n3. Max out Roth IRA ($7,000/year) - your income is likely relatively low, making Roth maximally valuable.\n4. Invest aggressively: 90–100% stocks.\n5. Keep it simple: one target-date fund or the three-fund portfolio.\n\nThe 20s mistake to avoid: lifestyle inflation absorbing raises instead of increasing investment contributions. Every raise should be split - at least 50% to increasing investment rate.',
      'Investing in your 30s - building the foundation 🏗️\n\nYour 30s bring higher income and competing priorities: mortgage, childcare, career advancement, growing investment accounts.\n\nPriorities:\nIncrease savings rate: target 15–20% of gross income to retirement accounts.\nMax tax-advantaged accounts in order: 401(k) to match → HSA → Roth IRA → 401(k) to max.\nStart taxable investing: if tax-advantaged accounts are maxed, taxable brokerage for additional wealth building.\n\nHomeownership: ensure adequate emergency fund AND ongoing investment contributions are maintained simultaneously.\n\nAllocation: 80–90% stocks, 10–20% bonds.\n\nChildren: start 529 plan contributions early - even $100/month at birth grows to $50,000+ by college at 7% average return.',
      `Investing in your 40s - peak earning, peak complexity 💼\n\nYour 40s are typically peak earning years - and the most complex decade for financial decision-making.\n\nPriorities:\nMaximize contributions: if not already at maximum, get there now.\nPortfolio rebalancing: for retirement at 65, you have 20–25 years. Still relatively aggressive: 70–80% stocks, 20–30% bonds.\n\nCollege funding: 529 plans for children should be well-funded. Don\'t sacrifice retirement for college - you can borrow for college; you cannot borrow for retirement.\n\nInsurance review: term life insurance, disability insurance (your income is your greatest asset), umbrella liability insurance.\n\nEstate planning: wills, trusts, powers of attorney, beneficiary designations - all should be in place and current.`,
      'Investing in your 50s and 60s - the final approach 🏁\n\nThe decade before retirement is the most important for optimization.\n\nSequence of returns risk: if a market crash occurs right before retirement, and you sell investments at depressed prices to fund expenses, you may never recover.\n\nCatch-up contributions: $7,500 additional 401(k) contribution allowed (age 50+). $1,000 additional IRA contribution. $1,000 additional HSA contribution (age 55+).\n\nGlide path: reduce equity allocation toward retirement. By age 60–65: 50–65% stocks, 35–50% bonds.\n\nSocial Security strategy: delaying Social Security from 62 to 70 increases benefit by 77%. Each year of delay from 62 to 70 earns a 6–8% guaranteed increase.',
      'Investing in retirement - the decumulation phase 🌅\n\nThe accumulation skills of investing serve you well for 30–40 years. Then you need decumulation skills - drawing down your portfolio sustainably.\n\nThe 4% rule: research by William Bengen found that withdrawing 4% of your portfolio in the first year of retirement, adjusted for inflation each year, has historically sustained a portfolio for 30+ years in almost all historical scenarios.\n\nWithdrawal sequence strategy:\nYear 1–10: draw primarily from taxable accounts.\nYear 10–20: draw from traditional IRA/401(k) (RMDs begin at 73).\nRoth IRA: let it grow as long as possible. No RMDs. Pass to heirs tax-free if unused.\n\nCash buffer strategy: maintain 1–2 years of living expenses in cash/short-term bonds to prevent forced equity selling during market downturns.',
      'The retirement income system - beyond the 4% rule 🔑\n\nThe 4% rule is a starting point, not a rigid rule. Modern retirement income planning involves multiple income streams and flexible spending.\n\nIncome sources in retirement: Social Security, portfolio withdrawals, pension (if applicable), rental income, part-time work.\n\nThe floor-and-upside approach: establish guaranteed income sources (Social Security + possibly an annuity) sufficient to cover essential expenses. Portfolio withdrawals then fund discretionary spending - can be reduced in bad market years.\n\nMedicare planning: premiums depend on income (IRMAA). Large Roth conversions can push income above IRMAA thresholds. Plan 2 years ahead - Medicare uses income from 2 years prior.\n\nLongevity risk: the average 65-year-old couple has a 50% chance that at least one partner lives to 92. Plan for 30+ years of retirement income.',
    ],
    quiz: [
      { q: 'Why are your 20s described as the most financially leveraged decade for investing?', options: ['Income is lowest, making tax deductions most valuable', 'Every dollar invested in your 20s has 40+ years to compound - time is the primary driver of compound growth', 'Investment contribution limits are higher before age 30', 'Market returns are historically highest during periods of younger investor participation'], correct: 1 },
      { q: 'What is \'sequence of returns risk\' in retirement planning?', options: ['The risk that inflation will exceed your portfolio\'s return over 30 years', 'The risk that a market crash early in retirement forces selling at depressed prices to fund expenses - potentially making the portfolio unrecoverable', 'The risk of withdrawing from the wrong account type first', 'The risk that Social Security benefits will be reduced'], correct: 1 },
      { q: 'According to the 4% rule, what withdrawal rate has historically sustained a portfolio for 30+ years?', options: ['2% of portfolio annually', '4% of portfolio in year 1, adjusted for inflation annually', '6% of portfolio annually', '10% of portfolio annually for the first 10 years, then 4% after'], correct: 1 },
      { q: 'What is the benefit of delaying Social Security from age 62 to age 70?', options: ['Benefits increase by approximately 20%', 'Medicare premiums are eliminated during the delay period', 'Benefits increase by approximately 77% - with 6–8% guaranteed increase per year of delay', 'Delaying reduces income taxes on the eventual benefits'], correct: 2 },
      { q: 'In the retirement withdrawal sequence strategy, why is Roth IRA drawn last?', options: ['RMDs from Roth IRAs begin at age 73, requiring mandatory withdrawals', 'Roth IRAs have no RMDs and can grow tax-free indefinitely - maximizing their value as a legacy asset', 'Roth IRA withdrawals are taxed at capital gains rates, making them expensive early in retirement', 'Federal law requires exhausting traditional IRAs before touching Roth funds'], correct: 1 },
    ],
  },
  {
    id: 9, title: 'Your Complete Investing Plan - From Today to Financial Independence', icon: '🗺️',
    content: [
      'You now have A+ mastery of every core investing concept 🗺️\n\nThe why. The what. The where. The how. The behavioral pitfalls. The tax strategies. The life-stage adjustments.\n\nThis final lesson assembles everything into one complete, personalized, immediately executable investing plan - your roadmap from your first investment to financial independence.',
      `Your immediate action plan - this week 📋\n\nDay 1: Calculate your current savings rate. Monthly investment contributions ÷ monthly gross income × 100.\n\nDay 2: Log into your employer\'s benefits portal. Verify you are contributing at least enough to capture 100% of the employer match. If not - increase your contribution today.\n\nDay 3: Check if your employer offers an HSA. If eligible, open one and begin contributions.\n\nDay 4: Open a Roth IRA if you don\'t have one. Fidelity, Vanguard, and Schwab all offer free accounts with no minimums.\n\nDay 5: Review your current investment holdings. Are you in high-cost funds? Calculate the expense ratios.\n\nDay 6: Pull up your retirement account allocation. Does it match your target?\n\nDay 7: Calculate your projected portfolio at retirement using a compound interest calculator at 8% assumed return.`,
      'Building your portfolio - the simple implementation 🏗️\n\nFor most investors, the entire portfolio can be built with 1–3 funds:\n\nOption A - One fund: Target Date Fund matching your retirement year (e.g., Vanguard Target Retirement 2055). Automatic allocation, automatic rebalancing, globally diversified. Expense ratio: ~0.10–0.15%. Best for investors who want simplicity above all.\n\nOption B - Three funds: VTI (60%) + VXUS (20%) + BND (20%). Total cost: ~0.04%. Best for investors who want control and rock-bottom costs.\n\nOption C - Two funds: VT (80%) + BND (20%). VT is the entire global stock market in one fund.\n\nAll three options will produce excellent results over 20–40 years. Pick one. Stick with it.',
      'Your savings rate target - the most important number 💪\n\nThe savings rate (percentage of income invested) is the primary driver of how quickly you reach financial independence.\n\nSavings rate targets by goal:\n10% savings rate: traditional retirement at 65 is achievable if started in your 20s.\n15% savings rate: comfortable traditional retirement, regardless of when started between 20–35.\n20% savings rate: early retirement possible in your mid-to-late 50s.\n30% savings rate: early retirement in your late 40s to early 50s.\n50% savings rate: financial independence potentially achievable in your late 30s to mid-40s.\n\nThe 1% increase rule: commit to increasing your savings rate by 1% of income every 6 months - reaching higher rates gradually and nearly painlessly.',
      `The financial independence calculation 🧮\n\nFinancial independence (FI) is reached when your investment portfolio is large enough to sustain your spending indefinitely - you no longer need to work for money.\n\nThe FI number formula: Annual expenses × 25 = FI portfolio target. (Derives from the 4% safe withdrawal rate.)\n\nExamples:\nAnnual expenses $40,000 → FI number = $1,000,000.\nAnnual expenses $60,000 → FI number = $1,500,000.\nAnnual expenses $80,000 → FI number = $2,000,000.\n\nFI doesn\'t mean mandatory retirement. It means optional work - you continue working because you want to, not because you must. This is one of the most valuable transformations in a financial life.`,
      'The quarterly and annual investment review 📅\n\nInvesting is not set-and-forget - but it is close. These minimal touchpoints keep your portfolio optimized:\n\nQuarterly (15 minutes):\nVerify automatic contributions ran correctly. Check if any accounts need rebalancing (rebalance if allocation drifted 5%+ from target). Review expense ratios of any new funds.\n\nAnnually (60 minutes):\nFull portfolio review: are all accounts invested correctly? Is the allocation still appropriate?\nContribution increases: did income grow? Increase contributions proportionally.\nTax review: tax-loss harvesting opportunities? Roth conversion opportunities?\nBeneficiary audit: verify beneficiary designations on all accounts are current.\nFI progress: update your FI timeline calculation.',
      'The compounding lifetime - what consistency produces 🌊\n\nThe investor who starts at 25 with $0, contributes $500/month, earns 8% average return, and never stops:\n\nAt 35: $91,000\nAt 45: $294,000\nAt 55: $744,000\nAt 65: $1,745,000\n\nFrom $500/month - less than the car payment of a new SUV - to $1.745 million.\n\nWith a 4% withdrawal rate: $69,800/year in income. Forever.\n\nThis is not extraordinary. This is mathematics. This is available to anyone who starts, stays consistent, and avoids the behavioral mistakes that derail most investors.\n\nThe knowledge you now have - complete, A+ mastery of investing basics - is the map. The rest is the journey. Start it today.',
    ],
    quiz: [
      { q: 'Using the FI number formula, what portfolio size is needed to retire on $60,000/year in annual expenses?', options: ['$600,000', '$1,000,000', '$1,500,000', '$2,400,000'], correct: 2 },
      { q: 'What is the \'1% increase rule\' for growing your savings rate?', options: ['Invest 1% of every windfall immediately', 'Increase your savings rate by 1% of income every 6 months - reaching higher rates gradually and nearly painlessly', 'Earn 1% more return each year by optimizing fund selection', 'Reduce expenses by 1% each month until you reach your target savings rate'], correct: 1 },
      { q: 'What annual savings rate makes a traditional retirement at 65 achievable if started in your 20s?', options: ['5%', '10%', '20%', '30%'], correct: 1 },
      { q: '$500/month invested at 8% for 40 years (starting at age 25) grows to approximately how much by age 65?', options: ['About $500,000', 'About $744,000', 'About $1,200,000', 'About $1,745,000'], correct: 3 },
      { q: 'According to the quarterly review protocol, when should you rebalance your portfolio?', options: ['Every month to maintain precise allocation', 'Only when the market crashes to buy equities cheaply', 'When any allocation has drifted 5% or more from its target', 'Only during the annual review - never quarterly'], correct: 2 },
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

export default function InvestingBasicsSequentialPage() {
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
              <div style={{ background: '#eef2ff', border: '1px solid #c7d2fe', borderRadius: 14, padding: 16, textAlign: 'center' }}>
                <div style={{ color: '#6b7280', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: .6, marginBottom: 6 }}>Current Hearts</div>
                <div style={{ color: '#4338ca', fontSize: 24, fontWeight: 800 }}>{hearts}/{maxHearts}</div>
              </div>
              <div style={{ background: '#eef2ff', border: '1px solid #c7d2fe', borderRadius: 14, padding: 16, textAlign: 'center' }}>
                <div style={{ color: '#6b7280', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: .6, marginBottom: 6 }}>Your Tokens</div>
                <div style={{ color: '#312e81', fontSize: 24, fontWeight: 800 }}>🪙 {tokens}</div>
              </div>
            </div>
            <div style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 14, padding: 14, marginBottom: 18, textAlign: 'center', color: '#374151', fontWeight: 700 }}>1 Heart = 5 Tokens</div>
            {hearts >= maxHearts ? (
              <div style={{ background: '#eef2ff', border: '1px solid #c7d2fe', borderRadius: 14, padding: 14, color: '#312e81', textAlign: 'center', fontWeight: 700, marginBottom: 18 }}>Your hearts are already full.</div>
            ) : (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(88px, 1fr))', gap: 10, marginBottom: 18 }}>
                  {Array.from({ length: heartsNeeded }, (_, i) => i + 1).map(qty => {
                    const disabled = tokens < qty * 5;
                    const selected = selectedHeartQty === qty;
                    return (
                      <button key={qty} onClick={() => !disabled && setSelectedHeartQty(qty)} disabled={disabled}
                        style={{ borderRadius: 12, padding: '12px 10px', border: selected ? '2px solid #4338ca' : '1px solid #d1d5db', background: selected ? '#eef2ff' : '#fff', color: disabled ? '#9ca3af' : '#111827', cursor: disabled ? 'not-allowed' : 'pointer', fontWeight: 700 }}>
                        <div>{qty} ❤️</div>
                        <div style={{ fontSize: 12, marginTop: 4 }}>{qty * 5} tokens</div>
                      </button>
                    );
                  })}
                </div>
                {tokens < 5 && <div style={{ background: '#eef2ff', border: '1px solid #c7d2fe', borderRadius: 14, padding: 12, color: '#312e81', textAlign: 'center', fontWeight: 600, marginBottom: 18 }}>Not enough tokens to buy hearts.</div>}
              </>
            )}
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setHeartShopOpen(false)} style={{ flex: 1, padding: '13px 0', background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: 12, fontWeight: 700, color: '#374151', cursor: 'pointer' }}>Cancel</button>
              <button onClick={() => buyHearts(selectedHeartQty)} disabled={hearts >= maxHearts || maxAffordableHearts <= 0}
                style={{ flex: 1.2, padding: '13px 0', background: hearts >= maxHearts || maxAffordableHearts <= 0 ? '#d1d5db' : 'linear-gradient(135deg,#4338ca,#6366f1)', border: 'none', borderRadius: 12, fontWeight: 800, color: '#fff', cursor: hearts >= maxHearts || maxAffordableHearts <= 0 ? 'not-allowed' : 'pointer' }}>
                Buy {selectedHeartQty} Heart{selectedHeartQty > 1 ? 's' : ''} ({selectedHeartQty * 5} tokens)
              </button>
            </div>
          </div>
        </div>
      )}

      {view === 'slideshow' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#4338ca 0%,#6366f1 100%)', zIndex: 200, display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 4, background: 'rgba(255,255,255,.2)' }}><div style={{ height: '100%', background: '#fff', width: `${((slideIdx + 1) / slides.length) * 100}%`, transition: 'width .3s' }} /></div>
          <button onClick={() => setView('overview')} style={{ position: 'absolute', top: 16, right: 20, background: 'rgba(255,255,255,.2)', border: 'none', color: '#fff', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', fontSize: 20, zIndex: 201 }}>×</button>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 40px', textAlign: 'center' }}>
            {slides[slideIdx].type === 'hook' && <div><div style={{ fontSize: 64, marginBottom: 24 }}>{slides[slideIdx].icon}</div><h1 style={{ color: '#fff', fontSize: 'clamp(1.5rem,4vw,2.5rem)', fontWeight: 700, marginBottom: 16 }}>{slides[slideIdx].title}</h1><p style={{ color: 'rgba(255,255,255,.85)', fontSize: '1.1rem' }}>Let's dive in! 🚀</p></div>}
            {slides[slideIdx].type === 'content' && <div style={{ maxWidth: 600 }}><p style={{ color: '#fff', fontSize: 'clamp(1.1rem,2.5vw,1.4rem)', lineHeight: 1.65, whiteSpace: 'pre-line', fontWeight: 500 }}>{slides[slideIdx].text}</p></div>}
            {slides[slideIdx].type === 'cta' && <div><div style={{ fontSize: 64, marginBottom: 24 }}>🧠</div><p style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 700, marginBottom: 24 }}>Ready to test what you learned?</p><button onClick={startQuiz} style={{ background: '#fff', color: '#4338ca', border: 'none', borderRadius: 12, padding: '16px 48px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>Take the Quiz →</button></div>}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 24px 32px' }}>
            <button onClick={() => setSlideIdx(i => Math.max(0, i - 1))} disabled={slideIdx === 0} style={{ background: 'rgba(255,255,255,.2)', border: 'none', color: '#fff', borderRadius: 8, padding: '10px 20px', cursor: slideIdx === 0 ? 'not-allowed' : 'pointer', opacity: slideIdx === 0 ? 0.4 : 1, fontWeight: 600 }}>‹ Back</button>
            {slideIdx < slides.length - 1 && <button onClick={() => setSlideIdx(i => i + 1)} style={{ background: 'rgba(255,255,255,.25)', border: 'none', color: '#fff', borderRadius: 8, padding: '10px 20px', cursor: 'pointer', fontWeight: 600 }}>Next ›</button>}
          </div>
        </div>
      )}

      {view === 'quiz' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#312e81 0%,#4338ca 100%)', zIndex: 200, display: 'flex', flexDirection: 'column' }}>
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
                {selectedAnswer !== null && <button onClick={nextQuestion} style={{ marginTop: 28, background: '#fff', color: '#312e81', border: 'none', borderRadius: 12, padding: '14px 48px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'block', margin: '28px auto 0' }}>{quizQIdx < lesson.quiz.length - 1 ? 'Next Question →' : 'See Results'}</button>}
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
                  <button onClick={nextLesson} style={{ background: '#fff', color: '#312e81', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>{currentLessonIdx < LESSONS.length - 1 ? 'Next Lesson →' : 'Back to Dashboard'}</button>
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
            <button onClick={startQuiz} style={{ background: '#4338ca', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}>Retry</button>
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
            <div style={{ background: 'linear-gradient(135deg,#eef2ff,#c7d2fe)', border: '1px solid #a5b4fc', borderRadius: 12, padding: 14, marginBottom: 14, textAlign: 'center' }}>
              <p style={{ fontWeight: 700, color: '#312e81', fontSize: 15 }}>🪙 Earn up to <strong>{mastery.maxReward} coins</strong> for skipping ahead!</p>
              <p style={{ fontSize: 12, color: '#4338ca', marginTop: 3 }}>{mastery.questions.length} questions · need {Math.round(MASTERY_PASS_PCT * 100)}%+ to pass</p>
            </div>
            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 12, padding: 12, marginBottom: 24 }}>
              <p style={{ color: '#991b1b', fontSize: 13, fontWeight: 600 }}>⚠️ Wrong answers cost hearts. This is a high-stakes check.</p>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setMastery(null)} style={{ flex: 1, padding: '13px 0', background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: 10, fontWeight: 600, cursor: 'pointer', color: '#374151', fontSize: 14 }}>Not Right Now</button>
              <button onClick={startMasteryQuiz} style={{ flex: 1.4, padding: '13px 0', background: 'linear-gradient(135deg,#4338ca,#6366f1)', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer', color: '#fff', fontSize: 14 }}>Start Mastery Check →</button>
            </div>
          </div>
        </div>
      )}

      {mastery?.phase === 'quiz' && (
        <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(180deg,#312e81 0%,#4338ca 100%)', zIndex: 300, display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 4, background: 'rgba(255,255,255,.15)' }}><div style={{ height: '100%', background: '#a5b4fc', width: `${((mastery.qIdx + 1) / mastery.questions.length) * 100}%`, transition: 'width .3s' }} /></div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button onClick={() => setMastery(null)} style={{ background: 'rgba(255,255,255,.15)', border: 'none', color: '#fff', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', fontSize: 18 }}>×</button>
              <span style={{ background: 'rgba(165,180,252,.25)', borderRadius: 20, padding: '5px 14px', color: '#a5b4fc', fontSize: 13, fontWeight: 700 }}>🚀 MASTERY CHECK</span>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <span style={{ background: 'rgba(255,255,255,.15)', borderRadius: 20, padding: '6px 14px', color: '#fff', fontWeight: 700 }}>🪙 {tokens}</span>
              <span style={{ background: 'rgba(255,255,255,.15)', borderRadius: 20, padding: '6px 14px', color: '#fff', fontWeight: 700 }}>❤️ {hearts}</span>
            </div>
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px 24px' }}>
            <div style={{ maxWidth: 700, width: '100%' }}>
              <p style={{ color: 'rgba(165,180,252,.8)', fontSize: '0.82rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>From: {mastery.questions[mastery.qIdx]?.fromTitle}</p>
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
              {mastery.selectedAnswer !== null && <button onClick={nextMasteryQuestion} style={{ marginTop: 28, background: '#a5b4fc', color: '#312e81', border: 'none', borderRadius: 12, padding: '14px 48px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'block', margin: '28px auto 0' }}>{mastery.qIdx < mastery.questions.length - 1 ? 'Next Question →' : 'See Results'}</button>}
            </div>
          </div>
        </div>
      )}

      {mastery?.phase === 'result' && (
        <div style={{ position: 'fixed', inset: 0, background: mastery.passed ? 'linear-gradient(180deg,#14532d,#166534)' : 'linear-gradient(180deg,#1e1b4b,#312e81)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ maxWidth: 480, width: '100%', textAlign: 'center' }}>
            <div style={{ fontSize: 80, marginBottom: 16 }}>{mastery.passed ? '🎉' : '😔'}</div>
            <h2 style={{ color: '#fff', fontSize: '1.9rem', fontWeight: 800, marginBottom: 8 }}>{mastery.passed ? 'Mastery Achieved!' : 'Not Quite There'}</h2>
            <p style={{ color: 'rgba(255,255,255,.85)', fontSize: '1.1rem', marginBottom: 6 }}>{mastery.score}/{mastery.questions.length} correct ({mastery.pct}%)</p>
            {mastery.passed ? (
              <>
                <p style={{ color: 'rgba(255,255,255,.8)', marginBottom: 8 }}>You skipped <strong>{mastery.jumpDistance} {mastery.jumpDistance === 1 ? 'section' : 'sections'}</strong> ahead!</p>
                <div style={{ background: 'rgba(255,255,255,.15)', borderRadius: 14, padding: '14px 24px', marginBottom: 28, display: 'inline-block' }}>
                  <p style={{ color: '#a5b4fc', fontWeight: 800, fontSize: '1.3rem' }}>🪙 +{mastery.coinsEarned} coins earned!</p>
                </div>
              </>
            ) : (
              <p style={{ color: 'rgba(255,255,255,.8)', marginBottom: 28 }}>Need {Math.round(MASTERY_PASS_PCT * 100)}%+ to skip ahead. Keep studying and try again!</p>
            )}
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              {!mastery.passed && <button onClick={() => { const q = generateMasteryQuestions(mastery.progressIdx, mastery.targetIdx); setMastery(m => ({ ...m, phase: 'quiz', questions: q, qIdx: 0, selectedAnswer: null, score: 0, done: false })); }} style={{ background: 'rgba(255,255,255,.2)', border: '2px solid rgba(255,255,255,.4)', color: '#fff', borderRadius: 10, padding: '12px 24px', fontWeight: 600, cursor: 'pointer' }}>Try Again</button>}
              <button onClick={closeMastery} style={{ background: '#fff', color: mastery.passed ? '#166534' : '#312e81', border: 'none', borderRadius: 10, padding: '12px 28px', fontWeight: 700, cursor: 'pointer' }}>{mastery.passed ? `Go to ${LESSONS[mastery.targetIdx]?.title} →` : 'Back to Course'}</button>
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
          <button onClick={openHeartShop} style={{ width: '100%', background: 'linear-gradient(135deg,#818cf8,#6366f1)', borderRadius: 10, padding: 14, marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, border: 'none', cursor: hearts < maxHearts ? 'pointer' : 'default' }}>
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
                style={{ display: 'flex', alignItems: 'center', padding: '12px 16px', marginBottom: 8, borderRadius: 8, cursor: 'pointer', transition: 'all .2s', background: isActive ? '#4338ca' : st === 'completed' ? '#eef2ff' : '#f9fafb', border: `1px solid ${isActive ? '#4338ca' : st === 'completed' ? '#c7d2fe' : 'transparent'}`, opacity: st === 'locked' && !isSkippable ? 0.45 : 1, color: isActive ? '#fff' : '#374151' }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', flexShrink: 0, marginRight: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, background: isActive ? 'rgba(255,255,255,.25)' : st === 'completed' ? '#6366f1' : isSkippable ? '#eef2ff' : '#e5e7eb', color: isActive ? '#fff' : st === 'completed' ? '#fff' : isSkippable ? '#4338ca' : '#6b7280' }}>
                  {st === 'completed' ? '✓' : isSkippable ? '🚀' : st === 'locked' ? '🔒' : idx + 1}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: 14, lineHeight: 1.3 }}>{l.title}</p>
                  {isSkippable && <p style={{ margin: '2px 0 0', fontSize: 11, color: '#4338ca', fontWeight: 600 }}>Tap to skip ahead</p>}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ background: '#fff', borderRadius: 12, padding: 40, boxShadow: '0 2px 8px rgba(0,0,0,.08)', border: '1px solid #e5e7eb', overflowY: 'auto' }}>
          <div style={{ height: 6, background: '#f3f4f6', borderRadius: 3, marginBottom: 32, overflow: 'hidden' }}>
            <div style={{ height: '100%', background: '#4338ca', width: `${(completedLessons.size / LESSONS.length) * 100}%`, transition: 'width .4s', borderRadius: 3 }} />
          </div>
          <div style={{ animation: 'fadeIn .4s ease' }}>
            <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 8 }}>Investing Basics → {lesson.title}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
              <span style={{ fontSize: 40 }}>{lesson.icon}</span>
              <h1 style={{ margin: 0, fontSize: 'clamp(1.4rem,3vw,2rem)', fontWeight: 700, color: '#111827' }}>{lesson.title}</h1>
            </div>
            <div style={{ background: '#f9fafb', borderRadius: 10, border: '1px solid #e5e7eb', padding: 24, marginBottom: 28 }}>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: '#111827', marginBottom: 12 }}>What you'll learn:</h3>
              {lesson.content.map((para, i) => <p key={i} style={{ color: '#374151', fontSize: 15, lineHeight: 1.6, marginBottom: 10, whiteSpace: 'pre-line' }}>{para}</p>)}
            </div>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <button onClick={startSlideshow} style={{ background: '#4338ca', color: '#fff', border: 'none', borderRadius: 8, padding: '13px 28px', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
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
