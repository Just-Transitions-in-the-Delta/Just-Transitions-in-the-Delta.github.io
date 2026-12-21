// Everything the Business as Usual page says, from the project's Business as Usual board.
// The hero photo and title come from the scenario itself (scenarios/baseline.ts).
export const BAU_HERO =
  'If current management, regulations and operations continue into the future, with no significant adaptation or change from the status quo, what will happen and what might the future Delta be like? How does this future compare to the scenarios that introduce intentional changes?'

export const BAU_DESCRIPTION = {
  title: 'Scenario description',
  paragraphs: [
    'In this future, things continue much like they currently are and along current trends. The Freshwater Delta / X2 standard is maintained, as much as possible, into the future. Due to drought and climate change impacts, there will likely be more frequent use of temporary salinity barriers, more temporary urgency change petitions (TUCPs), and exceptions to water quality standards during droughts.',
    'If trends of the past few decades are indicative of the Delta’s future, then the imperiled and altered ecology of the Delta will remain in a state of crisis while further degrading, recreation and the recreational economy will continue to shrink, farmland will continue to subside and become unfarmable in some areas, and risks to the Delta’s levees will continue to increase.',
    'This scenario provides a baseline of current conditions and trends from which to compare and contrast all other scenarios.',
  ],
}

export const BAU_QUESTIONS = {
  title: 'Key questions',
  questions: [
    'How long can the current ways of managing water quality be maintained into the future?',
    'What are the thresholds at which this system “breaks down” and requires change?',
    'How much more water is required over time (due to sea level rise, changing precipitation patterns, increasing heat and drought severity) to maintain current water quality standards?',
  ],
}

/** The marks on the baseline map; the theme colors each one (map.scenarios.businessAsUsual). */
export type BaselineMark =
  'x2' | 'salinity' | 'monitoring' | 'wildlife' | 'agriculture' | 'municipal'

export const BAU_BASELINE: {
  title: string
  intro: string
  entries: { title: string; text: string; mark?: BaselineMark }[]
  uses: { label: string; mark: BaselineMark }[]
} = {
  title: 'Understanding the baseline',
  intro:
    'Business as Usual explores the existing conditions under which salinity and water quality management take shape in the Sacramento–San Joaquin Delta. The map shows the stations used to achieve and maintain regulatory standards for water; zoom in for the names of the salinity compliance stations.',
  entries: [
    {
      title: 'X2 salinity index',
      mark: 'x2',
      text: 'X2 is the distance, in kilometers inland from the Golden Gate Bridge, to where water salinity is 2 parts per thousand. It marks the low salinity zone, where freshwater transitions into brackish water, a zone historically associated with high primary productivity, zooplankton and abundant native species. X2 is the basis for meeting the State Water Resources Control Board’s D-1641 salinity objectives. The map marks the distance up the Sacramento and San Joaquin rivers every five kilometers.',
    },
    {
      title: 'Salinity compliance stations',
      mark: 'salinity',
      text: 'These key stations are operated to regulate salinity intrusion throughout the Delta and to uphold the regulatory measures of the X2 standard.',
    },
    {
      title: 'Salinity monitoring stations',
      mark: 'monitoring',
      text: 'Additional monitoring stations are numerous in the Delta and are used for scientific and other purposes.',
    },
    {
      title: 'Water quality compliance stations',
      text: 'These stations monitor and manage the water quality standards designated by the State Water Resources Control Board’s Decision 1641. Standards are monitored at different locations depending on the type of beneficial water use.',
    },
  ],
  /** Listed under the last entry; a station that serves two uses shows both icons side by side. */
  uses: [
    { label: 'Fish and wildlife', mark: 'wildlife' },
    { label: 'Agricultural', mark: 'agriculture' },
    { label: 'Municipal', mark: 'municipal' },
  ],
}

export const BAU_STRATEGIES = {
  title: 'Management strategies',
  intro:
    'These operational and physical interventions on the landscape focus on maintaining existing water quality conditions by reducing salinity intrusion into the freshwater Delta.',
  items: [
    {
      title: 'Levee maintenance',
      image: '/images/places/levee-road.webp',
      text: 'Levees are physical berms of land that structure and contain the water paths of the Delta. They are the result of decades of land reclamation, which radically restructured the landscape. Properly maintained, these extensive lengths of levees prevent flooding across the Delta, so they are constantly monitored and repaired.',
    },
    {
      title: 'Salinity control gates',
      image: '/images/scenarios/business-as-usual/salinity-gates.webp',
      text: 'Permanent salinity gates are constructed to control saltwater intrusion. They are often operated on tidal cycles, opening or closing as salinity flows in or out of the Bay-Delta.',
    },
    {
      title: 'Temporary salinity barriers',
      image: '/images/scenarios/business-as-usual/temporary-barrier.webp',
      text: 'Emergency drought barriers, such as hard-rock barriers, are constructed in Delta waterways as needed. They are strategically placed to temporarily impede saltwater intrusion where freshwater flows are reduced by drought and other climatic factors.',
    },
    {
      title: 'Temporary urgency change petitions',
      image: '/images/places/shasta-dam.webp',
      text: 'TUCPs are requests by Delta water rights holders, or contract holders south of the Delta that receive project water, to temporarily change water quality standards in the Bay-Delta during extreme weather conditions. This includes amending standards that protect wildlife, or flow discharge rates, to maintain reservoir carryover storage.',
    },
  ],
}

