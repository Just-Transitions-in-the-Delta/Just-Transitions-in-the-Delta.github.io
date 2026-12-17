// Shared repository-page shell: navbar, the page tabs, the hero, the page body and the footer.
// It navigates as the scenario stories do: below lg a bottom dock (RepoDock) carries the pages
// and the page's sections; from lg the pages are tabs, with the sections in a bar under them
// until xl and in a rail beside the content from xl up.
import type { ReactNode } from 'react'
import { Box, Container, useMediaQuery, useTheme } from '@mui/material'
import { Footer, Navbar, NavRail } from '@/ui'
import { jtSpacing, navigation } from '@/theme'
import RepoDock from './RepoDock'
import RepoHero from './RepoHero'
import RepoTabs from './RepoTabs'
import { pageFrameSx } from './pageFrame'
import { withoutHeadings, type RepoSection, type RepoTabKey } from './repoPages'

interface RepoLayoutProps {
  title: ReactNode
  lede: string
  current: RepoTabKey
  /** A photograph behind the hero. */
  heroImage?: string
  /** The page's main links, in the hero. */
  heroActions?: ReactNode
  /** The page's sections, listed in the rail, the bar and the dock. */
  rail?: RepoSection[]
  children: ReactNode
}

export default function RepoLayout({
  title,
  lede,
  current,
  heroImage,
  heroActions,
  rail,
  children,
}: RepoLayoutProps) {
  const theme = useTheme()
  const isLgUp = useMediaQuery(theme.breakpoints.up('lg'), { noSsr: true })
  const isXlUp = useMediaQuery(theme.breakpoints.up('xl'), { noSsr: true })

  return (
    <>
      <Navbar />
      {isLgUp && (
        <RepoTabs
          current={current}
          // The bar leaves out headings, so the sections fit on one line
          sections={rail && !isXlUp ? withoutHeadings(rail) : undefined}
        />
      )}
      <RepoHero title={title} lede={lede} image={heroImage} actions={heroActions} />
      <Container
        component="main"
        maxWidth={false}
        sx={{ ...pageFrameSx, pb: { xs: jtSpacing.section.md, md: jtSpacing.section.xl } }}
      >
        {rail && isXlUp ? (
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: `${navigation.railColumn} minmax(0, 1fr)`,
              columnGap: jtSpacing.section.md,
            }}
          >
            {/* The cell stretches the row's height, so the sticky rail inside it pins */}
            <Box>
              <NavRail variant="page" items={rail} ariaLabel="Page sections" />
            </Box>
            <Box sx={{ minWidth: 0 }}>{children}</Box>
          </Box>
        ) : (
          children
        )}
      </Container>
      <Footer />
      {/* Below lg: the bottom dock, and room under the footer so it never covers it. */}
      {!isLgUp && (
        <>
          <RepoDock current={current} sections={rail} />
          <Box
            aria-hidden="true"
            sx={{ height: navigation.bottomDock.clearance, bgcolor: 'base.900' }}
          />
        </>
      )}
    </>
  )
}
