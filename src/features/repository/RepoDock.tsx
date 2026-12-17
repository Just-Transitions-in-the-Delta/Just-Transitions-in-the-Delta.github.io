// The repository pages' navigation below lg, where the tab strip and the rail don't fit: the
// scenario stories' bottom dock (MobileStoryNav), in thumb reach. The left button names the
// section in view and opens the list of sections; "Pages" opens the list of the four pages.
// A page without sections has one button, which names the page and opens the list of pages.
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward'
import CheckIcon from '@mui/icons-material/Check'
import CloseIcon from '@mui/icons-material/Close'
import ExpandLessIcon from '@mui/icons-material/ExpandLess'
import GridViewIcon from '@mui/icons-material/GridView'
import { Box, ButtonBase, Drawer, IconButton, Stack, Typography } from '@mui/material'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { jtSpacing, navigation } from '@/theme'
import { focusRing } from '@/ui/focusRing'
import useScrollSpy from '@/ui/useScrollSpy'
import { HERO_ID } from './pageFrame'
import { REPO_PAGES, withoutHeadings, type RepoSection, type RepoTabKey } from './repoPages'

const { bottomDock } = navigation
const iconSx = { width: 22, height: 22 } as const

const dockButtonSx = {
  flex: 1,
  minWidth: 0,
  height: bottomDock.height - 12,
  justifyContent: 'flex-start',
  gap: jtSpacing.gap.sm,
  px: jtSpacing.gap.sm,
  borderRadius: 4,
  textAlign: 'left',
  color: 'common.white',
  '&:hover': { bgcolor: 'translucent.primaryGreen' },
  '&:focus-visible': focusRing,
} as const

const rowSx = (here: boolean) => ({
  width: 1,
  minHeight: 56,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-start',
  gap: jtSpacing.gap.sm,
  px: jtSpacing.component.sm,
  py: jtSpacing.gap.sm,
  borderRadius: 4,
  textAlign: 'left',
  textDecoration: 'none',
  color: here ? 'common.black' : 'common.white',
  bgcolor: here ? 'primary.main' : 'transparent',
  '&:hover': { bgcolor: here ? 'primary.main' : 'translucent.primaryGreen' },
  '&:focus-visible': focusRing,
})

const listSx = { listStyle: 'none', m: 0, mt: jtSpacing.gap.sm, p: 0 } as const

const scrollToSection = (id: string) => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  // 'instant', not 'auto': the site's global CSS makes 'auto' scroll smoothly.
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' })
}

/** The two lines on a dock button: what it is, and where the reader is. */
function DockLabel({ eyebrow, label, dark }: { eyebrow: string; label: string; dark?: boolean }) {
  return (
    <Stack sx={{ flex: 1, minWidth: 0, alignItems: 'flex-start' }}>
      <Typography
        variant="eyebrow"
        component="span"
        sx={{ color: dark ? 'common.black' : 'base.100' }}
      >
        {eyebrow}
      </Typography>
      <Typography variant="cardTitle" component="span" noWrap sx={{ maxWidth: 1 }}>
        {label}
      </Typography>
    </Stack>
  )
}

function DockSheet({
  open,
  onClose,
  onExited,
  eyebrow,
  title,
  children,
}: {
  open: boolean
  onClose: () => void
  onExited?: () => void
  eyebrow: string
  title: string
  children: ReactNode
}) {
  return (
    <Drawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          role: 'dialog',
          'aria-label': `${eyebrow}: ${title}`,
          sx: {
            maxHeight: '86dvh',
            bgcolor: 'base.700',
            backgroundImage: 'none',
            borderTop: 1,
            borderColor: 'border.default',
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            px: jtSpacing.gap.sm,
            pb: jtSpacing.component.lg,
          },
        },
        transition: { onExited },
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          flex: 'none',
          alignSelf: 'center',
          width: 40,
          height: 4,
          mt: jtSpacing.gap.sm,
          borderRadius: 1,
          bgcolor: 'base.400',
        }}
      />
      <Stack
        direction="row"
        sx={{
          alignItems: 'center',
          justifyContent: 'space-between',
          pl: jtSpacing.component.sm,
          pt: jtSpacing.gap.sm,
        }}
      >
        <Stack spacing={jtSpacing.gap.xs}>
          <Typography variant="eyebrow" component="p" sx={{ color: 'base.100' }}>
            {eyebrow}
          </Typography>
          <Typography variant="h4" component="h2">
            {title}
          </Typography>
        </Stack>
        <IconButton
          aria-label="Close"
          onClick={onClose}
          sx={{ color: 'common.white', bgcolor: 'base.500' }}
        >
          <CloseIcon />
        </IconButton>
      </Stack>
      {children}
    </Drawer>
  )
}

