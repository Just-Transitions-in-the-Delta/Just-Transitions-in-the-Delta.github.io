// Everything the Business as Usual page says, from the project's Business as Usual board.
// The hero photo and title come from the scenario itself (scenarios/baseline.ts).
export const BAU_HERO =
  "What might the Delta look like if current water management practices, regulations, and operations continue into the future? This scenario provides a baseline for comparing that future with scenarios that introduce intentional changes.";

export const BAU_DESCRIPTION = {
  title: "What if we keep managing the Delta the way we do today?",
  /** Set in primary blue where it appears in the text. */
  highlight:
    "In this future, things continue much like they currently are and along current trends",
  paragraphs: [
    "In this future, things continue much like they currently are and along current trends. Water managers maintain the Freshwater Delta / X2 standards as much as possible. Due to drought and climate change impacts, there will likely be more frequent use of temporary salinity barriers, more temporary urgency change petitions (TUCPs), and exceptions to water quality standards during droughts.",
    "If trends of the past few decades are indicative of the Delta’s future, then the imperiled and altered ecology of the Delta will remain in a state of crisis while further degrading, recreation and the recreational economy will continue to shrink, farmland will continue to subside and become unfarmable in some areas, and risks to the Delta’s levees will continue to increase.",
    "Business as Usual provides a baseline for comparing these possible outcomes with those of the other scenarios.",
  ],
};

/** The marks on the baseline map; the theme colors each one (map.scenarios.businessAsUsual). */
export type BaselineMark =
  | "x2"
  | "salinity"
  | "monitoring"
  | "wildlife"
  | "agriculture"
  | "municipal";

/** What the baseline section explains; each topic can be picked out on the map. */
export type BaselineTopic = "x2" | "salinity" | "waterQuality";

export const BAU_BASELINE: {
  title: string;
  intro: string;
  topics: {
    id: BaselineTopic;
    title: string;
    summary: string;
    /** Behind "Read technical details". */
    details?: string[];
    /** Phrases set in primary blue where they appear in the topic's text. */
    highlights?: string[];
    /** Phrases set in bold where they appear in the topic's text. */
    bold?: string[];
  }[];
  /** The map's key. A station that serves two uses shows both icons side by side. */
  legend: {
    title: string;
    items: { label: string; mark: BaselineMark; topic: BaselineTopic }[];
  }[];
} = {
  title: "Tracking salinity in the Delta",
  intro:
    "Salinity in the Delta changes as freshwater from rivers meets saltwater from San Francisco Bay. Water managers track these conditions at stations throughout the Delta and operate the water system to meet standards established under State Water Resources Control Board Decision 1641 (D-1641). The map shows the locations used to monitor salinity and water quality.",
  topics: [
    {
      id: "x2",
      title: "X2 salinity index",
      summary:
        "X2 is the distance in kilometers from the Golden Gate Bridge to where freshwater transitions into brackish water. The map marks the distance up the Sacramento and San Joaquin rivers every five kilometers.",
      details: [
        "X2 indicates the location of the low-salinity zone, where salinity reaches 2 parts per thousand, a zone historically associated with high primary productivity, zooplankton and abundant native species.",
        "D-1641 includes standards for the location of X2.",
      ],
      highlights: [
        "X2 is the distance in kilometers from the Golden Gate Bridge to where freshwater transitions into brackish water.",
      ],
    },
    {
      id: "salinity",
      title: "Salinity compliance stations",
      summary:
        "Salinity compliance stations track conditions at locations used to assess whether salinity standards, including the X2 standard, are being met. Many other monitoring stations throughout the Delta also support scientific research and other purposes.",
      bold: ["the X2 standard"],
    },
    {
      id: "waterQuality",
      title: "Water quality compliance stations",
      summary:
        "Water quality compliance stations track conditions at locations associated with different beneficial uses \u2013 fish and wildlife, agriculture, and municipal water supply.",
      highlights: [
        "fish and wildlife",
        "agriculture",
        "municipal water supply",
      ],
    },
  ],
  legend: [
    {
      title: "Salinity",
      items: [
        { label: "X2 salinity index", mark: "x2", topic: "x2" },
        { label: "Compliance stations", mark: "salinity", topic: "salinity" },
        { label: "Monitoring stations", mark: "monitoring", topic: "salinity" },
      ],
    },
    {
      title: "Water quality",
      items: [
        {
          label: "Fish and wildlife",
          mark: "wildlife",
          topic: "waterQuality",
        },
        { label: "Agricultural", mark: "agriculture", topic: "waterQuality" },
        { label: "Municipal", mark: "municipal", topic: "waterQuality" },
      ],
    },
  ],
};

