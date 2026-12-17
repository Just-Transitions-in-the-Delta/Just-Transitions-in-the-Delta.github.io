// The strip under the navbar that switches between the four repository pages: numbered
// segments, the current one filled green (the same pattern as the scenario story tabs). From lg
// to xl it also carries the page's section bar; below lg the page shows RepoDock instead.
import { Link } from 'react-router-dom'
import { Box, Container, Typography } from '@mui/material'
import { jtSpacing, navigation } from '@/theme'
import { SectionBar, type NavRailItem } from '@/ui'
import { focusRing } from '@/ui/focusRing'
import { pageFrameSx } from './pageFrame'
import { REPO_PAGES, type RepoTabKey } from './repoPages'

/** Top-level switcher linking the four repository pages. */
export default function RepoTabs({
  current,
  sections,
}: {
  current: RepoTabKey
  /** The page's sections, for the bar under the tabs. */
  sections?: NavRailItem[]
}) {
  return (
    <Box
      component="nav"
      aria-label="Repository sections"
      sx={{
        position: 'sticky',
        top: navigation.barHeight,
        zIndex: 90,
        bgcolor: 'base.700',
        borderBottom: 1,
        borderColor: 'border.subtle',
        boxShadow: (theme) => theme.navigation.dropdownShadow,
      }}
    >
      <Container maxWidth={false} sx={{ ...pageFrameSx, display: 'flex' }}>
        {REPO_PAGES.map((tab) => {
          const active = tab.key === current
          return (
            <Box
              key={tab.key}
              component={Link}
              to={tab.to}
              aria-current={active ? 'page' : undefined}
              sx={{
                flex: '1 0 auto',
                display: 'flex',
                alignItems: 'center',
                gap: jtSpacing.gap.sm,
                minHeight: 56,
                px: jtSpacing.component.md,
                color: active ? 'common.black' : 'common.white',
                bgcolor: active ? 'primary.main' : 'transparent',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
                transition: 'background-color 200ms ease, color 200ms ease',
                '& .repo-tab-number': { transition: 'transform 200ms ease' },
                '&:hover': {
                  bgcolor: active ? 'primary.main' : 'translucent.primaryGreen',
                },
                '&:hover .repo-tab-number': { transform: active ? 'none' : 'translateY(-2px)' },
                '&:focus-visible': focusRing,
              }}
            >
              <Typography
                className="repo-tab-number"
                component="span"
                variant="numberBadge"
                sx={{ color: active ? 'common.black' : 'primary.main' }}
              >
                {tab.n}
              </Typography>
              <Typography component="span" variant="button">
                {tab.label}
              </Typography>
            </Box>
          )
        })}
      </Container>
      {sections && <SectionBar sections={sections} />}
    </Box>
  )
}
