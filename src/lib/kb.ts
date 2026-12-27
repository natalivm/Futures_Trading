import type { KbBlock } from './kbBlocks';

export type { KbBlock } from './kbBlocks';

/**
 * One knowledge-base article. `body` is a list of blocks.
 *
 * Written as bullets and rules rather than prose: this is reference material
 * consulted beside a chart, not an essay. A plain string is a paragraph and
 * is used sparingly — for a lead line, or a point that genuinely needs a
 * sentence. Everything else is a list, a rule set, a table or a figure.
 */
export interface KbArticle {
  id: string;
  title: string;
  summary: string;
  body: KbBlock[];
  source?: string;
  updated?: string;
}

/**
 * A chapter. Its articles are sections, rendered in order on one page.
 *
 * `description` is printed on the same line as the title, after an em dash,
 * so it is written as a continuation of it — lower case, and never repeating
 * a word the title already said. A chapter holding a single section prints no
 * section heading, so that chapter's line has to carry what the section is.
 */
export interface KbCategory {
  id: string;
  title: string;
  description: string;
  articles: KbArticle[];
}

const TODAY = '2026-11-08';
const TODAY_NOV21 = '2026-11-21';
const TODAY_DEC27 = '2026-12-27';

// ── The course ──

const premise: KbArticle = {
  id: 'mfm-premise',
  title: 'What this is about',
  summary: 'The premise, the sources, the two ways to forecast, and the three techniques.',
  updated: TODAY,
  body: [
    {
      kind: 'list',
      items: [
        'History always repeats itself — if one knows where to look.',
        'The work is not prediction. It is locating the stretch of past data the present rhymes with, and reading what that stretch did next.',
        'Where the knowledge comes from: W.D. Gann (the law of periodicity), Dr. Jerome Baumring (the structure behind it), Allen Reminick (the practical method).',
      ],
    },
    'Gann on the law of periodicity:',
    '> "The power to determine the trend of the market is due to my knowledge of the characteristics of each individual stock and a certain grouping of different stocks under their proper rates of vibration. Stocks are like electrons, atoms, and molecules, which hold persistently to their own individuality in response to the fundamental Law of Vibration. Science teaches that an original impulse of any kind finally resolves itself into periodic or rhythmical motion. Also, just as the pendulum returns again in its swing, just as the moon returns in its orbit, just as the advancing year ever brings the roses of spring, so do the properties of the elements periodically recur as the weight of the atoms rises."',
    { kind: 'heading', text: 'Two ways to forecast' },
    {
      kind: 'rules',
      items: [
        {
          rule: 'A — Analytical, by decomposition',
          detail: 'Fourier series, spectral analysis, wave mechanics. Complex mathematics, software required. The internal approach.',
        },
        {
          rule: 'B — Synthesis, by pattern recognition',
          detail: 'Conceptually easy, can be done by hand. The result is identifying where history repeats. The external approach — and what this course does.',
        },
      ],
    },
    { kind: 'heading', text: 'The three techniques' },
    {
      kind: 'list',
      ordered: true,
      items: [
        'Series and sequences, used to locate cycles.',
        'The Slide Technique — forecasting by locating the intervals of repetition.',
        'The Momentum Balance Technique — proprietary; when a move is likely to continue, and the price target for it.',
      ],
    },
    'Everything that follows applies those three to live charts.',
  ],
};

// ── Two ways to forecast ──

const waveMechanics: KbArticle = {
  id: 'wave-mechanics',
  title: 'Wave mechanics — the approach we are not using',
  summary: 'Decomposition: find the component cycles, add them, project. Why the course defers it.',
  updated: TODAY,
  body: [
    { kind: 'heading', text: 'How it works' },
    {
      kind: 'list',
      ordered: true,
      items: [
        'Locate the component waves in a market — as many as 15 to 20 may be live at once.',
        'Add them together into a single composite wave.',
        'Check whether that composite reproduces the price action you already have.',
        'If it does, project it forward.',
      ],
    },
    { kind: 'heading', text: 'Why it is deferred' },
    {
      kind: 'list',
      items: [
        'The mathematics is Fourier series and spectral analysis; it needs software.',
        '15 to 20 components, each with a period, an amplitude and a phase, is enough freedom to fit almost anything in hindsight.',
        'Synthesis has one parameter worth arguing about — which interval — and a scoring discipline that can reject it. Learn to tell a real repeat from a flattering one there first.',
        'The course shows one result rather than the method: a gold forecast drawn in 1982 and run to 2015, 33 years as a single curve over the weekly bars.',
      ],
    },
    {
      kind: 'callout',
      tone: 'note',
      title: 'Not implemented here',
      text: 'Nothing in the repo does decomposition, and nothing is planned until the synthesis side is settled — which, on the evidence in these pages, it is not.',
    },
  ],
};

// ── Technique 1 ──

const cycleScanner: KbArticle = {
  id: 'cycle-scanner',
  title: 'The scanner, and its four scores',
  summary: 'What the scanner does, and which of its four scores to believe.',
  source: 'cycles/README.md',
  updated: TODAY,
  body: [
    { kind: 'heading', text: 'What it does' },
    {
      kind: 'list',
      ordered: true,
      items: [
        'Take the last N trading days — 440 by default, the span on the course slides.',
        'Slide that window back through every earlier offset in the history.',
        'Score each fit, and keep the best ones.',
        'Project each match’s own forward path onto today’s price.',
      ],
    },
    {
      kind: 'rules',
      items: [
        { rule: 'update_prices.py --full', detail: 'Daily closes for the indices, crude and gold. Stooq first for depth, Yahoo for the recent tail.' },
        { rule: 'find_cycles.py --all --svg', detail: 'Search every market and draw the overlays.' },
        { rule: '--preset course', detail: 'Test only the intervals the lectures name, instead of searching.' },
        { rule: '--as-of 2022-04-28', detail: 'Check a published claim against the data as it stood the day it was made.' },
      ],
    },
    { kind: 'heading', text: 'The four scores, worst to best' },
    {
      kind: 'rules',
      items: [
        { rule: 'Price correlation — nearly worthless alone', detail: 'The headline number on every slide. A random walk with no cycle in it scores about 0.95.' },
        { rule: 'Daily return correlation — a floor', detail: 'Stricter than what the method actually claims, so a sanity check rather than a gate.' },
        { rule: 'Swing correlation — matches the claim', detail: 'Monthly returns rather than prices. The course claims general direction and general swing; this measures exactly that.' },
        { rule: 'Worst-epoch correlation — the sharpest', detail: 'Re-score the same offset at earlier anchor points. A cycle that only fits the last two years is not a cycle.' },
      ],
    },
    { kind: 'heading', text: 'What the controls showed' },
    {
      kind: 'table',
      head: ['Series', 'Price', 'Swing', 'Worst epoch'],
      rows: [
        ['Synthetic, real 30-year cycle planted', '0.895', '0.875', '+0.79'],
        ['Pure random walk, best of 12,000 offsets', '0.947', '0.449', '−0.01'],
        ['Random walk, 30-year offset named in advance', '0.086', '−0.135', '−0.09'],
      ],
      caption: 'The random walk beat the genuine cycle on price correlation. Only swing and epoch stability separated them.',
    },
    {
      kind: 'overlay',
      series: 'DJI',
      label: 'The scanner’s own output',
      caption: 'Pick a market and an offset. Every one of these was found by searching, and the scores underneath are the reason to distrust most of them.',
    },
  ],
};

// ── The cycle catalogue ──