export const BAU_STRATEGIES = {
  title: "Working to keep the Delta fresh",
  intro:
    "Water managers use a combination of infrastructure and operational decisions to limit saltwater intrusion and maintain water quality in the Delta.",
  items: [
    {
      title: "Levee maintenance",
      image: "/images/places/levee-road.webp",
      text: "Levees are physical berms of land that structure and contain the water paths of the Delta, protecting surrounding land from flooding. They are the result of decades of land reclamation, which radically restructured the landscape. Today, they require ongoing monitoring, maintenance, and repair.",
    },
    {
      title: "Salinity control gates",
      image: "/images/scenarios/business-as-usual/salinity-gates.webp",
      text: "Permanent salinity gates are constructed to control saltwater intrusion. They are often operated on tidal cycles, opening or closing as salinity flows in or out of the Bay-Delta.",
    },
    {
      title: "Temporary salinity barriers",
      image: "/images/scenarios/business-as-usual/temporary-barrier.webp",
      text: "Emergency drought barriers, such as hard-rock barriers, are constructed in Delta waterways as needed. They are strategically placed to temporarily impede saltwater intrusion where freshwater flows are reduced by drought and other climatic factors.",
    },
    {
      title: "Temporary urgency change petitions",
      image: "/images/places/shasta-dam.webp",
      text: "Temporary urgency change petitions (TUCPs) are requests by water rights holders to temporarily change water quality requirements during extreme conditions. For example, a requested change may adjust standards that protect wildlife or alter flow requirements to conserve water in upstream reservoirs.",
    },
  ],
};

export const BAU_SALINITY = {
  title: "From a freshwater Delta to a managed one",
  preColonial: {
    title: "Before settlement: A mostly freshwater Delta",
    text: "Prior to colonial settlement, the Delta (and California overall) was radically different than it is today. Undammed rivers flowed into a vast complex of wetlands and branching channels. These wetlands acted like large sponges, absorbing seasonal floodwaters in the winter months and slowly releasing that water during the dry season. It is generally believed that this Delta was predominantly freshwater most of the time, with some variability, only becoming salty during times of prolonged drought, though the exact nature of these dynamics is still debated.",
    figureLabel:
      "Map of the Bay and Delta waterways. Saltwater enters from San Francisco Bay, freshwater flows out from the Sacramento and San Joaquin rivers, and they mix around Suisun Bay.",
    key: {
      saltwater: "Saltwater",
      freshwater: "Freshwater",
      zone: "Low salinity zone, where the two typically mix",
    },
  },
  eras: [
    {
      era: "reclamation",
      title: "Reclamation: Salt reaches further inland",
      key: "Annual maximum intrusion of X2, 1921–1943",
      text: "Between 1860 and 1930, much of the Delta’s wetlands was reclaimed for farmland. Earthen levees separated rivers from their floodplains, while channels were widened and deepened. Upstream development, dams, and diversions also began to reduce the flow of freshwater into the Delta. Together, these changes allowed saltwater to reach farther inland during dry seasons and droughts. This affected freshwater supplies for people and agriculture and helped lead to salinity regulations.",
      highlights: [
        "Upstream development, dams, and diversions also began to reduce the flow of freshwater into the Delta",
      ],
    },
    {
      era: "management",
      title: "Today: Holding saltwater downstream",
      key: "Annual maximum intrusion of X2, 1944–1990",
      text: "Water and salinity management efforts over the past century have focused on keeping the low salinity zone at the downstream edge of the Delta, near the confluence of the Sacramento and San Joaquin rivers. Each year, the salinity field is meticulously modeled and managed through freshwater flow operations and physical infrastructure aimed at reducing saltwater intrusion into the Delta.",
      highlights: [
        "keeping the low salinity zone at the downstream edge of the Delta",
      ],
    },
  ],
} as const;

/** What covers the land, as the board's landscape maps color it. */
export type LandCover =
  | "water"
  | "wetland"
  | "natural"
  | "urban"
  | "agriculture";

/** A class as its source data names it, and the land cover it is colored as. */
export type LandscapeClass = { value: string; cover: LandCover };

