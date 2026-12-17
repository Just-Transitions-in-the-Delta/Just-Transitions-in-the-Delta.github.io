// The four repository pages, for the tab strip (from lg up) and the bottom dock (below lg).
import type { NavRailItem } from '@/ui'

export type RepoTabKey = 'docs' | 'data' | 'learning' | 'resources'

export interface RepoPage {
  key: RepoTabKey
  n: string
  label: string
  to: string
}

export const REPO_PAGES: RepoPage[] = [
  { key: 'docs', n: '01', label: 'Project Documentation', to: '/pages/project-documentation' },
  { key: 'data', n: '02', label: 'Scenario Modeling Data', to: '/pages/scenario-data' },
  { key: 'learning', n: '03', label: 'Service Learning', to: '/pages/service-learning' },
  { key: 'resources', n: '04', label: 'References & Resources', to: '/pages/resources' },
]

/** A section of a repository page. Where some are indented, the others are their headings. */
export interface RepoSection extends NavRailItem {
  /** A line under the label in the dock's list, e.g. a workshop's date. */
  detail?: string
}

/** The sections themselves, without the headings that only group them. */
export const withoutHeadings = (sections: RepoSection[]) =>
  sections.some((section) => section.indent)
    ? sections.filter((section) => section.indent)
    : sections