const sixtyYear: KbArticle = {
  id: 'cycle-60-year',
  title: 'The 60-year cycle',
  summary: '2022 against 1962 at 93%, the forward call it made, and where it puts 2026.',
  updated: TODAY,
  body: [
    {
      kind: 'overlay',
      series: 'GSPC',
      label: 'The 60-year overlay',
      lagYears: 60,
    },
    {
      kind: 'rules',
      items: [
        { rule: 'Market', detail: 'The course shows the Dow. Yahoo\u2019s Dow record starts in 1992, so 60 years cannot be measured on it — everything here is the S\u0026P, whose record reaches 1927. Switch the figure to the Dow and it says so.' },
        { rule: 'Window', detail: '440 trading days — about 22 months.' },
        { rule: 'Offset', detail: '60 years, named in advance rather than searched for.' },
        { rule: 'Command', detail: 'find_cycles.py --symbol ^GSPC --lag-years 60 --window 440' },
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'Tested on the S&P, it was the strongest claim in this course \u2014 and then it decayed',
      text: 'Run on the S&P as of 30 June 2022, the pre-specified 60-year offset scores 0.922 on price and 0.457 on swing \u2014 the only swing figure anywhere in these pages to clear the 0.449 a random walk reaches, and its analog is 1960-09 to 1962-06, exactly the stretch the course points at. The same offset today reads \u22120.279 on price and 0.182 on swing. The window the claim was made on matched; the window since has not. Its forward call fared better than the overlay did: +29.6% projected over eleven months against +10.4% delivered, so the direction held and a third of the size.',
    },
    { kind: 'heading', text: 'The claim' },
    {
      kind: 'list',
      items: [
'2022, ending April, against 1962.',
        '93% correlated. The down move, the low, and high after low after high all line up in sequence.',
        'Checked historically: the window taken back 25 years, against 60 years before that, still over 90%.',
        'Reported as holding at roughly 90% accuracy since 2022.',
      ],
    },
    { kind: 'heading', text: 'Why it is not self-fulfilling' },
    {
      kind: 'list',
      items: [
        'Anyone trading in 1962 in their twenties is in their eighties or nineties now.',
        'Essentially nobody in today’s market consults 1962 before acting.',
        'Whatever produces the repeat, it is not traders copying an old chart.',
      ],
    },
    { kind: 'heading', text: 'The part that counts as evidence' },
    {
      kind: 'list',
      items: [
        'June 2022: rates just raised, recession the consensus, expectation lower.',
        'The 1962 roadmap said up into August, down into mid-October, then away to the upside.',
        'That is what happened — and it was out of sample, which is what makes it evidence rather than a fit.',
      ],
    },
    {
      kind: 'timeline',
      title: 'The same point on three turns of the clock',
      rows: [
        { when: '1906', what: 'An up year', note: '— the high before the break' },
        { when: '1907', what: 'The down move starts' },
        { when: '1908', what: 'The low, then back up' },
        { when: '1914', what: 'Down again into the war' },
        { when: '1966', what: 'Bear phase, low in October', note: '— 1906 + 60' },
        { when: '1967', what: 'Up year' },
        { when: '1974', what: 'Roughly 50% off the Dow', note: '— 1914 + 60; Merrill Lynch let go of half its staff' },
        { when: '2026', what: 'Where we are', note: '— 1966 + 60; the course expects a low around October', now: true },
        { when: '2027', what: 'The up year, if the clock holds', note: '— and the election cycle agrees' },
        { when: '2034', what: 'The turn both long cycles point at', note: '— 1974 + 60, and 1720 + 314' },
      ],
      caption: 'Three repetitions is a different proposition from one observation.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Not yet tested on our own data',
      text: 'Stooq, the only free source reaching back to 1896, is blocked from GitHub’s runners by IP reputation — so the Dow we hold starts in 1992. Until someone runs the fetch from a home connection, the 93% is the course’s number, not ours.',
    },
  ],
};

const seventyEightYear: KbArticle = {
  id: 'cycle-78-year',
  title: 'The 78.5-year cycle and the 157 / 314 chain',
  summary: 'The Depression against the financial crisis, and the harmonic argument that reaches 2034.',
  updated: TODAY,
  body: [
    {
      kind: 'overlay',
      series: 'GSPC',
      label: 'The 78.5-year overlay',
      lagYears: 78.5,
    },
    {
      kind: 'rules',
      items: [
        { rule: 'Market', detail: 'S&P 500 daily closes — the Dow is the course’s chart, but ours starts in 1992.' },
        { rule: 'Window', detail: '345 trading days — about 17 months.' },
        { rule: 'Offset', detail: '78.5 years. Half of 157, which is half of 314.' },
        { rule: 'What would make it real', detail: 'The offset holding at epochs containing no crisis. If it only fits when one end is 1929–32, it is an observation about two crises.' },
        { rule: 'Command', detail: 'find_cycles.py --symbol ^DJI --lag-years 78.5 --window 345 --epochs 6' },
      ],
    },
    { kind: 'heading', text: 'The claim' },
    {
      kind: 'list',
      items: [
        'Dow: 2007–08 into the March 2009 low, against 1930 into 1931–32.',
'The two crises line up 78 years apart.',
        'The 314-year cycle reaches back to the speculative top of 1720, putting the next turn at 1720 + 314 = 2034.',
      ],
    },
    {
      kind: 'callout',
      tone: 'note',
      title: 'A correction worth making',
      text: 'The 1720 mania is the South Sea Bubble — the one that caught Isaac Newton — not the Dutch tulip mania, which peaked in 1636–37. The arithmetic is built on 1720 either way.',
    },
    { kind: 'heading', text: 'Where it agrees with the other clock' },
    {
      kind: 'list',
      items: [
        '60-year clock: 2033–34 corresponds to 1973–74, the start of a major decline.',
        '314-year chain: 1720 + 314 = 2034.',
        'Two independent intervals landing in the same window is what the composite method is built on.',
      ],
    },
    { kind: 'heading', text: 'Why it is weaker than the 60-year case' },
    {
      kind: 'list',
      items: [
        'The match was identified after both crashes were known.',
        'The 60-year cycle earns more trust because it made a call in June 2022 that then came true.',
        'A hindsight alignment of two famous crashes is weaker evidence, however striking the chart.',
      ],
    },
  ],
};

const spShortCycles: KbArticle = {
  id: 'cycle-sp-short',
  title: 'The S&P short cycles — 11.65, 22 and 6.8 years',
  summary: 'Three claims, each re-measured as of the date it was made. One holds, one does not, one cannot be tested.',
  source: 'measured 2026-11-08',
  updated: TODAY,
  body: [
    { kind: 'heading', text: 'What the slides claim' },
    {
      kind: 'rules',
      items: [
        { rule: '11.65 years', detail: '28 April 2022 against 3 September 2010, over 230 trading days. Over ~400 days, reported at 96% correlated for almost two years.' },
        { rule: '22 years', detail: '2000 against 2022 over 260 trading days. In May 2022 the Fed raised by half a point for the first time in 22 years — so the reason repeated too, on the lecture’s reading.' },
        { rule: '6.8 years', detail: '13 April 2002 against 29 April 2022, 365 bars at 240 minutes — about three months of four-hour bars, at 80%. Intraday, which is the striking part.' },
      ],
    },
    { kind: 'heading', text: 'What the data says' },
    {
      kind: 'table',
      head: ['Claim', 'Window', 'Price', 'Swing', 'Worst epoch', 'Verdict'],
      rows: [
        ['11.65y, as of 2022-04-28', '400 days', '0.962', '0.585', '−0.68', 'reproduces'],
        ['11.65y, as of 2022-04-28', '230 days', '0.766', '0.511', '+0.10', 'reproduces'],
        ['22y, as of 2022-04-28', '260 days', '0.285', '0.101', '−0.54', 'does not'],
        ['6.8y, as of 2022-04-29', '365 days', '0.831', '−0.066', '−0.35', 'not a fair test'],
      ],
      caption: 'S&P 500 daily closes, anchored to the date each claim was made. The course quotes 96% for the first row.',
    },
    {
      kind: 'callout',
      tone: 'key',
      title: '11.65 years is the first claim here to survive its own test',
      text: 'Measured 0.962 against the quoted 96%. The analog window ends 2010-08-30 against the slide’s 3 September 2010 — days apart. Swing correlation near 0.6, roughly where the genuine planted cycle scored. An open search over 10–13 years lands on 11.6 by itself, so the named interval is also the local best.',
    },
    {
      kind: 'list',
      items: [
        '22 years does not reproduce: 0.285 at exactly 22.0, and searching 19–25 years finds its best fit at 23.4 years.',
        'The Federal Reserve detail is true and is not evidence — a coincidence of policy dates cannot be scored.',
        '6.8 years was claimed on four-hour bars and we hold only daily closes, so failing it on dailies proves nothing. Open, not refuted.',
      ],
    },
    { kind: 'heading', text: 'And then it was still wrong' },
    'The 11.65-year interval passed every gate, so it was the one cycle worth voting. Run the composite as of 28 April 2022 and compare it with what the index did:',
    {
      kind: 'table',
      head: ['Horizon from 2022-04-28', 'Forecast', 'Actual', 'Index'],
      rows: [
        ['1 month', '+7.2%', '−3.0%', '4288 → 4158'],
        ['3 months', '+10.5%', '−3.7%', '4288 → 4130'],
        ['6 months', '+19.4%', '−11.2%', '4288 → 3807'],
        ['12 months', '+12.2%', '−2.8%', '4288 → 4168'],
      ],
      caption: 'Wrong in direction at every horizon, and most wrong where it was most confident.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Read this one twice',
      text: 'Pre-specified, above the swing floor, positive at earlier epochs, agreed with by an open search — and still wrong. That is what a 90% method looks like from inside the other 10%, and it is why the analog never gets to size the position or skip the stop.',
    },
    {
      kind: 'list',
      items: [
        'Same index, same quarter: the 60-year cycle’s June 2022 call described what followed; the better-scoring 11.65-year call did not.',
        'With only one cycle passing there was nothing to disagree with it. A second qualifying cycle might have reported chop.',
        'That is an argument for the composite, not for any single clock.',
      ],
    },
  ],
};

const electionCycle: KbArticle = {
  id: 'cycle-election',
  title: 'The four-year election cycle',
  summary: 'High near the election, low near the midterms, strength in the pre-election year — measured, not quoted.',
  source: 'measured 2026-11-08',
  updated: TODAY,
  body: [
    {
      kind: 'rules',
      items: [
        { rule: 'Year 1 — post-election', detail: '2025' },
        { rule: 'Year 2 — midterm', detail: '2026. Where the low belongs.' },
        { rule: 'Year 3 — pre-election', detail: '2027. The strong one, and the subject of the claim.' },
        { rule: 'Year 4 — election', detail: '2028. Usually near a high.' },
      ],
    },
    { kind: 'heading', text: 'The claim, and the correction' },
    {
      kind: 'list',
      items: [
        'Claim: over about a hundred years the third year is up roughly 94% of the time, with only two misses — given as 1931 and 2008.',
        '2008 was an election year, not a pre-election year, and the Dow fell roughly a third.',
        'The exceptions usually cited are 1931 and 2015. Our own data agrees with that, not with 2008.',
      ],
    },
    {
      kind: 'table',
      head: ['Index', 'Pre-election years', 'Up', 'Rate', 'The misses'],
      rows: [
        ['S&P 500 (1970–)', '14', '12', '86%', '2011 −0.0%, 2015 −0.7%'],
        ['Dow (1993–)', '8', '7', '88%', '2015 −2.2%'],
        ['Nasdaq Composite (1971–)', '13', '11', '85%', '1987 −5.2%, 2011 −1.8%'],
        ['Nasdaq 100 (1986–)', '10', '10', '100%', 'none'],
        ['Russell 2000 (1988–)', '9', '6', '67%', '2007, 2011, 2015'],
      ],
      caption: 'cycles/election_cycle.py, calendar-year closes.',
    },
    {
      kind: 'list',
      items: [
        'Big indices read 85–88% against the 94% claimed — the shape survives, the specifics do not.',
        'Both S&P misses were flat rather than down: −0.0% and −0.7%. A year that finishes unchanged is a miss for the statistic and barely a warning for a trader.',
        'The 100% reading is the smallest sample in the table and the most impressive-looking number in it.',
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Read the start dates',
      text: 'This is not the hundred years the claim is made over. Our S&P history begins in 1970 and the Dow’s in 1993, so 1931 cannot appear and the samples are 8 to 14 years rather than 25. Two data faults caused that, both fixed and not yet re-run. Expect these numbers to move.',
    },
    {
      kind: 'list',
      items: [
        'Roughly 25 pre-election years in a century, so one extra miss moves the rate by four points.',
        'The usual mechanism — policy leaning supportive before an election — is plausible and unprovable at this sample size.',
        'Use it as a tilt: which way to lean when other evidence agrees. It says nothing about any particular week.',
      ],
    },
  ],
};

const crudeCycles: KbArticle = {
  id: 'cycle-crude-17',
  title: 'Crude oil: the 17-year cycle',
  summary: '1997–2000 against 2014–2017 at 77% — and why a lower number can be better evidence.',
  updated: TODAY,
  body: [
    {
      kind: 'overlay',
      series: 'CL_F',
      label: 'Crude, the 17-year overlay',
      lagYears: 17,
    },
    {
      kind: 'rules',
      items: [
        { rule: 'Market', detail: 'WTI crude oil, daily closes.' },
        { rule: 'Window', detail: '650 trading days — about three and a half years.' },
        { rule: 'Offset', detail: '17 years. The 27-year interval agrees with it either side.' },
        { rule: 'Command', detail: 'find_cycles.py --symbol CL=F --preset crude --window 650' },
      ],
    },
    {
      kind: 'list',
      items: [
        'December 1997 to May 2000 against December 2014 to 15 May 2017.',
        'The last two and a half years of it are 77% correlated.',
        'The 17-year and 27-year cycles in crude agree with each other both before and after that moment.',
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'Why 77% beats the Dow’s 93%',
      text: 'Two stretches that both trend upward correlate for no reason. Two that fall hard, base, and turn up together have to agree about the turn — and a trend cannot fake a turn.',
    },
    { kind: 'heading', text: 'What it was worth in practice' },
    {
      kind: 'list',
      ordered: true,
      items: [
        'Through the 2014–16 collapse the analog said this is the part that goes down — so no catching the falling knife.',
        'When price broke the downtrend line, the analog said a turn belonged here.',
        'It also said what followed in 1999 was large and sustained, not a small bounce.',
        'Enough to cover a short, or start looking for a long, well before it was obvious.',
      ],
    },
    {
      kind: 'callout',
      tone: 'note',
      title: 'The division of labour',
      text: 'The analog did not generate the entry — the broken downtrend line did. The analog supplied the conviction to take a signal that would otherwise have looked like another bounce in a bear market.',
    },
  ],
};

const metonicCycle: KbArticle = {
  id: 'cycle-metonic-19',
  title: 'The 19-year Metonic cycle — crude oil and war',
  summary: 'Iraq 2003 and Ukraine 2022 lined up in crude, including the ten months before either began.',
  updated: TODAY,
  body: [
    {
      kind: 'overlay',
      series: 'CL_F',
      label: 'Crude, the 19-year overlay',
      lagYears: 19.08,
    },
    {
      kind: 'rules',
      items: [
        { rule: 'Market', detail: 'WTI crude oil, daily closes.' },
        { rule: 'Window', detail: '360 trading days — roughly 20 per month, about 18 months.' },
        { rule: 'Offset', detail: '19 years and 1 month — the Metonic interval.' },
        { rule: 'Command', detail: 'find_cycles.py --symbol CL=F --lag-years 19.08 --window 360' },
      ],
    },
    {
      kind: 'list',
      items: [
'The slide is dated 21 June 2022 and calls for higher prices until 25 August.',
'Green is the 2003 Gulf War pattern, red is 2022.',
        'Russia invaded Ukraine 24 February 2022; the US invaded Iraq in March 2003.',
        'For roughly ten months before each date crude traced the same path — then the initial spike, the pullback, the recovery, in both cases.',
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'The preparatory period is the forecasting value',
      text: 'The match before the event is what could have been traded. The spike on the day could not.',
    },
    { kind: 'heading', text: 'Three periods that get conflated' },
    {
      kind: 'rules',
      items: [
        { rule: 'Metonic — 19 years', detail: 'After Meton of Athens, c. 432 BC. 19 solar years ≈ 235 lunar months, so new and full moon dates repeat. This is the interval the course uses.' },
        { rule: 'Lunar nodal — 18.6 years', detail: 'Governs where eclipses can occur.' },
        { rule: 'Saros — 18.03 years', detail: 'After which a specific eclipse repeats.' },
      ],
    },
    { kind: 'heading', text: 'The Middle East chain — check the arithmetic' },
    {
      kind: 'list',
      items: [
        'The course extends 19 years to conflict: 1948, 1967, 1986–87, 2005, 2023–24.',
        'A strict chain from 1948 lands on 1967, 1986, 2005 and 2024 — close to October 2023 but not on it.',
        'The 1973 war does not sit on that chain at all, being six years off.',
        'A cycle that needs its dates adjusted is being fitted, not found.',
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The 2033 convergence depends on which start date you pick',
      text: '2014 + 19 = 2033, which agrees with the long cycles — if the Ukraine conflict is dated from the annexation of Crimea. From the 2022 invasion it gives 2041. Choosing the date that makes cycles agree is the error this knowledge base exists to prevent.',
    },
  ],
};

const goldCycle: KbArticle = {
  id: 'cycle-gold-24',
  title: 'Gold: the 24.5-year cycle',
  summary: 'Seven years of gold against the same seven years 24.5 years earlier — the longest window in the course.',
  updated: TODAY,
  body: [
    {
      kind: 'overlay',
      series: 'GC_F',
      label: 'Gold, the 24.5-year overlay',
      lagYears: 24.5,
    },
    {
      kind: 'rules',
      items: [
        { rule: 'Market', detail: 'Gold, daily closes.' },
        { rule: 'Window', detail: '1,800 trading days — about seven years, the longest here.' },
        { rule: 'Offset', detail: '24.5 years. Not a round number and with no stated mechanism.' },
        { rule: 'Expect few epochs', detail: 'Gold history here starts in 2000, and a 24.5-year offset on a seven-year window needs ~32 years before even one epoch check is possible.' },
        { rule: 'Command', detail: 'find_cycles.py --symbol GC=F --lag-years 24.5 --window 1800 --epochs 4' },
      ],
    },
    {
      kind: 'list',
      items: [
        'Present market 1 May 2010 to 11 July 2017, against the same span 24.5 years earlier.',
        'The two hug each other for roughly seven years: up move, down move, up, down. Not perfect, high correlation.',
        'The practical claim: knowing gold’s general direction, you would have been out of it in 2011 and short afterwards.',
      ],
    },
    {
      kind: 'list',
      items: [
        'Window length is the reason to take it seriously — seven years of daily data is hard to match by accident.',
        '24.5 is not a round interval and has no stated mechanism, unlike the Metonic 19 or the recurring 60.',
        'It is presented as located in the data rather than derived, which makes the pre-specified re-test more important, not less.',
      ],
    },
  ],
};

const composite: KbArticle = {
  id: 'cycle-composite',
  title: 'Reading cycles together — the composite',
  summary: 'No single cycle is the forecast. Where the clocks agree, and what the course expects from 2027 and 2034.',
  updated: TODAY,
  body: [
    {
      kind: 'rules',
      items: [
        { rule: 'They agree up', detail: 'Most likely up. One cycle at 90% is a lean; two unrelated cycles agreeing is a position.' },
        { rule: 'They fight each other', detail: 'Usually nothing — chop, not a move. That is a usable answer, not a missing one.' },
        { rule: 'They all point down', detail: 'Usually a decent decline.' },
      ],
    },
    { kind: 'heading', text: 'The near-term composite, as the course reads it' },
    {
      kind: 'list',
      items: [
        '60-year clock: 2026 corresponds to 1966 — real damage, low in October, followed by an up 1967.',
        'Election clock: the midterm year is where the low belongs, the pre-election year is the strong one.',
        'Both point the same way into 2027. The course anticipates a year to eighteen months of upside.',
        'Explicitly not a straight line — a one- or two-month decline along the way would be normal.',
      ],
    },
    { kind: 'heading', text: 'The long-term composite' },
    {
      kind: 'list',
      items: [
        '2033–34: the 60-year clock reaches 1973–74 and the 314-year chain from 1720 lands.',
        'Expectation is a major top there, followed by a long decline rather than a crash-and-recover.',
        'Consistent with a ~28-year rhythm (JB Cycles, tied to 56 years) in which a five- to eight-year decline arrives; the last was 1966–1982.',
        'Both modern secular bears — 1929–42 and 1966–82 — have that shape: up, down a year or two, up again, no sustained advance for a decade.',
        'Margin and leverage excess is described as running ~22 years and not yet at its peak, perhaps eighteen months of room.',
      ],
    },
    { kind: 'heading', text: 'How it is computed' },
    {
      kind: 'rules',
      items: [
        { rule: 'composite.py --symbol ^GSPC --preset sp500', detail: 'Runs each named interval, projects each forward, takes a weighted vote at 1, 3, 6 and 12 months.' },
        { rule: 'Weighted by swing and worst epoch', detail: 'Never by price correlation — that would give the loudest vote to whichever coincidence scored highest.' },
        { rule: 'Disagreement cancels', detail: 'A split reports chop. That is the point of the rule, not a failure of the tool.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'What it says today',
      text: 'On the S&P data loaded, not one named short cycle clears the swing and epoch floors at a 440-day window, so there is no composite to read. The 11.65-year interval does clear them at its own window — the window belongs to the cycle, not to the run. A composite built from intervals that have not individually passed is an average of coincidences.',
    },
    { kind: 'heading', text: 'What would void the near-term case' },
    {
      kind: 'list',
      items: [
        'The market taking out its October 2026 low decisively rather than turning up from it.',
        'The 60-year analog diverging on swing correlation when re-scored — not merely on price.',
        'The pre-election-year tilt failing to show in our own data.',
      ],
    },
    'All of the above is the course’s expectation, recorded as the hypothesis the desk trades against. Not a set of facts.',
  ],
};

const invertedCycles: KbArticle = {
  id: 'cycle-inverted-bonds',
  title: 'Multiples, and cycles that repeat upside down',
  summary: 'US 30-year bonds at 82 × 3 = 246 weeks, where a low lands on a high and every leg mirrors.',
  updated: TODAY,
  body: [
    {
      kind: 'overlay',
      series: 'ZB_F',
      label: 'US 30-year bonds — the 246-week interval',
      lagYears: 4.72,
      caption: 'Drawn inverted when the scan finds the match is an inverted one. 246 weeks is 4.72 years, which is how the interval is expressed on a daily series.',
    },
    {
      kind: 'rules',
      items: [
        { rule: 'Market', detail: 'US 30-year Treasury bond futures, weekly on the course chart.' },
        { rule: 'Base count', detail: '82 weeks — it appears twice on the chart, high to high.' },
        { rule: 'Working interval', detail: '82 × 3 = 246 weeks. Not a count on the chart; a multiple of one.' },
        { rule: 'Polarity', detail: 'Inverted. The highest high lines up with a major low.' },
        { rule: 'Command', detail: 'find_cycles.py --symbol ZB=F --preset bonds --allow-invert' },
        { rule: 'Scope', detail: 'Inversion is allowed on this market and no other — the scanner refuses the flag anywhere else.' },
      ],
    },
    { kind: 'heading', text: 'Two new ideas' },
    {
      kind: 'list',
      items: [
        'The interval you trade may be a MULTIPLE of a count, not a count. The chain gives 9, 21, 30, 51, 82 — and the one that works is 82 × 3.',
        'A cycle can repeat INVERTED. Here the high aligns with a low, so every rally maps to a decline and every decline to a rally.',
        'An inverted match is not a weaker match. The week counts still line up exactly; only the sign flips.',
        'Go back far enough and the inversion may resolve: six 82s would be high to high again. Half a cycle is still usable.',
      ],
    },
    { kind: 'heading', text: 'How the legs mirrored' },
    {
      kind: 'rules',
      items: [
        { rule: 'A → B', detail: 'A rally of N weeks out of the low maps to a decline of exactly N weeks from the high, 246 weeks later.' },
        { rule: 'B → C', detail: 'A decline maps to a rally, again to the week.' },
        { rule: 'C → D', detail: 'A rally maps to a decline — and that one came through as a crash.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'The forecast is the leg count, not the move',
      text: 'Knowing C → D ran 26 or 27 weeks tells you how long the mirrored decline has to run, not how far. The rally it mirrored was small and the decline was a crash — you got more than the analog promised, which is the same lesson as the Bitcoin case: the dates are the forecast, the magnitude is not.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'What makes this one hard to trust',
      text: 'An inverted match doubles the number of patterns that can be called a fit, so it roughly doubles the chance of finding one by accident — and the random-walk baseline every other claim here is scored against was measured without it. That is why inversion is not a global setting: --allow-invert works on the 30-year bond series and the scanner refuses it on anything else, so one market spends the extra freedom and the rest keep a baseline that still applies. Until the noise bar is re-measured for inverted matching, assume it is higher here than the table says.',
    },
  ],
};

/**
 * The one lecture that can be scored.
 *
 * Almost every claim in this course is shown on a chart that already
 * happened. This one is not: the slide's own quote line dates the recording,
 * and it ends with a forecast. Four years of data have arrived since.
 */
const bondBacktest: KbArticle = {
  id: 'bond-216-backtest',
  title: 'Scoring the bond lecture, four years on',
  summary: 'The 216-week chain, the 246-week mirror and the six-month call, each tested against what happened.',
  source: 'Backtest: cycles/backtest_interval.py against ZB=F weekly',
  updated: TODAY,
  body: [
    {
      kind: 'callout',
      tone: 'key',
      title: 'The lecture was recorded on 18 November 2022',
      text: 'Not a guess. The slide leaves its quote line visible — O=125 29/32, Hi=126 12/32, Lo=125 9/32 — and exactly one bar in the bond record carries those three numbers. That fixes the date and makes everything said after it a forecast with four years of out-of-sample data behind it.',
    },
    { kind: 'heading', text: 'The call itself: right' },
    {
      kind: 'rules',
      items: [
        { rule: '"We are basically at a low"', detail: 'Correct. The swing low was 117.59 on 24 October 2022, four weeks before he spoke.' },
        { rule: '"It should go up for about six months"', detail: 'Broadly correct. Bonds ran from 125.44 to 134.44 by 3 April 2023 — +7.2% over 4.6 months — and were still +1.4% at the six-month mark.' },
        { rule: '"The market\u2019s about to go down hard again"', detail: 'Correct, and hard: from that April peak to roughly 105 by October 2023. Four years on the contract is \u221213.5%, having set a new low at 101.16 on 5 October 2026.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'One call is one call',
      text: 'A direction, a rough duration and a sequel, all of them right, on a single trade. That is worth noting and it is not evidence of a method. What follows is the evidence he offered for it, which is testable at a sample size above one.',
    },
    { kind: 'heading', text: 'The 216-week chain: real on his chart, and it broke' },
    {
      kind: 'list',
      items: [
        'On the chart he had, pivot highs 216 weeks apart run six deep: 2001-01-01, 2005-02-07, 2009-03-16, 2013-04-29, 2017-06-19, 2021-07-19. Every link inside \u00b14 weeks. It is a striking picture and it is really there.',
        'It is there at one pivot definition. Swept across fifteen pivot strengths, the chain is six long at strengths 5 and 7 and collapses to one to three everywhere else. That is a result selected by how hard you squint.',
        'The out-of-sample term was due the week of 8 September 2025. The nearest pivot high came on 20 October 2025 \u2014 six weeks late, outside the \u00b14 every earlier link held to. The chain did not continue.',
        'The claim that each decline is bigger than the last does not hold either: the 216-week highs gave \u221221.0%, \u221227.8%, \u221220.5%. Up, then down.',
      ],
    },
    {
      kind: 'table',
      caption: 'The control holds the real pivots fixed \u2014 same count, same types, same distribution of gaps \u2014 and shuffles only their order, so anything left is alignment.',
      head: ['Test', 'Longest run', 'Random reaches it'],
      rows: [
        ['216w highs, his chart, strength 7', '6', '3% of runs'],
        ['\u2026 corrected for the 15 strengths tried', '6', '\u224836%'],
        ['216w highs, full series, strength 7', '6', '12.3%'],
        ['216w highs, full series, strength 13', '3', '58.7%'],
      ],
    },
    { kind: 'heading', text: 'The 246-week mirror: one good pair, no edge' },
    {
      kind: 'list',
      items: [
        'The specific pair holds. 246 weeks before the lecture is late February 2018, and the chart carries a pivot high there against the low he was pointing at. The mirror he described is in the data.',
        'Across the whole series it is a coin flip with a lean. Of all pivot pairs 246 weeks apart, 56\u201367% are mirrored depending on pivot strength, against the 50% you get for nothing.',
        'The daily scan agrees. Pre-specified at 1.57, 3.14 and 4.72 years, swing correlation reads 0.11 to 0.24 \u2014 well under the 0.449 a random walk scores on the same measure.',
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'What this case is actually worth',
      text: 'He made a good call and the reasoning he gave for it does not survive a control. Those are two separate findings and neither cancels the other. The useful lesson is the one the rest of this page keeps arriving at from other directions: a chain of six intervals that looks undeniable on the chart is the kind of thing shuffled pivots produce often enough that you cannot tell them apart \u2014 and the way you find out is to write down the next date and wait, which is exactly what the 8 September 2025 term did for us.',
    },
    {
      kind: 'rules',
      items: [
        { rule: 'Reproduce it', detail: 'python3 cycles/backtest_interval.py --interval 216 --type high --strength 7 --until 2022-11-18' },
        { rule: 'And out of sample', detail: 'python3 cycles/backtest_interval.py --interval 216 --type high --strength 7 --as-of 2022-11-18' },
      ],
    },
  ],
};

/**
 * The step between finding a series and having a cycle.
 *
 * Kept separate from the two bond articles in the catalogue: they are the
 * worked example and its score, this is the rule they are examples of.
 */
const multiplesRule: KbArticle = {
  id: 'multiples-rule',
  title: 'The series is the middle of the work, not the end',
  summary: 'Counting pivots gives you numbers. Multiples of the numbers over 50 are where a cycle length comes from.',
  updated: TODAY,
  body: [
    'A summation chain is not a set of cycle lengths. It is a set of candidates to multiply.',
    {
      kind: 'rules',
      items: [
        { rule: 'Take the terms over 50', detail: 'Below that the interval is too short to repeat enough times to be worth measuring. Smaller terms stay in the chain; they just are not multiplied.' },
        { rule: 'Multiply each by 1, 2, 3, 4, 5', detail: 'The term itself counts as x1 \u2014 sometimes the count already is the cycle.' },
        { rule: 'Test each product as an interval', detail: 'Does it recur high to high, or low to low? That is the only question the multiple has to answer.' },
        { rule: 'Accept a half as well as a whole', detail: 'A product that lands a high on a low is half of the real cycle, so the real one is twice it. Polarity tells you which you have.' },
        { rule: 'Confirm by watching it repeat', detail: 'The multiple is a hypothesis until the chart has done it more than twice.' },
      ],
    },
    { kind: 'heading', text: 'Why a half cycle is still a cycle' },
    {
      kind: 'list',
      items: [
        'The 246-week bond interval is about 4.7 years. Double it and you get 9.3; double again and you get 18.6 \u2014 the lunar nodal period the course ties to the real-estate cycle.',
        'So one interval inverted and another upright can be the same cycle seen at two scales, and when both point the same way that is agreement rather than coincidence.',
        'The ratio of consecutive terms approaches the golden ratio as they grow: 216 \u00f7 134 is 1.612. You cannot see that at the start of a chain \u2014 4, 8, 12, 20 shows nothing \u2014 which is why the course works forward from counts rather than starting from a ratio.',
      ],
    },
    { kind: 'heading', text: 'Start big, then tighten' },
    {
      kind: 'list',
      tight: true,
      items: [
        'Monthly \u2014 whether the next five years go up or down.',
        'Weekly \u2014 where the method starts, and where the big picture is readable.',
        'Daily \u2014 the trading level: up thirteen days, down twelve.',
        'Hourly and below \u2014 swing and intraday, by which point a lot of cycle structure is already in hand.',
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Multiplying is the widest search in this whole method',
      text: 'Four chain terms over the floor, times five, tested upright and mirrored, is forty hypotheses \u2014 against a noise bar measured for one. The indicator prints the candidate count beside whatever it finds for exactly this reason, and colours the row as a lead rather than a finding. What that costs is measured on a real case in \u201cScoring the bond lecture, four years on\u201d.',
    },
    {
      kind: 'callout',
      tone: 'note',
      title: 'The indicator does not reproduce the lecture\u2019s own series',
      text: 'Run on the same weekly bond chart truncated to the day of the lecture, the mechanical chain reads 43, 91, 136, 227, 363, 591 \u2014 not 82, 134, 216. The 134 turns up at most pivot settings and 82 at none of the eight tried. A hand-marked chart and a pivot rule do not pick the same swings, and the gap has been left visible rather than tuned away: fitting the pivot settings until a published answer falls out is how you end up measuring your own assumptions.',
    },
  ],
};

/**
 * The moon section, with its own numbers attached.
 *
 * This one came with a statistic ("you win about 70% of the time"), which is
 * rare enough in the course to be worth taking literally and testing.
 */
const moonCycles: KbArticle = {
  id: 'moon-node-cycles',
  title: 'Moon cycles, and the three lengths people confuse',
  summary: 'Rahu and Ketu conjunctions as swing triggers \u2014 the 70% claim measured, and what survives it.',
  source: 'Market Forecast Mastery \u2014 Allen Reminick; tested with cycles/backtest_moon.py',
  updated: TODAY,
  body: [
    {
      kind: 'table',
      caption: 'Three cycles get called \u201cthe lunar cycle\u201d. A test run on the wrong one tests nothing.',
      head: ['Cycle', 'Length', 'What it is'],
      rows: [
        ['Synodic', '29.53 d', 'New moon to new moon \u2014 what most people mean, because you can see it'],
        ['Sidereal', '27.32 d', 'The moon once round the zodiac'],
        ['Draconic', '27.21 d', 'North node to north node \u2014 the one the course trades'],
      ],
    },
    {
      kind: 'rules',
      items: [
        { rule: 'Rahu', detail: 'The north node. Moon conjunct Rahu is the moon crossing the ecliptic going north.' },
        { rule: 'Ketu', detail: 'The south node, the crossing going south, about a fortnight later.' },
        { rule: 'Finding them needs no zodiac', detail: 'They are the two zeros of the moon\u2019s ecliptic latitude each draconic month \u2014 arithmetic on a timestamp.' },
        { rule: 'What they are for', detail: 'A swing-trade trigger: a date to look at, not a direction to take.' },
      ],
    },
    { kind: 'heading', text: 'The three claims, measured' },
    {
      kind: 'table',
      caption: 'S&P 500, 2010\u20132026, held four weeks. The last column is the whole result.',
      head: ['Horizon', 'Ketu win', 'Rahu win', 'Any day at all'],
      rows: [
        ['1 week', '60.6%', '61.5%', '60.1%'],
        ['2 weeks', '64.2%', '62.8%', '63.5%'],
        ['To the next node', '65.5%', '67.7%', '66.2%'],
        ['4 weeks', '67.3%', '67.3%', '67.2%'],
      ],
    },
    {
      kind: 'list',
      items: [
        '\u201cBuy at Ketu and you win about 70% of the time.\u201d The rate is real \u2014 67.3% over four weeks. Buying on any day at all over four weeks wins 67.2%. The number is the market\u2019s drift over a month, measured at the node.',
        '\u201cRahu is more bearish than bullish.\u201d No. Rahu wins as often as Ketu at every horizon and more at one of them. On the full record since 1928, a randomly-phased schedule beats the real four-week Ketu rate 91% of the time.',
        '\u201cLast month tends to be the opposite.\u201d True, and not lunar. Draconic-month returns carry a real negative lag-1 autocorrelation \u2014 \u22120.159 on the S&P since 2010, \u22120.109 on ES since 2000 \u2014 but cut the same series into 19-bar blocks at an arbitrary phase and it reads \u22120.162, marginally stronger. It is short-horizon mean reversion. Any block of that length does it.',
        '\u201cTwo, four, six and eight months back tend to be the same.\u201d Not found. Every even lag sits inside the shuffle band since 2010, and on the full record the pattern is incoherent \u2014 lag 3 holds, lag 4 goes the wrong way.',
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'The framing outlives the statistics',
      text: 'The lecture is explicit that the conjunction is not a direction \u2014 \u201cit isn\u2019t either\u201d, some months bullish, some bearish, no statistical meaning in a normal market. What it asks is whether the market is repeating what it did a month ago. That question costs nothing to ask and the indicator is built for it: each completed draconic month\u2019s move, and whether it matches the one in progress. What does not survive is the part that got turned into a win rate.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Six rows out of six is rarer than a coin, and still means nothing',
      text: 'The panel marks each earlier month same or opposite against the rule, and a full house of six looks like a 1-in-64 event. It is not, because the rows share boundaries and are not independent: measured across the S&P from 1928, 6/6 turns up on 1.1% of days against the 1.6% coin flips would give, and 0/6 on 1.0% against 1.6% \u2014 the whole distribution is squeezed toward the middle. A panel cut at an arbitrary phase reaches a full house as often or oftener 40% of the time, and what follows a 6/6 day is not distinguishable from what follows any other day. It is a striking thing to look at and it is not a signal.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Daily or finer \u2014 a monthly chart aliases this cycle into fiction',
      text: 'A 27.21-day cycle sampled once every 30.44 days does not come out slow, it comes out aliased: the beat period is 1 \u00f7 |1/27.21 \u2212 1/30.44| = 257 days, about 8.4 months. Run on a monthly chart the first version of the indicator duly marked \u201cRahu\u201d every eight or nine months \u2014 measured gaps of 8.1, 8.9, 8.0, 8.0, 9.0, 9.0 \u2014 and filled its table with confident nonsense. It now refuses anything coarser than weekly and says why. Nyquist wants two samples per cycle, so 13.6-day bars is the floor; weekly clears it and can only place a crossing to the week.',
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'The calendar ahead is the one projection that is not a forecast',
      text: 'Everything else on this panel that points forward has been measured and lands at chance. A node crossing is different in kind: it is astronomy. The ephemeris is checked against five published solar eclipses and lands within minutes of each, and the indicator\u2019s own root-finder was verified against it to the millisecond across six future crossings. So the dates are not in doubt \u2014 new moon 9 Nov 2026 07:04 UT, Rahu 17 Nov 11:45, full moon 24 Nov 14:58, Ketu 30 Nov 03:39. Both cycles are listed, interleaved in date order and each row naming which it belongs to, because the draconic and synodic months are different lengths and run out of step \u2014 which is the distinction the lecture opens by making. What the market does on them is a separate question with a separate answer, and that answer is still: nothing reliable. The calendar exists so the dates can be seen coming, which is what the lecture uses them for. One caveat: the dates are exact, the chart marks are not, because placing a date on a future bar needs an average bar spacing and holidays make that an estimate.',
    },
    {
      kind: 'callout',
      tone: 'note',
      title: 'Why the ephemeris can be trusted here',
      text: 'cycles/moon.py is checked against five published solar eclipses \u2014 a solar eclipse is a new moon at a node, so both routines have to land together. Every new moon comes within nine minutes of the catalogued time and every eclipse carries a node crossing within hours. Measured back from its own roots the draconic month reads 27.2141 days against the book\u2019s 27.2122, and the synodic 29.530567 against 29.530588.',
    },
  ],
};

/**
 * The short-term half of the lunar work: not when a node crossing falls, but
 * what to do with the month between two of them. Separate from
 * `moonCycles` because the claims are different claims and they fail
 * differently — the interval here is sound and the reading of it is not.
 */
const lunarOverlay: KbArticle = {
  id: 'lunar-overlay',
  title: 'The one-month overlay on an hourly chart',
  summary: '444 hours really is a lunar month. Everything the overlay is then read for sits at or below its own neighbours.',
  source: 'Market Forecast Mastery \u2014 Allen Reminick, 23 Sep 2026; tested with cycles/backtest_lunar_overlay.py',
  updated: TODAY,
  body: [
    'Two vertical lines on a 60-minute chart, one lunar month apart, slid along until the older one sits under a turn. The month behind the first line is then read as the template for the month ahead of the second: where its turns fell, which way up it ran, how long each swing lasted. “The moon is the most important short-term indicator.” It is the one piece of the method that operates in hours rather than years, and until now it was the one piece that had never been measured, because every price file in this project was daily.',
    { kind: 'heading', text: 'The interval is right, and it is not the obvious one' },
    {
      kind: 'table',
      caption: 'ES hourly, 13,694 bars, Jun 2024 \u2192 Nov 2026. Bar counts are the window whose median span matches the month \u2014 not an average bars-per-day, which weekends dilute by four days.',
      head: ['Month', 'Length', 'Bars on a 23-hour session'],
      rows: [
        ['Draconic', '27.2122 d', '425'],
        ['Sidereal', '27.3217 d', '428'],
        ['Synodic', '29.5306 d', '472'],
        ['The lecture\u2019s count', '28.04 d', '444'],
      ],
    },
    {
      kind: 'list',
      items: [
        '444 bars span 28.04 calendar days, which is the sidereal month to within 17 hours and the draconic to within 20. It is emphatically not the synodic month, which wants 472.',
        'That is the right answer for the right reason: the course trades node crossings, and the node month is the draconic one. A round number arrived at by eye on a chart landed within a day of the astronomy.',
        '\u201cThe number of bars can be a little bit less one month, a little bit more another.\u201d True and quantified. A month of 23-hour sessions with no holiday is 449 bars, and every closed session takes 23 off \u2014 which is exactly the 444-to-449 spread.',
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: '444 is a count of futures hours, not a count of bars',
      text: 'The number only means a lunar month on a nearly round-the-clock session. On QQQ\u2019s regular hours the same file averages 7.0 bars a session, so 444 of them span 92 days \u2014 3.4 lunar months. Anyone carrying the number across to a cash-hours chart is overlaying a quarter and calling it a month. The script refuses to name a month when the closest one is more than two days out, and says what the count actually spans instead.',
    },
    { kind: 'heading', text: 'The control is the offset\u2019s own neighbourhood' },
    'Three things are then read off the overlay, and each is a claim. Turns line up — “this low over here … it’s within a few hours of that high”. The month repeats upside down, and the month before it right side up. And duration carries across: “because this rally lasted longer, it indicates we’re probably going to go down further, or at least longer.”',
    'Each is scored against every lag from 300 to 620 bars, with the neighbourhood of the real one excluded. A nearby lag sees nearly the same bars, nearly the same volatility and nearly the same number of pivots, so if one month back is special, 444 has to beat 441 and 447 and 500 — not merely score well in isolation.',
    {
      kind: 'table',
      caption: 'Pivots at strength 6 (one every 10 bars), matched within \u00b16 hours. 29 lunar months of data.',
      head: ['Claim', 'At 444', 'Band median', 'Rank in band'],
      rows: [
        ['Turns line up a month apart', '84.5% matched', '85.3%', '21st percentile'],
        ['Last month runs opposite (lag 1)', '\u22120.140', '\u22120.054', '76th'],
        ['Month before runs the same way (lag 2)', '\u22120.173', '\u22120.151', '45th'],
        ['Swing length carries across', '\u22120.050', '\u22120.007', '7th'],
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'The overlay cannot tell you which way up to read it',
      text: 'Of the turns that do match a month back, 51% are the same kind of turn and 49% the opposite — and that split stays between 44% and 53% across every pivot definition tried. This is the structural objection, and it is worse than a weak result. The whole procedure is: find the alignment, decide whether the month is running upright or inverted, then project the next turn from it. If the alignment itself is a coin flip on that question, the second step has nothing to read, and a template that can be used either way up fits any outcome after the fact. Watch the lecture do it — the first overlay is upside down, the second is right side up, and whichever one the market then follows is the one that worked.',
    },
    { kind: 'heading', text: 'And the two pivot claims move with the pivot definition' },
    {
      kind: 'table',
      caption: '444\u2019s rank inside its own band, at twelve ways of defining a turn. Same data, same lag, same control.',
      head: ['Strength', 'Window', 'Turns matched', 'Rank', 'Upright', 'Duration corr', 'Rank'],
      rows: [
        ['3', '\u00b13 h', '87.2%', '72nd', '49%', '\u22120.058', '0th'],
        ['3', '\u00b16 h', '98.4%', '83rd', '50%', '\u22120.021', '20th'],
        ['3', '\u00b112 h', '100.0%', '30th', '50%', '\u22120.024', '13th'],
        ['6', '\u00b13 h', '59.8%', '36th', '51%', '\u22120.069', '3rd'],
        ['6', '\u00b16 h', '84.5%', '21st', '51%', '\u22120.050', '7th'],
        ['6', '\u00b112 h', '98.7%', '66th', '50%', '\u22120.040', '9th'],
        ['12', '\u00b13 h', '33.5%', '19th', '48%', '\u22120.047', '25th'],
        ['12', '\u00b16 h', '59.4%', '19th', '48%', '\u22120.024', '34th'],
        ['12', '\u00b112 h', '91.8%', '90th', '49%', '+0.022', '69th'],
        ['24', '\u00b13 h', '15.0%', '19th', '53%', '+0.223', '91st'],
        ['24', '\u00b16 h', '33.3%', '67th', '44%', '+0.024', '58th'],
        ['24', '\u00b112 h', '59.0%', '83rd', '44%', '+0.037', '62nd'],
      ],
    },
    {
      kind: 'list',
      items: [
        'The alignment rank runs from the 19th percentile to the 90th and the duration rank from the 0th to the 91st. Both are whatever the two knobs are set to. Nothing that moves like that is a property of the market.',
        'The 100.0% cell is the lesson in one number: at strength 3 a pivot turns up every few bars, so a \u00b112-hour window catches one every single time. A hit rate that cannot go below 100% is not measuring anything, and the raw rates in the lecture are read off exactly that kind of window.',
        'The duration claim fails on sign as well as on strength. At the settings where there is enough data to mean anything the correlation is negative \u2014 a longer swing a month back goes with a marginally shorter one now, the opposite of the inference drawn from it. The one strongly positive cell, +0.223, rests on 51 matched swings.',
        'Only the strength-24 rows can even be called sparse-but-suggestive, and they disagree with each other.',
      ],
    },
    { kind: 'heading', text: 'The one number that does not move, and what it is' },
    {
      kind: 'list',
      items: [
        'The lag-1 block correlation needs no pivots, so it is the same at every setting: \u22120.140 at 444 bars, and \u22120.231 at the draconic 425, against a band median of \u22120.054. Of the four claims it is the only one that ranks well.',
        'It is also the one already accounted for. The daily work found the same negative lag-1 on the S&P and on ES, and found that cutting either series into blocks of that length at an arbitrary phase reads marginally stronger. It is short-horizon mean reversion; every lag in the 300\u2013620 band is negative.',
        'And the sample is 30 blocks. The standard error on a correlation from 30 points is about 0.18, so \u22120.140 is inside one standard error of zero. Two years of hourly bars cannot resolve this, in either direction.',
        'The lag-2 claim \u2014 the month before last repeating right side up \u2014 asks for a positive number. It measures \u22120.173 at 444 and \u22120.017 at the draconic lag. Not weak: the wrong sign.',
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Gold reverses the only claim that survived on ES',
      text: 'Gold trades the same 23-hour session, so 444 bars is a lunar month there too — 28.25 days. Its lag-1 correlation at 444 is +0.071 against a band median of +0.057: positive, where the claim needs negative, and no better than its neighbours. QQQ at its own draconic lag reads −0.043 against a band median of −0.417, which puts the lunar lag at the 2nd percentile — less inverted than 98% of the lags around it. A short-term indicator that is “the most important” one would not change sign between the E-mini and gold.',
    },
    {
      kind: 'callout',
      tone: 'note',
      title: 'The one roadmap it has produced did better than this',
      text: 'Measured over 29 months the overlay is indistinguishable from its neighbours, and then the four-turn roadmap called from it on 23 September 2026 hit three turns, two in the exact session, at about one-in-ten against the same shape anchored elsewhere. That is scored in full in the forecast journal. It does not overturn anything here — one favourable draw is what a one-in-ten result means, and this is a sample of one — but it is the reason the honest instruction below is “not on this evidence” rather than “never”, and the reason the journal is being kept.',
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'What survives',
      text: 'The arithmetic, and the discipline. 444 hours is a lunar month on a futures session to within a day, the holiday variance is real, and the habit of asking every week whether this month is repeating the last one costs nothing and keeps a trader looking at the chart rather than at the news. What does not survive is any use of the answer on this evidence: the turns do not align better than neighbouring lags, the upright-or-inverted reading is a coin flip, the duration inference has the wrong sign, and the one correlation that ranks well is mean reversion that any block of that length produces. Use the overlay as a prompt to look, and keep sizing off what it says about a turn until there are enough scored roadmaps to argue with these numbers.',
    },
  ],
};

/**
 * Our own call, and the first on the register written before its window
 * opened. Included because the standing complaint against both other entries
 * is that neither said what would prove it wrong, and making that complaint
 * without submitting to it would be worthless.
 */
const forecastNov21: KbArticle = {
  id: 'forecast-2026-11-21',
  title: '21 November 2026 \u2014 our own call, pre-registered',
  summary: 'After an 8.6% week: a lower low first, then a higher month. Both predictions landed; the confirmation level misled.',
  source: 'cycles/calls.json, graded by cycles/score_calls.py',
  updated: TODAY_DEC27,
  body: [
    'Both other entries in this journal are marked down for the same thing: neither said what would prove it wrong. Making that complaint and then declining to submit to it would be worth nothing, so this is a call on the register, written before its window opened, with its levels and dates fixed and a scorer that grades it without reading a word of prose.',
    { kind: 'heading', text: 'The question, and the only part of it with a real sample' },
    'The S&P fell 8.61% in the five sessions to 20 November and closed at 6,910.39, near the low of the day. Did it bottom? That condition — a five-session fall at least that steep that is also a 40-day low — has occurred 103 times since 1928, which is the one piece of evidence here with a sample worth the name.',
    {
      kind: 'table',
      caption: 'S&P 500, 1928\u20132026. What followed the 103 prior sessions matching Friday\u2019s condition.',
      head: ['Measure', 'Value'],
      rows: [
        ['Friday was the final low (no lower close in 63 sessions)', '16%'],
        ['A lower close within 5 sessions', '66%'],
        ['A lower close within 21 sessions', '77%'],
        ['Median return, 21 sessions', '+3.87%'],
        ['Median return, 63 sessions', '+7.20%'],
        ['Median further fall before the eventual low', '\u22126.2%'],
        ['25th percentile of that further fall', '\u221219.3%'],
      ],
    },
    {
      kind: 'list',
      items: [
        'The two halves are not in conflict. The usual shape is a lower low first and a higher price a month later: three in four make a new low inside three weeks, and two in three are higher after one month.',
        'Friday\u2019s particular shape \u2014 five straight down closes, the worst of them last \u2014 was tested as a refinement and does not discriminate: 13% against 17% for “this was the low”. No edge, so none is claimed.',
        'The left tail is the real risk. A quarter of these cases fell another 19% or more before bottoming, and 9 and 11 March 2020 are both in the sample. A 16% chance of having bottomed is not a 16% chance of a mild outcome.',
      ],
    },
    { kind: 'heading', text: 'What the repository\u2019s own tools add, which is very little' },
    {
      kind: 'rules',
      items: [
        { rule: 'The named cycles: discount heavily', detail: 'Six of seven project higher over ten sessions, median +2.2%. The same ensemble was bullish going into last week, where ten of twelve projections called up into the decline. A tool with no demonstrated ability to flag a fall is not evidence when it fails to flag one.' },
        { rule: 'The 6.8-year offset: note, do not trade', detail: 'The only one that called the decline. It projects +4.5% into mid-December and then −13% by late December — because its analog window ends on 29 January 2020 and it is transposing the COVID crash onto the calendar. Interesting; measured at chance; n of 1.' },
        { rule: 'The lunar overlay: nothing', detail: 'The month one lunar month back drifted slightly up. Whether to read that upright or inverted is the 51/49 coin flip measured elsewhere on these pages, so it yields no direction at all.' },
        { rule: 'The Gann divisions: nothing', detail: '25 and 27 November and 11 December are division dates on the two squares. Measured at the same hit rate as dates drawn out of a hat.' },
      ],
    },
    { kind: 'heading', text: 'The call, as lodged' },
    {
      kind: 'table',
      caption: 'From cycles/calls.json. Graded by cycles/score_calls.py against closing prices \u2014 no interpretation at scoring time.',
      head: ['Role', 'Check', 'Resolves'],
      rows: [
        ['Prediction', 'A close below 6,910.39 before 18 Dec', 'the 77% base rate'],
        ['Prediction', 'Higher than 6,910.39 twenty-one sessions out', '22 Dec'],
        ['Confirmation', 'A close back above 7,175.83 before 18 Dec', 'would settle it early'],
        ['Invalidation', 'A close below 6,220 voids the read', 'the fat-tail branch'],
      ],
    },
    { kind: 'heading', text: 'How it resolved, on prices through 24 December' },
    {
      kind: 'table',
      caption: 'S&P 500 closes, graded by cycles/score_calls.py. The checks are unchanged since 21 November.',
      head: ['Check', 'Result', 'What happened'],
      rows: [
        ['A close below 6,910.39 before 18 Dec', 'Hit', '6,893.46 on 15 Dec'],
        ['Higher than 6,910.39 on 22 Dec', 'Hit', '7,318.07, up 5.9%'],
        ['A close above 7,175.83 before 18 Dec', 'Triggered', '7,237.17 on 23 Nov'],
        ['A close below 6,220 voids the read', 'Open to 29 Jan', 'Lowest close so far 6,893.46'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Two of two, and the confirmation level was still wrong',
      text: 'The close above 7,175.83 was meant to confirm that the low was in. It triggered on the first session, and the market then closed below the 20 November low on 15 December. Anyone who treated it as an all-clear was early by three weeks. The two predictions were base rates of roughly three in four and two in three, so both landing is an ordinary outcome and not evidence of skill.',
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'What this is and is not',
      text: 'It is a base rate with levels attached, not a forecast derived from any cycle on this site — the cycle work contributed essentially nothing to it and the write-up says so rather than borrowing its authority. It can be wrong in both directions at once: the market can make a lower low and still be lower in a month, which would score one prediction right and one wrong. That is the point of splitting them. The honest summary is that the asymmetry has shifted — late in a decline rather than early — and that a 16% chance of having bottomed on Friday is a statement about a distribution with a long left tail, not a forecast of a mild outcome.',
    },
    {
      kind: 'callout',
      tone: 'note',
      title: 'Why the register exists',
      text: 'cycles/calls.json holds every dated call on this record, each with its checks fixed before its window opened, and cycles/score_calls.py grades them from price data alone. Four primitives cover what these forecasts actually assert — a close above or below a level by a date, the sign of a move, and a turn on a date. A check that needs interpreting is a check that can be reinterpreted afterwards, which is how the Reminick entry came to be scored at 3 of 4 on one basis and 2 of 4 on another. The register records the basis on the call, in advance, and prints both answers.',
    },
  ],
};

/**
 * The overlay's own forward row, scored at last. Separate from the two
 * journal entries because those score what a person said; this scores what
 * this repository's own tool said, which is the harder and more useful test.
 */
const projectionScorecard: KbArticle = {
  id: 'projection-scorecard',
  title: 'What our own overlays projected, and what arrived',
  summary: 'The weekly scan rewrites itself, so it could never be wrong. Git kept the old copies \u2014 here they are, scored.',
  source: 'cycles/score_projections.py, read back from the git history of public/cycles/*_named.json',
  updated: TODAY_DEC27,
  body: [
    'Every other overlay on these pages is drawn from today. The workflow rewrites the scan in place each week, so the projected path always starts at the last bar and has never yet had the chance to be wrong. That is a comfortable way to run a forecasting tool and a useless one. Git kept every earlier version of those files, which means the record existed all along and only had to be read back out.',
    { kind: 'heading', text: 'Seven forecast dates, scored through 24 December' },
    { kind: 'scorecard', series: 'GSPC',
      caption: 'Each named cycle\u2019s projection from the chosen date, dashed, against the S&P that followed, solid. Both share the anchor close, so the gap between them is the error in points.' },
    {
      kind: 'table',
      caption: 'S&P 500. Each weekly scan, scored from its own date to 24 December 2026.',
      head: ['Made', 'Cycles', 'Called up', 'Called down', 'Actual', 'Direction right'],
      rows: [
        ['6 Nov', '5', '3', '2', '+0.7%', '3 of 5'],
        ['13 Nov', '7', '5', '2', '\u22121.7%', '2 of 7'],
        ['20 Nov', '7', '4', '3', '+7.5%', '4 of 7'],
        ['27 Nov', '7', '4', '3', '+1.8%', '4 of 7'],
        ['4 Dec', '7', '4', '3', '+1.8%', '4 of 7'],
        ['11 Dec', '7', '3', '4', '+5.2%', '3 of 7'],
        ['18 Dec', '7', '3', '4', '+1.8%', '3 of 7'],
      ],
    },
    {
      kind: 'list',
      items: [
        'Direction was right on 23 of 47 projections, 49%. Always saying “up” would have scored 85% on the same windows. Mean daily correlation is +0.02.',
        'The 6.8-year offset, the one that called the November fall, was projecting a drop of 12\u201315% by 24 December from its 27 November to 11 December scans. The market rose from all three dates.',
        'The 78.5-year offset has the best record so far: direction right 5 times in 6, daily correlation +0.35. All seven windows end on the same day and overlap, so this is closer to one test than to six.',
      ],
    },
    { kind: 'heading', text: 'As it stood on 21 November: the first two windows' },
    {
      kind: 'table',
      caption: 'Projections made on 6 and 13 November 2026, scored through 20 November.',
      head: ['Made', 'Cycles', 'Called up', 'Called down', 'Actual', 'Direction right'],
      rows: [
        ['6 Nov', '5', '4', '1', '\u22126.3%', '1 of 5'],
        ['13 Nov', '7', '6', '1', '\u22128.6%', '1 of 7'],
      ],
    },
    {
      kind: 'list',
      items: [
        'Ten of twelve projections called the market up into a decline that ran \u22128.6% in the week to 20 November \u2014 the worst 0.7% of all five-session returns since 1928.',
        'The same cycle got it right both times, and it is the only one that did: the 6.8-year offset, which projected \u22120.5% and then \u22121.9%. It was right about the sign and nowhere near the size.',
        'Mean daily correlation across all twelve is \u22120.01. The projected day-to-day shape carries no information about the real one.',
        'The 60-year cycle scores +0.82 daily correlation on one five-bar window, which is five numbers and means nothing. It is in the table because leaving out the flattering noise would be as dishonest as quoting it.',
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Two forecast dates is not a verdict on anything',
      text: 'Twelve projections from two snapshots, both of which happened to land in front of the same decline, are one event sampled twice — not twelve independent tests. If the market had risen instead, ten of twelve would have looked prescient on exactly as little evidence. The per-cycle rows are printed so the record accumulates somewhere, not because they can yet be read. What this page is actually worth today is the machinery: from now on every weekly scan leaves a scored copy behind, and in a year the table will mean something.',
    },
    { kind: 'heading', text: 'Which years align best, by the two answers that disagree' },
    {
      kind: 'table',
      caption: 'S&P 500, window 25 Feb 2025 \u2192 20 Nov 2026. R9 puts swing correlation above price correlation; the headline column is the one to trust least.',
      head: ['Offset', 'Analog window', 'Swing corr', 'Price corr', 'Projects'],
      rows: [
        ['6.80 yr', 'May 2018 \u2192 Jan 2020', '+0.351', '+0.619', '+18.0%'],
        ['28.00 yr', 'Feb 1997 \u2192 Nov 1998', '+0.324', '+0.872', '+16.1%'],
        ['60.00 yr', 'Feb 1965 \u2192 Oct 1966', '+0.298', '\u22120.310', '+32.6%'],
        ['78.50 yr', 'Jul 1946 \u2192 Apr 1948', '+0.260', '\u22120.518', '\u22122.4%'],
        ['22.00 yr', 'Feb 2003 \u2192 Nov 2004', '+0.028', '+0.850', '+1.3%'],
        ['11.65 yr', 'Jun 2013 \u2192 Mar 2015', '\u22120.024', '+0.919', '\u221214.5%'],
        ['4.00 yr', 'Feb 2021 \u2192 Nov 2022', '\u22120.160', '\u22120.233', '+12.8%'],
      ],
    },
    {
      kind: 'list',
      items: [
        'By price correlation \u2014 the number every slide quotes \u2014 the best fit is 11.65 years at 0.919. By swing correlation it is the second worst of the seven. A random walk scores 0.947 on price correlation, which is the whole reason R9 ranks it last.',
        'By swing correlation, which asks whether the two windows turn together, 6.8 years leads at +0.351. That it is also the only offset that called the recent decline is worth exactly one raised eyebrow and no more \u2014 two windows.',
        'The seven offsets project between \u221214.5% and +32.6% over the next 230 sessions. R5 says the composite is the forecast and this is what disagreement looks like: no usable direction, which is itself the reading.',
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'Where the 6.8-year analog is pointing, and why to be careful with it',
      text: 'Its window ends on 29 January 2020. The path it projects forward is therefore the first half of 2020 — a few quiet weeks, then the February crash, then the recovery that makes its 230-bar net come out at +18%. That is why it called the last fortnight down while every other offset called it up, and it is also why the +18% headline is misleading: the shape it is projecting is a crash followed by a V, not a climb. If the alignment holds it says the worst is immediately ahead and the recovery after it is fast. If it does not hold, it is one offset out of seven, leading a ranking on a metric whose whole band spans 0.35, with two scored windows behind it. Both sentences are true and the second one is the one to size positions on.',
    },
    {
      kind: 'callout',
      tone: 'note',
      title: 'How this stays honest',
      text: 'cycles/score_projections.py walks the git history of the scan files, takes each snapshot\u2019s forward path, and compares it with the prices that have since arrived — scoring only the part of the horizon that has actually elapsed, so a 230-bar path made a fortnight ago is judged on ten bars and no more. The workflow now runs it every week and commits the result, so the record grows by itself and cannot be quietly revised. The baseline printed beside the direction rate is what “always up” would have scored on the same windows; both windows so far were down, which makes that baseline degenerate and the comparison meaningless until the record holds some of each. The script says so rather than flattering itself.',
    },
  ],
};

/**
 * The forward-looking row, scored. Separate article because it is a result
 * about the tool rather than about the course.
 */
const projectionScored: KbArticle = {
  id: 'projection-at-chance',
  title: 'The projected turn dates land at chance',
  summary: 'The indicator\u2019s one forward-looking number, measured against later turns on four indices.',
  source: 'cycles/backtest_projection.py',
  updated: TODAY,
  body: [
    'Everything else the panel shows describes the past. One row does not: the projection step, which names the bar where the next turn is due. It was never measured. It is now.',
    { kind: 'heading', text: 'The control is the whole test' },
    {
      kind: 'list',
      items: [
        'A hit allows 2% of the offset, so a 427-bar projection gets a \u00b18-bar window and an 11-bar one gets \u00b11.',
        'A strength-5 pivot turns up every nine bars, so the wide window catches one almost regardless.',
        'Measured that way the projection scores 89%, which looks superb. Random future bars judged at the same tolerance score 90%.',
        'So every projection is compared against random bars at its own tolerance \u2014 not against a single flat baseline.',
      ],
    },
    {
      kind: 'table',
      caption: 'Pooled over four indices and four definitions of what counts as a turn, walking forward so nothing is fitted on data it then predicts.',
      head: ['Projection', 'Hit rate', 'Chance, same tolerances', 'Edge', 'n'],
      rows: [
        ['Constant step (what the code does)', '55.9%', '56.4%', '\u22120.5 pts', '9,940'],
        ['Mirrored chain (what its comment claimed)', '36.5%', '36.9%', '\u22120.4 pts', '20,672'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'One cell looked promising and was the control being too thin',
      text: 'ES against major turns came in at +8.1 points, which would have been the best forward result in this whole project. It was an artifact of drawing a single random bar per projection as the control. At 25 draws the same cell reads +3.1 and its neighbours go negative, and the pooled figure is \u22120.5 on nearly ten thousand projections. A noisy control does not bias a comparison on average \u2014 it just scatters it, and scatter is what gets read as a finding.',
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'What happens to the row',
      text: 'It still prints its number and still draws its dashed lines, because a date to watch costs nothing. It is printed in plain grey rather than the projection colour and carries \u201c\u00b7 lands at chance\u201d, so the one unscored thing on the panel is no longer the one thing that looks like a forecast. The chain scoring and the agreement ribbon are measured separately and are not what this touches.',
    },
    {
      kind: 'callout',
      tone: 'note',
      title: 'Why the series cannot simply be run forward',
      text: 'The counts measure back from the anchor and the gaps between turns contract into it \u2014 on a chain of 11, 27, 38, 64, 100, 164, 261, 427 they run 166, 97, 64, 36, 26, 11, 16, 11. Read forward the recursion collapses one step past the anchor: 27 = 11 + 16, then 11 = 16 + (\u22125). There is no next term, which is why the code repeats the widest gap instead, and why its comment claiming a mirror was describing something that was never implemented.',
    },
  ],
};

// ── Using a forecast ──

const rulesOfAnalysis: KbArticle = {
  id: 'rules-of-analysis',
  title: 'The rules, in order',
  summary: 'The whole method as ten rules.',
  source: 'Distilled from the course; the long form is cycles/METHOD.md',
  updated: TODAY,
  body: [
    { kind: 'heading', text: 'Finding a cycle' },
    {
      kind: 'rules',
      items: [
        { rule: 'R1 — A window must be long enough to be hard to fit', detail: 'Five months will match something by accident. Twenty-two months containing a sequence of highs and lows is a real test. The course uses eleven months to seven years.' },
        { rule: 'R2 — A match that turns beats a match that trends', detail: 'Two rising stretches correlate for no reason. Two that fall, base and turn together have to agree about the turn.' },
        { rule: 'R3 — The repeat must be non-reflexive', detail: 'Nobody trades off 1962. A pattern that could be produced by people watching the same chart is not evidence of a cycle.' },
        { rule: 'R7 — Pre-specify the interval', detail: 'Testing one the course names is a single hypothesis. The best of twelve thousand searched offsets is not.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'R9 — the scoring order, most often got backwards',
      text: 'Worst epoch first, then swing correlation, then daily returns, and price correlation last. The headline number on every slide is the least informative of the four: a random walk scores 0.947 on it.',
    },
    { kind: 'heading', text: 'Reading one' },
    {
      kind: 'rules',
      items: [
        { rule: 'R4 — Direction and swing, not day by day', detail: 'What repeats is the general direction and shape. Any use needing an exact day or level is misusing it.' },
        { rule: 'R5 — The composite is the forecast', detail: 'Not any single cycle. Agreement stacks the odds; disagreement forecasts chop; all pointing down forecasts a decline.' },
        { rule: 'R6 — Long cycle for bias, short cycle for timing', detail: 'The 60-year clock says which side to work for a year. A four-year or eleven-month cycle says whether the next three months are up.' },
      ],
    },
    { kind: 'heading', text: 'Trading one' },
    {
      kind: 'rules',
      items: [
        { rule: 'R8 — The analog gives conviction, not entries', detail: 'The trade is still taken on a level, a reaction and a stop. The roadmap buys the nerve to act on a valid trigger before it is obvious.' },
        { rule: 'R10 — Know what would void it, before entering', detail: '“The 60-year analog says up into 2027” is not tradeable. “Long while the October low holds, void below it” is.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'note',
      title: 'And one that is not a rule',
      text: 'The lectures argue the driver is not human — nobody is looking at 1962, so the surface reason given for a move is a story attached afterwards. That is the course’s position on why cycles exist. Nothing here depends on it: the scanner measures whether a pattern repeats, not why.',
    },
  ],
};

const usingForecasts: KbArticle = {
  id: 'using-a-cycle-forecast',
  title: 'What a forecast can and cannot do',
  summary: 'What a roadmap can and cannot tell you, and the traps — statistical and emotional.',
  source: 'the control runs in cycles/README.md',
  updated: TODAY,
  body: [
    { kind: 'heading', text: 'What it is' },
    {
      kind: 'list',
      items: [
        'A roadmap of direction and timing windows. Not a price, not a date, not a prediction.',
        'It changes the bias, not the entry — the cycle decides which side to work, the checklist decides whether there is a trade today.',
        'Never trade one without a stop. Ninety percent accurate means it fails one time in ten, and those are the years everyone remembers.',
        'Separate being right about price from being right about timing. A target with no date is not a plan.',
      ],
    },
    { kind: 'heading', text: 'The statistical traps' },
    { kind: 'demo', id: 'noise' },
    {
      kind: 'list',
      items: [
        'Price correlation is nearly worthless alone — the demo above makes one near 0.9 out of random numbers, on command.',
        'Ranking is no better: that false match also lands in the top 0.01% of twelve thousand offsets, because that is what a search over twelve thousand hypotheses does.',
        'Gate on swing correlation and worst epoch. In the controls they read 0.875 and +0.79 for a real cycle against 0.449 and −0.01 for noise.',
        'Pre-specify. Naming the interval in advance removed the false positive entirely.',
        'Distrust hindsight alignment — a forecast that existed before the outcome is worth more than a match found after it.',
      ],
    },
    'The first run against real markets said the same thing. An open search over seven markets:',
    {
      kind: 'table',
      head: ['Market', 'Best offset', 'Price', 'Swing', 'Worst epoch'],
      rows: [
        ['Russell 2000', '12.4 years', '0.959', '0.295', '−0.80'],
        ['S&P 500', '12.4 years', '0.957', '0.218', '−0.92'],
        ['Dow', '30.3 years', '0.953', '0.389', 'untestable'],
        ['Nasdaq 100', '11.8 years', '0.948', '−0.082', '−0.88'],
        ['Nasdaq Composite', '32.6 years', '0.947', '0.009', '−0.52'],
        ['Gold', '19.7 years', '0.921', '0.544', 'untestable'],
        ['Crude oil', '8.3 years', '0.808', '0.307', '−0.27'],
        ['— random walk, for comparison', '50.2 years', '0.947', '0.449', '−0.01'],
      ],
      caption: '440-day window, from cycles/REPORT.md. The last row has no cycle in it and beats five of the real markets.',
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'Searching finds a cycle whether or not there is one',
      text: 'Seven real markets produced 0.81 to 0.96 on price; the random walk scored 0.947. On the measures that can tell the difference, the real markets did no better. This does not disprove the named cycles — it means an open search cannot establish them.',
    },
    { kind: 'heading', text: 'Before entering' },
    {
      kind: 'list',
      ordered: true,
      items: [
        'Check the cycle was named in advance, not found by searching.',
        'Check the swing correlation and the worst epoch, not the headline number.',
        'Wait for the chart to give a level, a reaction and a closed-candle confirmation.',
        'Set the stop and target first. Size for the roadmap being void.',
        'Write down what would prove it wrong, and log the forecast with its date.',
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The worked example of all of this failing',
      text: 'In “The S&P short cycles” above: the best-scoring interval on the board, pre-specified and tested as of the day the claim was made, called a rally into late 2022 while the index fell 11%.',
    },
    { kind: 'heading', text: 'The emotional failure mode' },
    {
      kind: 'list',
      items: [
        'Newton made a fortune in the 1720 bubble, took profits, watched it climb, bought back near the top and was destroyed.',
        'Druckenmiller did the same in 1999–2000: out with the gains, back in as the melt-up continued, caught at the top.',
        'A roadmap only helps if it is followed when the tape feels wrong — and abandoned when its stated invalidation trips, not when it merely becomes uncomfortable.',
      ],
    },
    {
      kind: 'callout',
      tone: 'note',
      title: 'A cycle belongs to a market',
      text: '60 and 78.5 years are equity clocks, 17 and 19 are crude’s, 24.5 is gold’s. Do not carry an interval across markets because the number is familiar — test it where you intend to trade it.',
    },
  ],
};

// ── Glossary ──

const cycleGlossary: KbArticle = {
  id: 'glossary-cycles',
  title: 'Cycle terms',
  summary: 'The vocabulary used across these pages.',
  updated: TODAY,
  body: [
    {
      kind: 'rules',
      items: [
        { rule: 'Analog', detail: 'The stretch of past history the present is compared with. The grey line on the slides.' },
        { rule: 'Lag, or offset', detail: 'How far back the analog sits. A 60-year cycle is a lag of about 15,120 trading days.' },
        { rule: 'Window', detail: 'How much history is compared at once. The Dow slide used ~440 trading days, roughly 22 months.' },
        { rule: 'CS / CE', detail: 'Cycle start and cycle end, the markers at the edges of the course’s charts.' },
        { rule: 'Interval of repetition', detail: 'The distance between a pattern and its repeat. Locating it is what the Slide Technique does.' },
        { rule: 'corr — price correlation', detail: 'Pearson on closing prices. The number quoted on the slides. Unaffected by the 0–100 rescaling. Weak evidence alone.' },
        { rule: 'swingCorr', detail: 'Correlation of monthly (21-bar) returns. Whether the two paths move together swing by swing. The score to gate on.' },
        { rule: 'retCorr', detail: 'The same on daily returns. Stricter than the claim; useful as a floor.' },
        { rule: 'Epoch stability', detail: 'Re-scoring the same lag at earlier anchor points. Reported as heldMean and heldMin.' },
        { rule: 'Pre-specified vs searched', detail: 'Whether the interval was named in advance or found by scanning thousands of offsets. The first is strong evidence, the second nearly none.' },
        { rule: 'Composite', detail: 'Several cycles read together. The forecast is where independent clocks agree.' },
        { rule: 'Harmonic', detail: 'A cycle that is a simple fraction or multiple of another: 78.5 is half of 157, which is half of 314.' },
        { rule: 'Metonic cycle', detail: '19 years, after Meton of Athens (c. 432 BC). 19 solar years ≈ 235 lunar months, so moon phases repeat on the same dates.' },
        { rule: 'Lunar nodal / Saros', detail: '18.6 years (where eclipses can occur) and 18.03 years (when one repeats). Often folded into “the eclipse cycle” with the Metonic 19 — three different periods.' },
        { rule: 'Preparatory period', detail: 'The stretch before an event in which the analog already matches. In crude, the ten months before both wars.' },
        { rule: 'Secular bear', detail: 'A decade-scale period with no sustained advance — 1929–42, 1966–82 — as distinct from a single sharp decline.' },
      ],
    },
  ],
};

/**
 * The chapters, in reading order. The page renders them as one continuous
 * document, so this array is the order of the story: the premise, the fork
 * in method, how we search, what the search found, the rules that came out
 * of it, how to use them, and then reference.
 */
/**
 * A second source, and a different school: Gann calendar squares and
 * planetary aspects rather than Baumring analogs. Worth its own article
 * because the claims are specified far more tightly than the course's —
 * tightly enough to generate every date for the next century — which makes
 * them the easiest thing in this project to test and the hardest to wriggle
 * out of afterwards.
 */
const gannSquare: KbArticle = {
  id: 'gann-calendar-square',
  title: 'The Gann calendar square, tested on 99 years',
  summary: 'A timing grid specified to the day and testable in bulk \u2014 and it finds turns at the rate dates drawn out of a hat do.',
  source: 'AstroTimeCycles.com \u2014 Michael Chalek, Market Update 15 Nov 2026; tested with cycles/backtest_gann_square.py',
  updated: TODAY_NOV21,
  body: [
    'A different author and a different lineage from the rest of these pages — Gann’s calendar squares and planetary aspects rather than Baumring’s analogs. It is included because of a property the course material does not have: the central tool is specified to the day. A span of calendar days is drawn from an anchor, divided into eight minor squares and those into quarters, and the result is a grid of candidate reversal dates with nothing discretionary in it. Given the anchor, every division for the next hundred years is already fixed. That is rare and valuable, and it is exactly what makes the method testable in bulk.',
    { kind: 'heading', text: 'The two squares' },
    {
      kind: 'rules',
      items: [
        { rule: 'The 64-day square', detail: 'Eight minor squares of eight calendar days, on a 32-step grid giving two-day segments. Quarter and halfway subdivisions are read as candidate turns. Its anchor is chosen by the author — the one discretionary element.' },
        { rule: 'The 88-day square', detail: 'Anchored on the equinox, eight minor squares of eleven days: 88 = 8 × 11 = 4 × 22, with 22 as the “Master Time Factor”. The 88 days are Mercury’s orbital period. Its anchor is astronomical, so this one has no free parameter at all.' },
        { rule: 'The weighting claim', detail: '“I generally assign the greatest weight to the quarter divisions as potential reversal points. Prices also show reactions near the halfway subdivisions.” Quarters and halfways are therefore scored separately below.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'note',
      title: 'The implementation was checked against the author\u2019s own published table',
      text: 'The 15 November update prints all seventeen division dates of its 64-day square, 8 October to 11 December 2026. The generator here reproduces that list exactly — same dates, same labels, quarter for quarter and halfway for halfway. Anchoring the 88-day square on the September equinox likewise lands on the published 22 September to 19 December span. So what follows tests the author’s grid, not an approximation of it. One wrinkle: the 2026 September equinox falls at 00:05 UT on the 23rd, which is the evening of the 22nd in New York, and the update anchors on the 22nd. At a tolerance of a day either way it makes no difference.',
    },
    { kind: 'heading', text: 'The test, and the control' },
    'Every equinox and solstice from 1928 to 2026 is taken as an anchor — 400 of them — and the grid drawn from each. A division counts as a hit if a swing turn falls within a trading day of it. The control is a phase shift: the identical grid, same count, same spacing, anchored a random 1 to 87 days off the cardinal date. That keeps everything the square is except its alignment with the sky, which is the only thing being claimed.',
    {
      kind: 'table',
      caption: 'S&P 500 cash, 24,846 sessions, 1928\u20132026. Turns at strength 5: 2,918, one every 8.5 sessions. Hit = within \u00b11 trading day.',
      head: ['Dates tested', 'Hit rate', 'Phase-shifted grids', 'Rank'],
      rows: [
        ['Every division (n = 9,887)', '35.3%', '34.8% [34.0\u201335.3]', '91st'],
        ['Quarter divisions (n = 1,187)', '34.0%', '35.0% [30.2\u201340.0]', '28th'],
        ['Dates drawn out of a hat', '34.2%', '[33.3\u201335.4]', '\u2014'],
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'The hit rate is the width of the window, not the merit of the grid',
      text: 'A third of all dates land within a day of a turn, because a turn arrives every 8.5 sessions and a ±1-day window is three sessions wide. Three in 8.5 is 35%, which is what the square scores, what a grid anchored 60 days off the equinox scores, and what dates pulled at random score. At ±0 days every number falls to about 12%; at ±2 days every number rises to about 53%. The grid never separates from the baseline at any width. This is the same trap the projection row fell into elsewhere in this project, and it is the single most common way a timing method looks impressive: quote the raw rate, never the rate of an arbitrary date judged the same way.',
    },
    {
      kind: 'table',
      caption: 'The rank of the real anchor inside its own control band, across both squares and three tolerances. A stable finding does not move like this.',
      head: ['Square', '\u00b10 d', '\u00b11 d', '\u00b12 d'],
      rows: [
        ['88-day, every division', '57th', '91st', '45th'],
        ['88-day, quarters only', '25th', '29th', '6th'],
        ['64-day, every division', '21st', '7th', '27th'],
        ['64-day, quarters only', '62nd', '37th', '43rd'],
      ],
    },
    {
      kind: 'list',
      items: [
        'Twelve cells, ranks from the 6th percentile to the 91st. The one cell that looks like a result — the 91st — has the 57th and the 45th on either side of it at narrower and wider tolerance. That is parameter noise, not a cycle.',
        'The quarter divisions, which the text says carry the greatest weight, are the weaker half: below the 50th percentile in five cells of six, and at the 6th in one.',
        'Nothing here depends on the anchor being astronomically correct. A grid nailed to an arbitrary day in October performs the same, which is the whole finding.',
      ],
    },
    { kind: 'heading', text: 'The other machinery in the same report' },
    {
      kind: 'rules',
      items: [
        { rule: 'Price reduced to degrees', detail: 'A low of 7,499 becomes 299° by subtracting 20 complete 360° cycles, and is compared with a Pluto price-longitude line near 7,500. The arithmetic is right; the choice of scale is free, and the same report elsewhere scales a price by dividing by 100 instead (7,550 → 75.5°). Two different conversions from price to angle in one document is a sign the mapping is chosen to fit, not derived.' },
        { rule: 'The planetary concentration count', detail: '36 two-body pairs are tracked and 14 November 2026 ranks first across 2000–2030, with eight simultaneous turning points against seven for the next-ranked date. Read as “a reason to watch for a potentially significant rally.” The author is explicit that the count does not establish direction — and the week that followed was the worst 0.7% of all five-session returns since 1928, in the other direction.' },
        { rule: 'The eight-day interval', detail: 'A 5 Nov low to 13 Nov low is eight calendar days; the interval is then repeated forward from the 11th and the 12th to produce the 19th and the 20th. This is the one piece that is a genuine out-of-sample projection rather than a grid, and it is scored in the journal entry.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'What to take from this author, which is not nothing',
      text: 'Three things are worth borrowing even though the grid is inert. The dates are written down years ahead and cannot be revised after the fact, which is the standard everything else here should be held to. The weekly review grades the previous forecast against what happened before making a new one, honestly — it marked a high as a day late where the closing basis would have given it an exact hit. And the report says plainly that the count of planetary events does not establish direction, instead of letting the reader assume it does. The grid is worth having on a calendar because it costs nothing to look. It is not worth a position, and the measurement is unambiguous about why: it is a list of dates, and dates out of a hat do as well.',
    },
  ],
};

/**
 * The second technique in this session, and a different kind of failure from
 * the overlay: not a weak effect but a circular argument. Kept separate
 * because the overlay is about the moon and this is about arithmetic.
 */
const seriesPhi: KbArticle = {
  id: 'series-phi',
  title: 'The series, and why its golden ratios prove nothing',
  summary: 'Counts of 8, 9, 17, 23, 29, 44, 73, 117 that sum and sit in phi ratios \u2014 which is one observation reported as two.',
  source: 'Market Forecast Mastery \u2014 Allen Reminick, 23 Sep 2026; tested with cycles/backtest_series_phi.py',
  updated: TODAY,
  body: [
    'Series and sequences are the course’s primary tool, and this is the clearest worked example of one on the record. A low in early September 2026 is taken as a zero point, trading days are counted back from it to each earlier turn — 8, 9, 17, 23, 29, 44, 73 and 116 or 117 — and two things are then said about those counts. They sum: 29 + 44 = 73, and 44 + 73 = 117. And their ratios to the largest are powers of the golden ratio. “In other words, these are all powers of phi … this cycle has an internal structure like a spiral.”',
    { kind: 'heading', text: 'The arithmetic, checked' },
    {
      kind: 'table',
      caption: 'As stated in the session, against the actual phi powers.',
      head: ['Ratio', 'Value', 'phi\u207b\u1d4f', 'k', 'Off by'],
      rows: [
        ['73 / 117', '0.6239', '0.6180', '1', '0.59 pts'],
        ['44 / 117', '0.3761', '0.3820', '2', '0.59 pts'],
        ['29 / 116', '0.2500', '0.2361', '3', '1.39 pts'],
        ['17 / 116', '0.1466', '0.1459', '4', '0.07 pts'],
      ],
    },
    {
      kind: 'list',
      items: [
        'Three of the four land within 0.6 points, and 17/116 is accurate to four decimal places. The arithmetic is not wrong.',
        '29/116 is a quarter, not 0.236 \u2014 the session says so itself. It is 6% out, and 6% of 116 sessions is a week.',
        'The series is not additive throughout. 8 + 9 = 17 holds, then 9 + 17 = 26 against 23, 17 + 29 = 46 against 44, and 23 + 29 = 52 against 44. Three consecutive triples fail, and the terms that fail are kept. The two that hold \u2014 29 + 44 = 73 and 44 + 73 = 117 \u2014 are the two the golden-ratio argument rests on.',
      ],
    },
    { kind: 'heading', text: 'The two claims are one claim' },
    'Any sequence in which each term is the sum of the previous two approaches the golden ratio, whatever it starts from. That is the defining property of an additive sequence — Fibonacci has no special status in it, and neither does the market. So once 29 + 44 = 73 and 44 + 73 = 117 have been observed, 73/117 ≈ 0.618 and 44/117 ≈ 0.382 are not a second discovery. They are the first one, restated.',
    {
      kind: 'table',
      caption: 'Additive chains from random seeds. No market involved; the last three ratios land on phi powers every time.',
      head: ['Seed', 'Chain', 'c / e', 'b / e', 'a / e'],
      rows: [
        ['18, 24', '18 24 42 66 108 174 282', '0.6170', '0.3830', '0.2340'],
        ['31, 17', '31 17 48 65 113 178 291', '0.6117', '0.3883', '0.2234'],
        ['5, 12', '5 12 17 29 46 75 121', '0.6198', '0.3802', '0.2397'],
        ['9, 25', '9 25 34 59 93 152 245', '0.6204', '0.3796', '0.2408'],
        ['\u2014 target', 'phi\u207b\u00b9, phi\u207b\u00b2, phi\u207b\u00b3', '0.6180', '0.3820', '0.2361'],
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'Row three is the whole argument',
      text: 'Seeded with 5 and 12, a random additive chain runs 17, 29, 46, 75, 121 — against the session’s 17, 29, 44, 73, 117. Nearly the same numbers, nearly the same ratios, and no chart was consulted. Quoting the sums and the ratios as two mutually supporting findings counts one observation twice, and the observation is two additions.',
    },
    { kind: 'heading', text: 'And the ratios survive no control at all' },
    {
      kind: 'list',
      items: [
        'The freedoms, counted off the session: the zero point is chosen, which turns to count back to are chosen from every pivot on the chart, any of the first eight phi powers may be matched, a day of slack is allowed (“it could be off by a day”), and a quarter may stand in for 0.236.',
        'Searched under exactly those rules, ES\u2019s best anchor and span put 9 of 24 available counts on a phi power.',
        'Random walks of the same length and volatility, pivots found the same way and the same search run over them: median 10 of 24, range 8 to 12.',
        '100% of 200 random walks matched or beat the real chart. Golden internal structure is a property of searching a chart for it, not of this market.',
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'What makes this harder to see than the usual overfit',
      text: 'The individual steps are all sound. The counts are real, the two sums are exact, the ratios are arithmetically correct to three decimals, and 17/116 = 0.1466 against 0.1459 is genuinely striking on its own. Nothing is fudged. The failure is structural: a true statement about addition is presented as an empirical finding about price, and a search over every anchor, every span and eight phi powers is presented as a prediction. A reader checking each number will find every one of them correct and still be left with nothing that forecasts anything.',
    },
    {
      kind: 'callout',
      tone: 'note',
      title: 'What is left, and it is not nothing',
      text: 'Strip out the phi and the summation and a testable claim remains: that counting trading days back from a significant low lands on turns more often than counting back from an arbitrary day. That is the series technique’s real content, it is measurable with the machinery already here, and it is untouched by any of the above. The session’s own framing points the same way — “this is how you get the big picture, but it’s not as sensitive” — a statement about which timeframe to use, not about spirals.',
    },
  ],
};

/**
 * The second journal entry, and the counterweight to the first. A dated
 * forecast from a different author and a different method, scored the same
 * way — and it failed completely, during a tail event. Kept beside the
 * Reminick roadmap deliberately: one hit and one miss is the honest state of
 * this record, and neither is a result on its own.
 */
const forecastNov2026: KbArticle = {
  id: 'forecast-2026-11-15',
  title: '15 November 2026 \u2014 a rally called into an 8.6% week',
  summary: 'A Gann-square forecast for 16\u201320 November, scored. Wrong on direction from the first session.',
  source: 'AstroTimeCycles.com \u2014 Michael Chalek, Market Update 15 Nov 2026; S&P 500 cash',
  updated: TODAY_NOV21,
  body: [
    'The second dated forecast in this journal, from a different author and a different method — Gann calendar squares, Mercury’s direct station, lunar apogee, a North Node speed turn and a proprietary “Law of Vibration” cycle. It is scored here on the same terms as the first: what was written before the fact, against what happened.',
    { kind: 'heading', text: 'Called on 15 November, for the week of the 16th' },
    {
      kind: 'rules',
      items: [
        { rule: 'The scenario', detail: '“A rally from Monday, November 16 into Thursday, November 19, followed by a decline into Friday, November 20.”' },
        { rule: 'The preferred high', detail: 'November 19, from the Law of Vibration cycle and a lunar projection, with November 20 allowed as a later-high alternative from the eight-day interval.' },
        { rule: 'The starting reference', detail: 'The 13 November low — 7,499.40 on the cash index, which the report ties to a Pluto price-longitude line near 7,500.' },
        { rule: 'The supporting cluster', detail: 'Mercury turning direct on the 13th, lunar apogee on the 13th, a Mars–South Node conjunction on the 14th, and 14 November ranking first in the author’s planetary-concentration table for 2000–2030.' },
      ],
    },
    {
      kind: 'timeline',
      title: 'What the week did',
      caption: 'S&P 500 cash closes. The 13 November close was 7,561.67.',
      rows: [
        { when: 'Mon 16 Nov', what: 'Closed 7,416.59, down 145. The day’s high of 7,515.60 never reached Friday’s close, and the 7,499.40 low — the forecast’s own starting reference — broke in the first session.' },
        { when: 'Tue 17 Nov', what: 'Closed 7,340.53, down 76.' },
        { when: 'Wed 18 Nov', what: 'Closed 7,323.63, down 17.' },
        { when: 'Thu 19 Nov', what: 'The preferred high. Closed 7,175.83, down 148 — at the low of the week to that point.', now: true },
        { when: 'Fri 20 Nov', what: 'Closed 6,910.39, down 265. Low 6,882.66.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Wrong on direction, every session, into the worst 0.7% of weeks on record',
      text: 'Five sessions, five down closes, 7,561.67 to 6,910.39 — −8.61%. Measured against every five-session return in the S&P since 1928, only 166 of 24,842 were worse: the 0.67th percentile. This is not a timing miss. The method called a rally into one of the hundred worst weeks in ninety-nine years and the turn it named for the high, 19 November, was the second-largest down day of the five until Friday beat it. Five consecutive down closes alone happen on 2.2% of days; the size on top of that puts the week far outside anything the forecast contemplated.',
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'The lesson is the missing invalidation, and it is one the rules here already state',
      text: 'The report names its starting reference precisely — the 13 November low at 7,499.40 — and never says what happens if it breaks. It broke on Monday, the first session of the forecast window, and the bullish scenario ran on unchanged for four more days. R10 in the rules of analysis asks for exactly this before entering: not “the square says up into the 19th” but “long while the 13 November low holds, void below it”. Written that way the forecast would have been void at Monday’s open with the index 100 points off its reference, instead of still being the working scenario 650 points lower. The forecast being wrong is ordinary. Having no level at which it was wrong is the part worth not copying.',
    },
    { kind: 'heading', text: 'Set against the other entry in this journal' },
    {
      kind: 'table',
      caption: 'The two scored forecasts on this record, both dated before the fact.',
      head: ['', '23 Sep \u2014 Reminick overlay', '15 Nov \u2014 AstroTimeCycles square'],
      rows: [
        ['Form', 'Four dated turns, 1\u201312 sessions out', 'Direction for a week, two dated turns'],
        ['Result', '3 of 4 turns, two to the session', 'Direction wrong on all five sessions'],
        ['Against control', '\u2248 1 in 10', 'No control needed \u2014 the sign was wrong'],
        ['Stated invalidation', 'None', 'None'],
      ],
    },
    {
      kind: 'callout',
      tone: 'note',
      title: 'Two entries is not a sample, and that is the point of keeping the journal',
      text: 'One method produced a one-in-ten roadmap and the other called a rally into a crash. Neither tells you anything on its own, and the temptation to read the pair as “the moon works and Gann does not” should be resisted completely — the backtests say the overlay is indistinguishable from its neighbours and the square is indistinguishable from dates out of a hat, which is the same verdict on both. What the journal is for is accumulating enough scored, pre-dated calls that the question stops being anecdote. Two is a start. The one thing both entries already agree on is the finding that needed no statistics: neither forecast said what would prove it wrong.',
    },
  ],
};

/**
 * The first entry in the journal. The point of the chapter is that a forecast
 * is only worth anything if it was written down with dates before the fact,
 * so this records the roadmap as called and scores it without softening it
 * in either direction — and it is the one result in this project that came
 * out better than the measurement behind it said it should.
 */
const forecastSep2026: KbArticle = {
  id: 'forecast-2026-09-23',
  title: '23 September 2026 \u2014 a four-turn roadmap on ES',
  summary: 'Four dated turns called from the hourly overlays with ES at 7765.25. Three landed, two to the session.',
  source: 'Market Forecast Mastery session, 23 Sep 2026; scored with cycles/backtest_lunar_overlay.py --forecast',
  updated: TODAY,
  body: [
    'A forecast is only evidence if it was dated before the fact. This one was, and in unusual detail: four turns, each with a day attached and two with an hour, read off two overlays — one month back running upside down, two months back running right side up — and taken only as far as the point where the two stopped agreeing. ES was 7765.25. Every time below is Eastern.',
    {
      kind: 'timeline',
      title: 'Called, and what happened',
      rows: [
        { when: '24 Sep \u2014 low', what: '“3 p.m. on one overlay, midnight on the other. I wouldn’t be going long.”', note: 'Hit, same session: 7707.25 at 05:00, 10–18 h before the times named.' },
        { when: '29 Sep \u2014 high', what: 'A three-day rally into a high on Tuesday, 10–11 a.m.', note: 'Missed. The rally lasted one day, topping 7814.75 on the 25th; through 10–11 a.m. on the 29th the market fell 7747.00 to 7713.00.' },
        { when: '1 Oct \u2014 low', what: 'A two-day decline into a low on the 1st.', note: 'Hit, same session: 7672.75 at 11:00 — the low of the whole stretch.', now: true },
        { when: '7 Oct \u2014 high', what: 'Then up until the 7th, where the overlays stop agreeing.', note: 'Hit, one session early: 7897.50 on 6 Oct, +225 points off the 1 Oct low. The 7th was the first down day.' },
      ],
    },
    { kind: 'heading', text: 'Scored against the same shape anchored everywhere else' },
    'Three of four is only meaningful beside what four dated turns at that spacing hit by luck. So the whole roadmap — same alternation, same gaps of 1, 5, 7 and 12 sessions — is slid to every other anchor in the file and scored the same way. Only its alignment with these particular dates is being tested.',
    {
      kind: 'table',
      caption: 'ES daily sessions rebuilt from the hourly file, 729 of them. “As well” is the share of all other anchors scoring at least as high.',
      head: ['Turn defined as', 'Tolerance', 'Hit', 'Random mean', 'Anchors as good'],
      rows: [
        ['strength 2', 'same session', '2 / 4', '0.52', '9.8%'],
        ['strength 2', '\u00b11 session', '3 / 4', '1.56', '20.1%'],
        ['strength 3', 'same session', '2 / 4', '0.38', '5.5%'],
        ['strength 3', '\u00b11 session', '3 / 4', '1.13', '9.7%'],
        ['strength 3', '\u00b12 sessions', '3 / 4', '1.87', '27.2%'],
        ['strength 5', '\u00b11 session', '2 / 4', '0.75', '17.1%'],
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'This came out better than the measurement said it should, and both things are true',
      text: 'The backtest of the overlay finds nothing: turn alignment at the lunar lag sits at the 21st percentile of its own neighbourhood, and the upright-or-inverted reading is a coin flip. Then the one dated roadmap it produced hit three of four turns, two of them in the exact session, at roughly one-in-ten against its own control. There is no contradiction to resolve. A one-in-ten result arrives one time in ten to a method with no edge whatever, and this is one roadmap — n of 1, chosen for scoring because it was the only dated one on the record, which is itself a selection. The measurement describes 29 months; this describes a fortnight. If the overlay has something, more roadmaps scored this way will show it, and nothing else will.',
    },
    {
      kind: 'rules',
      items: [
        { rule: 'What the two hits are worth', detail: 'The 1 Oct low and the 6–7 Oct high are the strong part: both are five to twelve sessions out, neither could be reached by reading the next session’s momentum, and the 1 Oct low was the extreme of the whole stretch.' },
        { rule: 'What the 24 Sep hit is not', detail: 'A direction for the following session. Correct, and the cheapest of the four — the market was already falling into the close when it was called.' },
        { rule: 'How the miss failed', detail: 'Not by a margin but by inversion: 29 Sep was a decline into an afternoon low where a high was called. The overlay read the month upside down, and that was the hour where reading it the other way up would have been right.' },
        { rule: 'The honest next step', detail: 'Score every dated roadmap from here on, before knowing the outcome, with the control attached. Four more at one-in-ten would be worth acting on. One is worth recording.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Three of four is on intraday extremes \u2014 on closing prices it is two',
      text: 'The mechanical scorer grades every call on the register twice, and the two answers differ here. Read on intraday highs and lows, which is the basis the lecture used because it was drawn on an hourly chart, the 24 September low lands in the same session and the score is 3 of 4. Read on closing prices the 24 September low is not a turn at all — the market closed well off its low that day — and the score is 2 of 4. Neither basis is wrong, and that is the problem: a result that moves by a quarter depending on a choice made after the fact is weaker than the one-in-ten control suggested. The register records the basis on the call so the choice is made once, in advance, and printed with the answer.',
    },
    {
      kind: 'callout',
      tone: 'note',
      title: 'An earlier version of this page scored it wrong',
      text: 'It was written from the first half of the session only, which contained the 24 Sep low and the 29 Sep high but not the 1 Oct low or the 7 Oct high. On that partial record the 1 Oct low read as a refutation — a lower low after the rally was supposed to have resumed — when in fact it was the third called turn and it landed to the session. The lesson is about scoring, not about the moon: a roadmap has to be recorded in full before the window opens, or the scoring will quietly grade it against whichever calls are remembered.',
    },
  ],
};

export const categories: KbCategory[] = [
  {
    id: 'course',
    title: 'Market Forecast Mastery',
    description: 'the law of periodicity, and where the knowledge comes from — Gann, Baumring, Reminick.',
    articles: [premise],
  },
  {
    id: 'approaches',
    title: 'Wave mechanics',
    description: 'decomposition, the approach we are not using — what it costs, and why the course defers it.',
    articles: [waveMechanics],
  },
  {
    id: 'cycles',
    title: 'Locating cycles',
    description: 'searching every offset for the one today’s market rhymes with, and the controls that say which scores to believe.',
    articles: [cycleScanner, multiplesRule, seriesPhi, moonCycles, lunarOverlay, gannSquare, projectionScored],
  },
  {
    id: 'catalogue',
    title: 'The cycle catalogue',
    description: 'equities, crude and gold — the evidence for each cycle the course works with, and where each points.',
    articles: [sixtyYear, seventyEightYear, spShortCycles, electionCycle, crudeCycles, metonicCycle, goldCycle, invertedCycles, bondBacktest, composite],
  },
  {
    id: 'using',
    title: 'Using a forecast',
    description: 'the rules, the traps, and the checklist before entering.',
    articles: [rulesOfAnalysis, usingForecasts],
  },
  {
    id: 'glossary',
    title: 'Glossary',
    description: 'plain definitions for every cycle term used across these pages.',
    articles: [cycleGlossary],
  },
  {
    id: 'slide',
    title: 'The Slide Technique',
    description: 'forecasting by locating the intervals of repetition: sliding past data forward to find where history lines up with the present.',
    articles: [],
  },
  {
    id: 'momentum',
    title: 'Momentum Balance',
    description: 'reading when a move is more likely to continue, and projecting price targets for it.',
    articles: [],
  },
  {
    id: 'risk',
    title: 'Risk & position sizing',
    description: 'stops, targets, R:R, costs per contract and how much of the account a single trade is allowed to risk.',
    articles: [],
  },
  {
    id: 'market',
    title: 'Market structure & sessions',
    description: 'contract specs, roll dates, cash and overnight sessions, the economic calendar, and the hours the method is meant to be traded in.',
    articles: [],
  },
  {
    id: 'review',
    title: 'Forecast journal & review',
    description: 'recording a forecast on the day it is made, scoring it once the window has passed, and the review that turns a run of calls into a measured hit rate.',
    articles: [forecastSep2026, forecastNov2026, forecastNov21, projectionScorecard],
  },
];

export const articleCount = categories.reduce((n, c) => n + c.articles.length, 0);

/** The chapter an article sits in. */
export function categoryOf(articleId: string): KbCategory | undefined {
  return categories.find(c => c.articles.some(a => a.id === articleId));
}