export const BAU_SALINITY = {
  title: 'Salinity change over time',
  preColonial: {
    title: 'Pre-colonial era',
    text: 'Prior to colonial settlement, the Delta (and California overall) was radically different than it is today. The rivers flowing into the Delta were free-flowing and undammed, and the Delta was largely composed of a massive complex of wetlands and their networks of dendritic water channels. These wetlands acted like large sponges, absorbing seasonal floodwaters in the winter months and slowly releasing that water during the dry season. It is generally believed that this Delta was predominantly freshwater most of the time, with some variability, only becoming salty during times of prolonged drought, though the exact nature of these dynamics is still debated.',
    figureLabel:
      'Map of the Bay and Delta waterways. Saltwater enters from San Francisco Bay, freshwater flows out from the Sacramento and San Joaquin rivers, and they mix around Suisun Bay.',
    key: {
      flow: 'Saltwater entering from San Francisco Bay meets freshwater flowing out from the Sacramento and San Joaquin rivers',
      zone: 'Low salinity zone, where the two typically mix',
    },
  },
  eras: [
    {
      era: 'reclamation',
      title: 'Reclamation and settlement',
      key: 'Annual maximum intrusion of X2, 1921–1943',
      text: 'The Delta’s wetlands were reclaimed for farmland between 1860 and 1930 by building earthen levees that separated the rivers from the floodplain, while also building wider and deeper channels. At the same time, land development upstream, dam building and diversion infrastructure began to significantly reduce the river flows coming into the Delta. Together these made the Delta much saltier during dry seasons and drought, affecting freshwater supply for people and agriculture and fostering regulatory requirements.',
    },
    {
      era: 'management',
      title: 'Current management',
      key: 'Annual maximum intrusion of X2, 1944–1990',
      text: 'Water and salinity management efforts over the past century have focused on keeping the low salinity zone at the downstream edge of the Delta, near the confluence of the Sacramento and San Joaquin rivers. Each year, the salinity field is meticulously modeled and managed through freshwater flow operations and physical infrastructure aimed at reducing saltwater intrusion into the Delta.',
    },
  ],
} as const

/** What covers the land, as shares of the Delta read from the board's bars. */
export type LandCover = 'water' | 'wetland' | 'natural' | 'urban' | 'agriculture'

export const BAU_DRIVERS: {
  title: string
  reclamation: {
    title: string
    text: string
    landscapes: {
      title: string
      image: string
      shares: { cover: LandCover; label: string; percent: number }[]
    }[]
    credit: string
    acres: { title: string; unit: string; decades: { label: string; value: number }[] }
  }
  subsidence: { title: string; text: string; image: string; scale: [string, string] }
  climate: { title: string; text: string }
} = {
  title: 'Drivers of change',
  reclamation: {
    title: 'Land reclamation and ecological change',
    text: 'Reclamation of the Delta’s landscape eradicated over 95% of the Delta’s wetlands, as well as much of its transitional, riparian and upland habitats. Most of these habitats have been converted to agricultural fields or have been urbanized.',
    landscapes: [
      {
        title: 'Historical landscape',
        image: '/images/scenarios/business-as-usual/historical-landscape.webp',
        shares: [
          { cover: 'wetland', label: 'Freshwater emergent wetland', percent: 70 },
          { cover: 'natural', label: 'Other natural areas', percent: 25 },
          { cover: 'water', label: 'Water', percent: 5 },
        ],
      },
      {
        title: 'Modern landscape',
        image: '/images/scenarios/business-as-usual/modern-landscape.webp',
        shares: [
          { cover: 'agriculture', label: 'Agriculture', percent: 78 },
          { cover: 'water', label: 'Water', percent: 10 },
          { cover: 'urban', label: 'Urban', percent: 7 },
          { cover: 'natural', label: 'Other natural areas', percent: 5 },
        ],
      },
    ],
    credit: 'Historic habitat and land use mapping data courtesy of SFEI. Shares are approximate.',
    acres: {
      title: 'Land reclaimed each decade',
      // The board says "in 10,000", but its bars sum to 443: only thousands fit inside the Delta.
      unit: 'Thousands of acres',
      decades: [
        { label: '1860s', value: 16 },
        { label: '1870s', value: 92 },
        { label: '1880s', value: 70 },
        { label: '1890s', value: 58 },
        { label: '1900s', value: 88 },
        { label: '1910s', value: 94 },
        { label: '1920s', value: 25 },
      ],
    },
  },
  subsidence: {
    title: 'Land subsidence',
    text: 'One unintended consequence of land reclamation is land subsidence. When high organic peat soils are dried out and exposed to air, they decay. The soil’s organic carbon transforms into a gas and migrates into the atmosphere, significantly contributing to global warming, and as that soil is lost, the surface of the land sinks with it. Because of this process, some areas of the Delta are as much as 25 feet below sea level. Scientists estimate that across the Delta, 66% of its peat soils are already gone, creating 2.65 billion cubic meters of airspace that is below sea level. This ongoing subsidence makes the Delta’s levees increasingly vulnerable to failure, and if levees fail, salinity will likely intrude into the Delta.',
    image: '/images/scenarios/business-as-usual/land-subsidence.webp',
    scale: ['25 feet below sea level', 'Sea level'],
  },
  climate: {
    title: 'Climate change, sea level rise and drought',
    text: 'Climate change is impacting the Delta through higher temperatures, more extreme weather patterns, sea level rise and more intense droughts. All of these will place increasing stress on California’s current water system, and on water and salinity management in the Delta in particular. Stronger storm events and sea level rise will increase the vulnerability of levees and push tidal salinity further into the Delta. Higher temperatures and more extreme, multi-year droughts will stretch and potentially exceed the water supplies required to maintain current standards.',
  },
}

export const BAU_NEXT = { label: 'Choose a future scenario', href: '/scenarios' }
