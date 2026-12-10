// The Governance page's words. Scenario names come from src/content/names.ts.
import type { LeadKey, StrategyAreaKey } from './data/types'

export const GOVERNANCE_HERO = {
  title: 'Making Just Transitions a Reality',
  /** The summary in runs; an `em` run is set in italics. */
  summary: [
    'What does it take to make ',
    { em: 'Just Transitions Scenarios' },
    ' a reality? To begin to answer this, we studied how each adaptation scenario would be ',
    { em: 'governed' },
    '.',
  ],
} as const

/**
 * A run of text: plain, `hl` set in primary green, `strong` in bold white, `hlStrong` in bold
 * green, or `link` to a source outside the site.
 */
export type TextRun =
  | string
  | { hl: string }
  | { strong: string }
  | { hlStrong: string }
  | { link: string; href: string }

/** The Delta Stewardship Council's Delta Adapts Adaptation Plan (June 2025). */
export const ADAPTATION_PLAN_URL =
  'https://www.deltacouncil.ca.gov/pdf/delta-plan/2025-06-26-delta-adapts-adaptation-plan.pdf'

/** The opening under the hero: the question, then what answering it would take. */
export const GOVERNANCE_INTRO = {
  lead: [
    'Throughout the life of the Just Transitions project, our team has been asked numerous times ',
    { hl: 'how the various scenarios might be made reality' },
    '.',
  ] as TextRun[],
  body: [
    'This is a difficult question to answer because of ',
    { hl: 'the complexity of how the Delta is governed' },
    '. In order to provide a glimpse of what it might take to realize the scenarios, Just Transitions examined how our project connects with the ',
    { link: 'Delta Adaptation Plan (2025)', href: ADAPTATION_PLAN_URL },
    ', a key planning document published by the Delta Stewardship Council, one of the central governing agencies of the Delta.',
  ] as TextRun[],
  factorsLabel: 'To realize any scenario, we would have to consider',
  factors: [
    'Funding sources',
    'Key institutions and organizations on-the-ground',
    'Relevant laws and policies',
    'A forecast of major state priorities',
    'Networks of collaboration and knowledge-making around Delta science and management, among other considerations',
  ],
}

export const APPROACH_SECTION = {
  id: 'approach',
  title: 'How the scenarios meet the plan',
  /** The plan's size, as figure and label. */
  stats: [
    { value: '22', label: 'management strategies' },
    { value: '129', label: 'implementation actions, each rated' },
  ],
  body: [
    [
      'The Delta Adaptation Plan describes the ',
      { hl: 'strategies, actions and institutions' },
      ' that might be involved in a future of “adaptive governance” in the Delta. The Just Transitions project carefully rated each action to develop a sense of the overlap between each scenario and the Delta Adaptation Plan.',
    ],
    [
      'In so doing, we were able to generate a list of ',
      { hl: 'important actions and lead actors' },
      ' in the future governance of the Delta under each scenario. The results below serve as only a slice of all the components necessary to realize a scenario, but still offer some pathways to explore.',
    ],
  ] as TextRun[][],
  definition: [
    { hlStrong: 'What is adaptive governance?' },
    ' Adaptive governance is an approach to environmental decision making that tries to address the uncertainties of climate change, “by creating institutions and processes that build in flexibility to respond to changes that cannot be fully anticipated.”',
  ] as TextRun[],
}

/** The subsection under the approach: which scenarios, and the five alignment levels. */
export const ALIGNMENT_SECTION = {
  title: 'How each action was rated',
  intro:
    'We wanted to see how well each of these scenarios compared to the potential future actions listed in the Delta Adaptation Plan. We specifically looked at how each implementation action aligned with each scenario.',
  scenariosLabel: 'Scenarios examined',
  /** The chip on the scenario the team added to the project's own. */
  added: 'added',
  /** Takes the two scenario names from src/content/names.ts. */
  scenariosNote: (excluded: string, added: string): TextRun[] => [
    `All Just Transitions scenarios minus ${excluded}, adding the general potential future condition of `,
    { strong: added },
    ' into the Delta by reducing southern water exports.',
  ],
  levelsLabel: 'Each of the 129 actions was rated by how “on target” it is for the scenario',
  /** Bullseye first; the names match SCORE_MEANING. `where` places it on the target. */
  levels: [
    { name: 'Core', text: 'Is the action a “core” function of the scenario?' },
    {
      name: 'Intermediate',
      text: 'Closely aligned, but in some small way deviates from the intended scope.',
    },
    { name: 'Peripheral', text: 'Could play a role, but isn’t a defining action.' },
    {
      name: 'Broadly beneficial',
      text: 'Useful for Delta salinity management, in parallel to the scenario.',
    },
    { name: 'Unrelated', where: 'off the target', text: 'Not tied to the scenario.' },
  ] as { name: string; where?: string; text: string }[],
  note: {
    title: 'How “on target” is each action?',
    text: [
      'This approach does not tell us which actions will have the greatest benefit for salinity management, but it does offer us a sense of ',
      { strong: 'how well the scenario “plays nice”' },
      ' with existing considerations of one of the key agencies in Delta governance.',
    ] as TextRun[],
  },
} as const