export const BAU_DRIVERS: {
  title: string;
  reclamation: {
    title: string;
    text: string;
    /** The swipe map's two sides, each with its source's own classes. */
    landscapes: Record<
      "early1800s" | "in2015",
      { title: string; classes: LandscapeClass[] }
    >;
    /** The key both sides of the swipe map share. */
    covers: { cover: LandCover; label: string }[];
    credit: string;
  };
  subsidence: {
    title: string;
    text: string;
    /** Phrases set in blue where they appear in the text. */
    highlights: string[];
    mapTitle: string;
    scale: [string, string];
  };
  climate: { title: string; text: string; highlights: string[] };
} = {
  title: "Drained wetlands, sinking land and rising seas",
  reclamation: {
    title: "Land reclamation: Turning wetlands into farmland",
    text: "Land reclamation transformed the Delta. More than 95% of its wetlands were lost, along with much of its transitional, riparian, and upland habitat. Much of this land is now used for agriculture or urban development.",
    landscapes: {
      early1800s: {
        title: "Historical landscape",
        classes: [
          { value: "Emergent Marsh", cover: "wetland" },
          { value: "Seasonal Wetlands", cover: "natural" },
          { value: "Riparian Mosaic", cover: "natural" },
          { value: "Oak Savanna Grassland", cover: "natural" },
          { value: "Open Water", cover: "water" },
        ],
      },
      in2015: {
        title: "Modern landscape",
        classes: [
          { value: "P | PASTURE", cover: "agriculture" },
          { value: "F | FIELD CROPS", cover: "agriculture" },
          { value: "T | TRUCK NURSERY AND BERRY CROPS", cover: "agriculture" },
          { value: "I | IDLE", cover: "agriculture" },
          {
            value: "S | SEMIAGRICULTURAL AND INCIDENTAL TO AGRICULTURE",
            cover: "agriculture",
          },
          { value: "V | VINEYARD", cover: "agriculture" },
          { value: "D | DECIDUOUS FRUITS AND NUTS", cover: "agriculture" },
          { value: "R | RICE", cover: "agriculture" },
          { value: "C | CITRUS AND SUBTROPICAL", cover: "agriculture" },
          { value: "NV | NATIVE VEGETATION", cover: "natural" },
          { value: "NR | RIPARIAN VEGETATION", cover: "natural" },
          { value: "U | URBAN", cover: "urban" },
          { value: "NW | WATER SURFACE", cover: "water" },
        ],
      },
    },
    covers: [
      { cover: "wetland", label: "Freshwater emergent wetland" },
      { cover: "natural", label: "Other natural areas" },
      { cover: "agriculture", label: "Agriculture" },
      { cover: "urban", label: "Urban" },
      { cover: "water", label: "Water" },
    ],
    credit:
      "Historic habitat mapping data courtesy of SFEI. 2015 land use mapped by Land IQ (CDFW BIOS ds2791).",
  },
  subsidence: {
    title: "Subsidence: Losing the Delta’s peat soils",
    text: "One unintended consequence of land reclamation is land subsidence. Draining land for agriculture exposed the Delta’s peat soils to air, causing them to decompose. As the organic matter breaks down, carbon is released into the atmosphere and the land surface sinks \u2013 a process called subsidence. Because of this process, some areas of the Delta are as much as 25 feet below sea level. Scientists estimate that across the Delta, 66% of its peat soils are already gone, creating 2.65 billion cubic meters of airspace that is below sea level. This ongoing subsidence makes the Delta’s levees increasingly vulnerable to failure, and if levees fail, salinity will likely intrude into the Delta.",
    highlights: [
      "One unintended consequence of land reclamation is land subsidence",
      "Because of this process, some areas of the Delta are as much as 25 feet below sea level",
    ],
    mapTitle: "Land elevation",
    scale: ["25 feet below sea level", "Sea level"],
  },
  climate: {
    title: "Climate change: Higher seas, deeper droughts",
    text: "Climate change is impacting the Delta through higher temperatures, more extreme weather patterns, sea level rise and more intense droughts. All of these will place increasing stress on California’s current water system, and on water and salinity management in the Delta in particular. Stronger storm events and sea level rise will increase the vulnerability of levees and push tidal salinity further into the Delta. Higher temperatures and more extreme, multi-year droughts will stretch and potentially exceed the water supplies required to maintain current standards.",
    highlights: [
      "higher temperatures, more extreme weather patterns, sea level rise and more intense droughts",
    ],
  },
};

export const BAU_NEXT = {
  label: "Choose a future scenario",
  href: "/scenarios",
};
