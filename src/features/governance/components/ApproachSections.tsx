// The words before the path tree: why the team turned to the Adaptation Plan, how the
// scenarios meet it, and the five alignment levels each action was rated on. Built from the
// site's own patterns: the criterion pages' stats, StageChip, and the bordered note.
import { Box, Stack, Typography } from '@mui/material'
import { visuallyHidden } from '@mui/utils'
import { scenarioName } from '@/content/names'
import { jtSpacing } from '@/theme'
import { Icon, ScrollReveal, Section, SectionHead, StageChip } from '@/ui'
import { focusRing } from '@/ui/focusRing'
import { newTabProps } from '@/ui/linkTarget'
import { borderedPanelSx } from '@/ui/surfaceStyles'
import { ALIGNMENT_SECTION, APPROACH_SECTION, GOVERNANCE_INTRO, type TextRun } from '../content'
import type { GovernanceScenarioKey } from '../data/types'
import AlignmentTarget from './AlignmentTarget'

const PROSE_WIDTH = '70ch'
const rule = { borderTop: 1, borderColor: 'border.subtle' } as const
/** The project's own scenarios the team rated, then the one it added. */
const EXAMINED: GovernanceScenarioKey[] = ['em', 'ngw', 'bf', 'cor', 'tunnel']
const ADDED: GovernanceScenarioKey = 'more'

/** Text on the left, its figures on the right, as on the criterion pages. */
const splitSx = {
  display: 'grid',
  gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 7fr) minmax(0, 5fr)' },
  columnGap: jtSpacing.section.md,
  rowGap: jtSpacing.component.xl,
  alignItems: 'start',
} as const

const listReset = { m: 0, p: 0, listStyle: 'none' } as const

/** Emphasis is color, not weight or italics: the design system keeps those in variants. */
function Runs({ runs }: { runs: readonly TextRun[] }) {
  return runs.map((run, index) => {
    if (typeof run === 'string') return run
    if ('hl' in run)
      return (
        <Box key={index} component="span" sx={{ color: 'primary.main' }}>
          {run.hl}
        </Box>
      )
    if ('link' in run)
      return (
        <Typography
          key={index}
          variant="body1Strong"
          component="a"
          href={run.href}
          {...newTabProps(run.href)}
          sx={{
            color: 'primary.main',
            textDecoration: 'underline',
            textUnderlineOffset: '0.15em',
            '&:hover': { color: 'common.white' },
            '&:focus-visible': focusRing,
          }}
        >
          {run.link}
          <Box
            component="span"
            sx={{ display: 'inline-flex', verticalAlign: 'middle', ml: jtSpacing.gap.xs }}
          >
            <Icon name="arrow-up-right" size={16} />
          </Box>
          <Box component="span" sx={visuallyHidden}>
            {' (opens in a new tab)'}
          </Box>
        </Typography>
      )
    return (
      <Typography
        key={index}
        variant="body1Strong"
        component="span"
        sx={{ color: 'strong' in run ? 'common.white' : 'primary.main' }}
      >
        {'strong' in run ? run.strong : run.hlStrong}
      </Typography>
    )
  })
}

/** A small uppercase label over a group: the list's name, not a heading in the outline. */
function GroupLabel({ children, id }: { children: string; id: string }) {
  return (
    <Typography variant="columnHead" component="p" id={id} sx={{ color: 'base.100' }}>
      {children}
    </Typography>
  )
}