export default function RepoDock({
  current,
  sections = [],
}: {
  current: RepoTabKey
  sections?: RepoSection[]
}) {
  const [openSheet, setOpenSheet] = useState<'sections' | 'pages' | null>(null)
  const [pendingSection, setPendingSection] = useState<string | null>(null)

  const stops = withoutHeadings(sections)
  const activeId = useScrollSpy([HERO_ID, ...stops.map(({ id }) => id)])
  // -1 while the reader is still in the hero
  const activeIndex = stops.findIndex(({ id }) => id === activeId)
  const page = REPO_PAGES.find(({ key }) => key === current) ?? REPO_PAGES[0]

  const closeSheet = () => setOpenSheet(null)
  const openSection = (id: string) => {
    // Scroll once the sheet has gone: the open sheet locks the page's scroll.
    setPendingSection(id)
    closeSheet()
  }

  return (
    <>
      <Box
        component="nav"
        aria-label="Resources navigation"
        sx={{
          position: 'fixed',
          zIndex: bottomDock.zIndex,
          left: bottomDock.inset,
          right: bottomDock.inset,
          bottom: bottomDock.inset,
          height: bottomDock.height,
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          gap: jtSpacing.gap.xs,
          px: jtSpacing.gap.xs,
          bgcolor: 'base.900',
          border: 1,
          borderColor: 'border.default',
          borderRadius: 5,
          boxShadow: navigation.dropdownShadow,
        }}
      >
        {stops.length === 0 ? (
          <ButtonBase
            onClick={() => setOpenSheet('pages')}
            aria-haspopup="dialog"
            aria-label={`Resources: ${page.label}. Show all pages`}
            sx={dockButtonSx}
          >
            <GridViewIcon sx={iconSx} />
            <DockLabel eyebrow="Resources" label={page.label} />
            <ExpandLessIcon sx={iconSx} />
          </ButtonBase>
        ) : (
          <>
            {activeIndex === -1 ? (
              <ButtonBase
                onClick={() => scrollToSection(stops[0].id)}
                sx={{
                  ...dockButtonSx,
                  color: 'common.black',
                  bgcolor: 'primary.main',
                  '&:hover': { bgcolor: 'primary.main' },
                }}
              >
                <ArrowDownwardIcon sx={iconSx} />
                <DockLabel eyebrow="Start reading" label={stops[0].label} dark />
              </ButtonBase>
            ) : (
              <ButtonBase
                onClick={() => setOpenSheet('sections')}
                aria-haspopup="dialog"
                aria-label={`On this page: ${stops[activeIndex].label}. Show all sections`}
                sx={dockButtonSx}
              >
                <DockLabel eyebrow="On this page" label={stops[activeIndex].label} />
                <ExpandLessIcon sx={iconSx} />
              </ButtonBase>
            )}
            <Box aria-hidden="true" sx={{ width: '1px', height: 36, bgcolor: 'border.default' }} />
            <ButtonBase
              onClick={() => setOpenSheet('pages')}
              aria-haspopup="dialog"
              aria-label="Pages in Resources"
              sx={{
                width: 64,
                height: bottomDock.height - 12,
                flexDirection: 'column',
                gap: jtSpacing.gap.xs,
                borderRadius: 4,
                color: 'common.white',
                '&:hover': { bgcolor: 'translucent.primaryGreen' },
                '&:focus-visible': focusRing,
              }}
            >
              <GridViewIcon sx={iconSx} />
              <Typography variant="controlLabel" component="span">
                Pages
              </Typography>
            </ButtonBase>
          </>
        )}
      </Box>

      {/* Every section, where the reader is, and the ones already passed. */}
      <DockSheet
        open={openSheet === 'sections'}
        onClose={closeSheet}
        onExited={() => {
          if (pendingSection) scrollToSection(pendingSection)
          setPendingSection(null)
        }}
        eyebrow="On this page"
        title={page.label}
      >
        <Box component="ul" aria-label="Sections" sx={listSx}>
          {sections.map((section) => {
            const index = stops.indexOf(section)
            if (index === -1) {
              return (
                <Typography
                  key={section.id}
                  variant="eyebrow"
                  component="li"
                  sx={{
                    px: jtSpacing.component.sm,
                    pt: jtSpacing.component.sm,
                    pb: jtSpacing.gap.xs,
                    color: 'primary.main',
                  }}
                >
                  {section.label}
                </Typography>
              )
            }
            const here = index === activeIndex
            return (
              <li key={section.id}>
                <ButtonBase
                  onClick={() => openSection(section.id)}
                  aria-current={here ? 'true' : undefined}
                  sx={rowSx(here)}
                >
                  <Stack sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="cardTitle" component="span">
                      {section.label}
                    </Typography>
                    {section.detail && (
                      <Typography
                        variant="meta"
                        component="span"
                        sx={{ color: here ? 'common.black' : 'base.100' }}
                      >
                        {section.detail}
                      </Typography>
                    )}
                  </Stack>
                  {index < activeIndex && (
                    <CheckIcon
                      titleAccess="Read"
                      sx={{ width: 20, height: 20, color: 'primary.main' }}
                    />
                  )}
                </ButtonBase>
              </li>
            )
          })}
        </Box>
      </DockSheet>

      <DockSheet
        open={openSheet === 'pages'}
        onClose={closeSheet}
        eyebrow="Resources"
        title="All pages"
      >
        <Box component="ul" aria-label="Pages" sx={listSx}>
          {REPO_PAGES.map(({ key, n, label, to }) => {
            const here = key === current
            return (
              <li key={key}>
                <ButtonBase
                  component={Link}
                  to={to}
                  onClick={closeSheet}
                  aria-current={here ? 'page' : undefined}
                  sx={rowSx(here)}
                >
                  <Typography
                    variant="numberBadge"
                    component="span"
                    sx={{ width: 24, color: here ? 'common.black' : 'primary.main' }}
                  >
                    {n}
                  </Typography>
                  <Typography variant="cardTitle" component="span">
                    {label}
                  </Typography>
                </ButtonBase>
              </li>
            )
          })}
        </Box>
      </DockSheet>
    </>
  )
}