export const PATH_SECTION = {
  id: 'shared-actions',
  title: 'How scenarios share actions and lead actors',
  /** How to read the tree, before its controls. */
  howToRead: [
    'Each line is one Delta Adaptation Plan action. It starts from the scenarios on the left that consider it, so an action shared by several scenarios branches off from each of them.',
    'The longer the line, the more closely the action aligns: its length is the average score across those scenarios, read against the scale at the top. The mark at its end is colored by strategy area. On the right are the organizations that would lead each action.',
    'Highlight a scenario to focus on it. Its name and the scale turn green, and each line is measured by that scenario’s own score instead of the average. Under the lead organizations, a count shows how many of the scenario’s actions each one leads; hover over a count to see those actions, or click it to highlight them.',
  ],
  topNote: (count: number) =>
    `Top actions are the governance team’s key Just Transitions actions: the ${count} actions whose core and intermediate scores, summed over all six scenarios, are in the top fifth of the plan’s 129 actions.`,
  pinLabel: 'Highlight a scenario',
  pinAll: 'All',
  /** The card beside an action. */
  actionCard: {
    ledBy: 'Led by',
    partners: (count: number) => `+ ${count} partner${count === 1 ? '' : 's'}`,
    average: (score: string, count: number) =>
      `Average ${score} over ${count} scenario${count === 1 ? '' : 's'}`,
    notConsidered: 'Not considered by',
  },
  leadCount: (name: string, count: number, scenario: string) =>
    `${name} leads ${count} of ${scenario}’s actions`,
  /** The card over a lead's count: how its actions in the highlighted scenario score. */
  leadCard: {
    leads: (count: number, scenario: string) =>
      `Leads ${count} of ${scenario}’s action${count === 1 ? '' : 's'}`,
    byScore: 'By alignment score, one dot per action',
  },
  /** The heads over the tree's scenario and lead actor zones. */
  zones: { scenarios: 'Scenarios', leads: 'Lead actors' },
  /** The axis title over the paths. */
  axisAverage: 'Average alignment score',
  axisScenario: (name: string) => `${name}’s alignment score`,
  hint: 'Hover or tap an action to read it. Tap again, or press Esc, to close.',
  shapes: {
    shared: 'Shared by two or more scenarios',
    single: 'Considered by one scenario only',
    band: (scenario: string) => `Actions considered only for ${scenario}`,
    /** The band's label beside the scenario names. */
    exclusive: 'Exclusive',
    top: 'Top action',
    lead: 'Lead actor',
  },
} as const

/**
 * Each alignment score's level, as the governance team names it: core (implemented in the
 * scenario), intermediate (partly implemented), peripheral (loosely associated or
 * supportive), broadly beneficial (incidentally supports salinity management), unrelated.
 */
export const SCORE_MEANING: Record<number, string> = {
  0: 'Unrelated',
  0.1: 'Broadly beneficial',
  0.5: 'Peripheral',
  0.75: 'Intermediate',
  1: 'Core',
}

/**
 * Lead organizations, in lane order (most of the plan's actions led first). `lane` labels the
 * lane (the name without "California"; the abbreviation goes before it); `short` labels the highlight
 * control; `code` stands in on narrow screens.
 */
export const LEADS: {
  key: LeadKey
  name: string
  /** The organization's own abbreviation, where it has one. */
  abbr?: string
  lane: string
  short: string
  code: string
}[] = [
  {
    key: 'dwr',
    name: 'California Department of Water Resources',
    abbr: 'DWR',
    lane: 'Department of Water Resources',
    short: 'Water Resources',
    code: 'DWR',
  },
  {
    key: 'dsc',
    name: 'Delta Stewardship Council',
    abbr: 'DSC',
    lane: 'Delta Stewardship Council',
    short: 'Stewardship Council',
    code: 'DSC',
  },
  {
    key: 'cnra',
    name: 'California Natural Resources Agency',
    abbr: 'CNRA',
    lane: 'Natural Resources Agency',
    short: 'Natural Resources',
    code: 'CNRA',
  },
  {
    key: 'suppliers',
    name: 'Water suppliers, utilities and reservoir operators',
    lane: 'Water suppliers, utilities, operators',
    short: 'Water suppliers',
    code: 'Suppliers',
  },
  {
    key: 'swrcb',
    name: 'State Water Resources Control Board',
    abbr: 'SWRCB',
    lane: 'State Water Resources Control Board',
    short: 'Water Board',
    code: 'SWRCB',
  },
  {
    key: 'conservancy',
    name: 'Sacramento-San Joaquin Delta Conservancy',
    lane: 'Sacramento-San Joaquin Delta Conservancy',
    short: 'Delta Conservancy',
    code: 'Conservancy',
  },
  {
    key: 'cdfa',
    name: 'California Department of Food and Agriculture',
    abbr: 'CDFA',
    lane: 'Department of Food and Agriculture',
    short: 'Food & Agriculture',
    code: 'CDFA',
  },
  {
    key: 'deltaAgencies',
    name: 'Delta agencies',
    lane: 'Delta agencies',
    short: 'Delta agencies',
    code: 'Delta',
  },
]

export const STRATEGY_AREA_NAMES: Record<StrategyAreaKey, string> = {
  FL: 'Flood risk',
  ECO: 'Ecosystems',
  AG: 'Agriculture',
  WSR: 'Water supply reliability',
}
