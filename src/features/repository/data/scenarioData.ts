// What the Scenario Modeling Data page offers and where it lives on Box.
import { onBox } from './documentLinks'

/**
 * The "Scenario Modeling Data" folder's own share link. Going through the parent folder's link
 * takes people signed in to Box to the parent instead.
 */
const DATA_FOLDER = 'https://ucdavis.app.box.com/s/a1xdrst3p0p0whj715miavcrrt71w0t0'

/** Links into the "Scenario Modeling Data" folder on Box. */
export const DATA_LINKS = {
  folder: DATA_FOLDER,
  guide: onBox('2659852818109').href,
  notebook: onBox('2659854877210').href,
  adaptation: `${DATA_FOLDER}/folder/448140042016`,
  outflow: `${DATA_FOLDER}/folder/448136769078`,
}

export const DATASETS = [
  {
    title: 'Adaptation Scenarios',
    body: 'Five scenarios and their two baselines, with and without 2 feet of sea level rise.',
    facts: [
      ['Measurements', 'Salinity, water temperature'],
      ['Stations', '387'],
      ['Dates', 'October 2018 to December 2020'],
      ['Size', '28 files, 7.5 GB'],
    ],
    href: DATA_LINKS.adaptation,
  },
  {
    title: 'Outflow Variations',
    body: '30% more and 10% less Delta outflow, and the historical baseline.',
    facts: [
      ['Measurements', 'Salinity, water temperature, water level, velocity'],
      ['Stations', '405'],
      ['Dates', 'October 2020 to January 2022'],
      ['Size', '18 files, 2.3 GB'],
    ],
    href: DATA_LINKS.outflow,
  },
] as const

/** Which baseline file each scenario is compared with, by the names used in the files. */
export const BASELINE_PAIRS = [
  {
    scenarios: 'Bolster and Fortify, Eco Machine, New Green Watershed',
    baseline: 'Business as Usual',
  },
  {
    scenarios: 'Calling on Reserves, A Tunnel',
    baseline: 'Business as Usual (CalSim)',
  },
  {
    scenarios: 'Increased Delta Outflow, Decreased Delta Outflow',
    baseline: 'Historical Baseline',
  },
] as const