export default function ApproachSections() {
  return (
    <>
      {/* The question, and what answering it would take. */}
      <Section sx={{ pb: { xs: 0, md: 0 } }}>
        <ScrollReveal sx={splitSx}>
          <Stack spacing={jtSpacing.component.md}>
            <Typography variant="body1" sx={{ color: 'common.white' }}>
              <Runs runs={GOVERNANCE_INTRO.lead} />
            </Typography>
            <Typography variant="body1" sx={{ color: 'common.white' }}>
              <Runs runs={GOVERNANCE_INTRO.body} />
            </Typography>
          </Stack>
          <Stack spacing={jtSpacing.component.sm}>
            <GroupLabel id="governance-factors">{GOVERNANCE_INTRO.factorsLabel}</GroupLabel>
            <Box
              component="ul"
              aria-labelledby="governance-factors"
              sx={{ ...listReset, borderBottom: 1, borderColor: 'border.subtle' }}
            >
              {GOVERNANCE_INTRO.factors.map((factor) => (
                <Typography
                  key={factor}
                  variant="body1"
                  component="li"
                  sx={{ ...rule, py: jtSpacing.component.sm, color: 'common.white' }}
                >
                  {factor}
                </Typography>
              ))}
            </Box>
          </Stack>
        </ScrollReveal>
      </Section>

      <Section id={APPROACH_SECTION.id} sx={{ pb: { xs: 0, md: 0 } }}>
        <SectionHead title={APPROACH_SECTION.title} />

        {/* What the team did with the plan and what adaptive governance means, beside the
            plan's size. */}
        <ScrollReveal sx={splitSx}>
          <Stack spacing={jtSpacing.gap.md}>
            {APPROACH_SECTION.body.map((paragraph, index) => (
              <Typography key={index} variant="body1" sx={{ color: 'common.white' }}>
                <Runs runs={paragraph} />
              </Typography>
            ))}
            <Typography variant="body1" sx={{ color: 'base.100' }}>
              <Runs runs={APPROACH_SECTION.definition} />
            </Typography>
          </Stack>
          <Box
            component="ul"
            sx={{
              ...listReset,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: jtSpacing.gap.lg,
              pt: jtSpacing.gap.sm,
              ...rule,
            }}
          >
            {APPROACH_SECTION.stats.map((stat) => (
              <Stack key={stat.value} component="li" spacing={jtSpacing.gap.xs}>
                <Typography variant="statNumber" component="p" sx={{ color: 'primary.main' }}>
                  {stat.value}
                </Typography>
                <Typography variant="body2" sx={{ color: 'base.100' }}>
                  {stat.label}
                </Typography>
              </Stack>
            ))}
          </Box>
        </ScrollReveal>

        {/* The subsection: which scenarios, and the five levels each action was rated on. */}
        <Stack
          spacing={jtSpacing.component.xl}
          sx={{ ...rule, mt: jtSpacing.section.md, pt: jtSpacing.section.sm }}
        >
          <ScrollReveal>
            <Stack spacing={jtSpacing.component.md}>
              <Typography variant="h3" component="h3" sx={{ color: 'common.white' }}>
                {ALIGNMENT_SECTION.title}
              </Typography>
              <Typography variant="body1" sx={{ maxWidth: PROSE_WIDTH, color: 'base.100' }}>
                {ALIGNMENT_SECTION.intro}
              </Typography>
            </Stack>
          </ScrollReveal>

          <ScrollReveal>
            <Stack spacing={jtSpacing.component.sm}>
              <GroupLabel id="governance-scenarios">{ALIGNMENT_SECTION.scenariosLabel}</GroupLabel>
              <Box
                component="ul"
                aria-labelledby="governance-scenarios"
                sx={{ ...listReset, display: 'flex', flexWrap: 'wrap', gap: jtSpacing.gap.sm }}
              >
                {EXAMINED.map((key) => (
                  <li key={key}>
                    <StageChip label={scenarioName(key)} />
                  </li>
                ))}
                <li>
                  <StageChip label={`${scenarioName(ADDED)} · ${ALIGNMENT_SECTION.added}`} on />
                </li>
              </Box>
              <Typography variant="body1" sx={{ maxWidth: PROSE_WIDTH, color: 'base.100' }}>
                <Runs
                  runs={ALIGNMENT_SECTION.scenariosNote(scenarioName('bau'), scenarioName(ADDED))}
                />
              </Typography>
            </Stack>
          </ScrollReveal>

          <ScrollReveal>
            <Stack spacing={jtSpacing.component.lg}>
              <GroupLabel id="governance-levels">{ALIGNMENT_SECTION.levelsLabel}</GroupLabel>
              <AlignmentTarget />
            </Stack>
          </ScrollReveal>

          <ScrollReveal>
            <Box role="note" sx={[borderedPanelSx, { maxWidth: 820 }]}>
              <Stack spacing={jtSpacing.component.sm}>
                <Typography variant="columnHead" component="p" sx={{ color: 'common.white' }}>
                  {ALIGNMENT_SECTION.note.title}
                </Typography>
                <Typography variant="body1" sx={{ color: 'base.100' }}>
                  <Runs runs={ALIGNMENT_SECTION.note.text} />
                </Typography>
              </Stack>
            </Box>
          </ScrollReveal>
        </Stack>
      </Section>
    </>
  )
}
