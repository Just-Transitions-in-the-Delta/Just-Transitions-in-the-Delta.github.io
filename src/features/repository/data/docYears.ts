/* Project Documentation & Reports — content ported verbatim from the
   design handoff (repo-docs.jsx `DOC_YEARS`). Where each file is kept is
   set with the helpers in documentLinks.ts. */
import { onBox } from './documentLinks'
import type { DocumentLink } from './documentLinks'

const IMG = '/images/repo/'

export interface DocItem {
  badge: string
  title: string
  img?: string
  /** Solid-green title cover instead of an image (e.g. Executive Summary). */
  green?: boolean
  desc: string
  actions: DocumentLink[]
}

export interface Workshop {
  /** Anchor for the page rail. */
  id: string
  /** The date column on the timeline: month and day, or the year when there is no one day. */
  day: string
  /** ISO date for the <time> element, when the workshop has one day. */
  isoDate?: string
  date: string
  title: string
  /** A shorter title for the section bar. */
  shortTitle?: string
  tag?: string
  docs: DocItem[]
}

export interface DocYear {
  year: string
  workshops: Workshop[]
}

export const DOC_YEARS: DocYear[] = [
  {
    year: '2026',
    workshops: [
      {
        id: 'public-workshop-3',
        day: 'Nov 05',
        isoDate: '2026-11-05',
        date: 'November 5th, 2026',
        title: 'Final Public Workshop #3',
        docs: [
          {
            badge: 'Report',
            title: 'Full Report',
            img: IMG + 'report-cover.png',
            desc: 'Complete workshop documentation and summary of public feedback and findings.',
            actions: [onBox('2661596800600')],
          },
        ],
      },
    ],
  },
  {
    year: '2025',
    workshops: [
      {
        id: 'tribal-workshop',
        day: 'Dec 02',
        isoDate: '2025-12-02',
        date: 'December 2nd, 2025',
        title: 'Tribal Workshop',
        tag: 'Eco-Cultural Values & Uses (with COEQWAL)',
        docs: [
          {
            badge: 'Report',
            title: 'Full Report',
            img: IMG + 'report-cover.png',
            desc: 'Complete workshop documentation and summary of tribal feedback and findings.',
            actions: [onBox('2659123575728')],
          },
        ],
      },
      {
        id: 'public-workshop-2',
        day: 'Jun 09',
        isoDate: '2025-06-09',
        date: 'June 9th, 2025',
        title: 'Public Workshop #2',
        docs: [
          {
            badge: 'Summary',
            title: 'Executive Summary',
            green: true,
            desc: 'High-level overview of workshop findings and scenario rankings.',
            actions: [onBox('2659381381332')],
          },
          {
            badge: 'Report',
            title: 'Full Report',
            img: IMG + 'report-cover.png',
            desc: 'Complete workshop documentation and summary of public feedback and findings.',
            actions: [onBox('2659336669754')],
          },
          {
            badge: 'Appendix',
            title: 'Appendix',
            img: IMG + 'watershed.png',
            desc: 'Resources and tools utilized in the public workshop and exhibition.',
            actions: [onBox('2659360811566')],
          },
        ],
      },
    ],
  },
  {
    year: '2024',
    workshops: [
      {
        id: 'environmental-justice-workshop',
        day: 'Dec 03',
        isoDate: '2024-12-03',
        date: 'December 3rd, 2024',
        title: 'Environmental Justice Workshop',
        shortTitle: 'Environmental Justice',
        docs: [
          {
            badge: 'Report',
            title: 'Full Report',
            img: IMG + 'report-cover.png',
            desc: 'Complete workshop documentation and summary of public feedback and findings.',
            actions: [onBox('2659357730219')],
          },
        ],
      },
      {
        id: 'public-workshop-1',
        day: 'Jun 11',
        isoDate: '2024-06-11',
        date: 'June 11th, 2024',
        title: 'Public Workshop #1',
        docs: [
          {
            badge: 'Summary',
            title: 'Executive Summary',
            green: true,
            desc: 'High-level overview of workshop findings and scenario rankings.',
            actions: [onBox('2659371634954')],
          },
          {
            badge: 'Recording',
            title: 'Plenary Session Live Recording',
            img: IMG + 'plenary.png',
            desc: 'Research team presentation with interview and scenario overviews.',
            actions: [onBox('2661242548634')],
          },
          {
            badge: 'Report',
            title: 'Full Report',
            img: IMG + 'report-cover.png',
            desc: 'Complete workshop summary of findings and documentation.',
            actions: [onBox('2659359608566')],
          },
          {
            badge: 'Workbooks',
            title: 'Breakout Session Workbooks',
            img: IMG + 'workbook.png',
            desc: 'Scanned copies of the breakout sessions workbook results (distilled in full report).',
            actions: [onBox('2659340368487', 'Group 1.A'), onBox('2659372326514', 'Group 1.B')],
          },
          {
            badge: 'Slides',
            title: 'Presentation Slides',
            img: IMG + 'project-goals.png',
            desc: 'Introduction to the project objectives and workshop goals.',
            actions: [onBox('2659373490736')],
          },
          {
            badge: 'Slides',
            title: 'Interview Presentation Slides',
            img: IMG + 'interview.png',
            desc: 'Extensive summary analysis of responses from the initial interviews.',
            actions: [onBox('2659338712782')],
          },
        ],
      },
    ],
  },
  {
    year: '2023',
    workshops: [
      {
        id: 'context-gathering',
        day: '2023',
        date: 'Context Gathering',
        title: 'Context Gathering',
        docs: [
          {
            badge: 'Brochure',
            title: 'Project Brochure',
            img: IMG + 'brochure.png',
            desc: 'Overview of the Just Transitions project and core objectives.',
            actions: [onBox('2659334550473')],
          },
          {
            badge: 'Fact Sheet',
            title: 'Fact Sheet',
            img: IMG + 'factsheet.png',
            desc: 'The drivers of change and management strategies in the Delta.',
            actions: [onBox('2659334788709')],
          },
        ],
      },
    ],
  },
]

/** Total document count, for the repo hero meta row. */
export const DOC_COUNT = DOC_YEARS.reduce(
  (sum, y) => sum + y.workshops.reduce((s, w) => s + w.docs.length, 0),
  0,
)
