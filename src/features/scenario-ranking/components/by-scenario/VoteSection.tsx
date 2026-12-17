import AddRoundedIcon from '@mui/icons-material/AddRounded'
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded'
import RemoveRoundedIcon from '@mui/icons-material/RemoveRounded'
import { Box, Button, ButtonBase, Stack, Typography, useMediaQuery, useTheme } from '@mui/material'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { adaptationScenarios, baseline } from '@/content/scenarios'
import { scenarioSlug } from '@/content/names'
import { jtSpacing, navigation, ranking } from '@/theme'
import { ActionButton, TextLink } from '@/ui'
import { focusRing } from '@/ui/focusRing'
import { borderedPanelSx, raisedCardSx } from '@/ui/surfaceStyles'
import { assetUrl } from '@/utils/baseUrl'
import { TEAMS } from '../../model/teams'
import { voteBackend } from '../../model/voteBackend'
import { VOTE_POINTS, emptyAllocation, isZipcode, pointsUsed, toShares } from '../../model/votes'
import type { Allocation, VoteDetails, VoteKey, VoteShares, VoteTally } from '../../model/votes'
import Jar from './Jar'
import PartsRow from './PartsRow'
import RankingSection from './RankingSection'
import VoteDetailsFields from './VoteDetailsFields'
import VoteResults from './VoteResults'
import Water from './Water'
import { useStickyTop } from './useStickyTop'
import {
  BALLOT,
  RESULTS_MAP_ID,
  SCENARIO_NAME,
  ZIPCODE_FIELD_ID,
  everyonesParts,
  glassSx,
  leaderOf,
  partsLabel,
} from './voteDisplay'

// The public vote as a jar of fresh water: ten parts a visitor pours into one tank per
// future, then sends. Each future is one ballot card (its photo, story and tank). Sending
// shows everyone's water in the same tanks, with the visitor's own pour marked, and turns the
// jar panel into a summary. One jar per visitor: a sent vote is final.

/** This browser's vote, kept so a visitor sees the result instead of a full jar. */
const STORAGE_KEY = 'jt.scenarioVote.v1'

const { vote } = ranking

const storyBySlug = Object.fromEntries(
  [baseline, ...adaptationScenarios].map((story) => [story.slug, story]),
)

/** Business as Usual has no story page in the vote, so its card has no link. */
const NO_STORY: ReadonlySet<VoteKey> = new Set<VoteKey>(['bau'])

/** The ranking's criteria in a sentence: "Ecology, …, and Economy". */
const CRITERIA = new Intl.ListFormat('en', { type: 'conjunction' }).format(
  TEAMS.map((team) => team.name),
)

/** A link inside a sentence, in bold green. */
function ProseLink({ to, children }: { to: string; children: string }) {
  return (
    <Box
      component={Link}
      to={to}
      sx={{
        color: 'primary.main',
        fontWeight: 700,
        textDecoration: 'underline',
        textUnderlineOffset: '0.15em',
        '&:hover': { color: 'common.white' },
        '&:focus-visible': focusRing,
      }}
    >
      {children}
    </Box>
  )
}

/** How the vote works, one entry per paragraph. */
const INTRODUCTION: ReactNode[] = [
  <>
    Once you are familiar with the <ProseLink to="/scenarios">scenarios</ProseLink> and how they
    were <ProseLink to="/scenarios/evaluation">evaluated</ProseLink>, this feature allows you to
    cast your vote for your most preferred adaptation scenario, and see how your vote compares with
    all others who participate.
  </>,
  'Below, you are provided with a virtual allocation of fresh water equal in quantity to all other participants. You can vote for your preferred scenario by ‘allocating’ that water into the scenario you most prefer. You can also distribute that allocation across more than one scenario if you have more than one preference or would like to combine elements of different scenarios.',
  <>
    Once you have allocated all your water, you have the option to provide the zip code for where
    you reside and to briefly explain why you prefer the scenario (or multiple scenarios) and then
    be sure to press <strong>“send your water”</strong> to have your vote counted with everyone
    else’s.
  </>,
  'Over time, we will provide updates on this site showing how the scenarios are ranking through this public voting process.',
]

interface SentVote {
  shares: VoteShares
}

function readStoredVote(): SentVote | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored ? (JSON.parse(stored) as SentVote) : null
  } catch {
    return null
  }
}

/** One part more or less for a scenario, never below 0 or past the jar. */
function step(allocation: Allocation, key: VoteKey, delta: 1 | -1): Allocation {
  const next = allocation[key] + delta
  if (next < 0 || (delta > 0 && pointsUsed(allocation) >= VOTE_POINTS)) return allocation
  return { ...allocation, [key]: next }
}

/** A tank's reading above its glass: its parts. */
function TankReading({ parts }: { parts: number }) {
  return (
    <Stack direction="row" useFlexGap spacing={jtSpacing.gap.xs} sx={{ alignItems: 'baseline' }}>
      <Typography variant="numberScore" component="span" sx={{ color: 'common.white' }}>
        {parts}
      </Typography>
      <Typography variant="captionSmall" component="span">
        {parts === 1 ? 'part' : 'parts'}
      </Typography>
    </Stack>
  )
}

/** Where the small-screen jar bar leads once the jar is empty. */
const SEND_ID = 'vote-send'

interface JarControls {
  left: number
  status: 'idle' | 'sending' | 'error'
  details: VoteDetails
  zipcodeError: boolean
  onDetails: (details: VoteDetails) => void
  onZipcodeBlur: () => void
  onSend: () => void
  onReset: () => void
}

function PartsLeft({ left }: { left: number }) {
  return (
    <Stack
      direction="row"
      spacing={jtSpacing.gap.xs}
      sx={{ alignItems: 'baseline', whiteSpace: 'nowrap' }}
      aria-live="polite"
    >
      <Typography variant="statNumber" component="p" sx={{ color: 'salinity.teal' }}>
        {left}
      </Typography>
      <Typography variant="body2" component="p">
        of {VOTE_POINTS} parts left
      </Typography>
    </Stack>
  )
}

function StartOver({ left, onReset }: Pick<JarControls, 'left' | 'onReset'>) {
  return (
    <Button
      variant="outlined"
      color="inherit"
      disabled={left === VOTE_POINTS}
      onClick={onReset}
      sx={{ borderColor: 'border.strong', whiteSpace: 'nowrap' }}
    >
      Start over
    </Button>
  )
}

function SendButton({ left, status, onSend }: Pick<JarControls, 'left' | 'status' | 'onSend'>) {
  return (
    <Button
      variant="contained"
      disabled={left !== 0 || status === 'sending'}
      onClick={onSend}
      sx={{ whiteSpace: 'nowrap' }}
    >
      {status === 'sending' ? 'Sending…' : 'Send your water'}
    </Button>
  )
}

function SendError() {
  return (
    <Typography variant="captionSmall" component="p" role="alert" sx={{ color: 'error.main' }}>
      Your water didn’t go through. Check your connection and try again.
    </Typography>
  )
}

function OneJarNote() {
  return (
    <Typography variant="captionProse" component="p" sx={{ color: 'base.100' }}>
      One jar per visitor. Once sent, your water stays where you poured it.
    </Typography>
  )
}

/**
 * From lg, the jar beside the ballot, in view throughout. Once it is empty, the optional
 * fields take the large jar's place.
 */
function JarPanel(controls: JarControls) {
  const { left, status, details, zipcodeError, onDetails, onZipcodeBlur } = controls
  const panelRef = useRef<HTMLElement>(null)
  const stickyTop = useStickyTop(panelRef)
  const empty = left === 0

  return (
    <Box
      component="aside"
      ref={panelRef}
      aria-label="Your jar"
      sx={{
        ...borderedPanelSx,
        minWidth: 0,
        borderRadius: 2,
        position: 'sticky',
        top: stickyTop,
        alignSelf: 'start',
      }}
    >
      <Stack spacing={jtSpacing.gap.md}>
        {empty ? (
          <>
            <Stack
              direction="row"
              spacing={jtSpacing.gap.sm}
              role="status"
              sx={{ alignItems: 'center' }}
            >
              <Jar left={left} small />
              <Typography variant="h5" component="h3">
                Your jar is empty. Ready to send?
              </Typography>
            </Stack>
            <VoteDetailsFields
              details={details}
              zipcodeError={zipcodeError}
              onChange={onDetails}
              onZipcodeBlur={onZipcodeBlur}
            />
          </>
        ) : (
          <>
            <Typography variant="h5" component="h3">
              Your jar
            </Typography>
            <Stack spacing={jtSpacing.gap.md} sx={{ alignItems: 'center' }}>
              <Jar left={left} />
              <PartsLeft left={left} />
            </Stack>
            <Typography variant="captionProse" component="p" sx={{ color: 'base.100' }}>
              Your jar holds {VOTE_POINTS} parts. Tap a tank or + to pour one part. Start over takes
              all your water back.
            </Typography>
          </>
        )}
        {status === 'error' && <SendError />}
        <Stack spacing={jtSpacing.gap.xs}>
          <SendButton {...controls} />
          <StartOver {...controls} />
        </Stack>
        <Box sx={{ pt: jtSpacing.gap.sm, borderTop: 1, borderColor: 'border.subtle' }}>
          <OneJarNote />
        </Box>
      </Stack>
    </Box>
  )
}

/** Below lg, the jar as a bar along the bottom of the window while the ballot is in view. */
function JarBar({ left, onReset }: Pick<JarControls, 'left' | 'onReset'>) {
  return (
    <Box
      component="aside"
      aria-label="Your jar"
      sx={[
        {
          position: 'sticky',
          bottom: 0,
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: jtSpacing.gap.sm,
          pt: jtSpacing.component.xs,
          pb: (theme) =>
            `calc(${theme.spacing(jtSpacing.component.xs)} + env(safe-area-inset-bottom))`,
        },
        // A full-width band with a line along its top. A border image, unlike a wide shadow or
        // pseudo-element, never makes the page scroll sideways.
        (theme) => ({
          borderImage: `linear-gradient(${vote.glass} 1px, ${theme.palette.base[900]} 1px) 0 fill / 0 / 0 100vmax`,
        }),
      ]}
    >
      <Stack direction="row" spacing={jtSpacing.gap.sm} sx={{ alignItems: 'center' }}>
        <Jar left={left} small />
        <PartsLeft left={left} />
      </Stack>
      {left === 0 ? (
        <Button
          variant="contained"
          onClick={() => {
            const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
            document
              .getElementById(SEND_ID)
              ?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
          }}
        >
          Finish
        </Button>
      ) : (
        <StartOver left={left} onReset={onReset} />
      )}
    </Box>
  )
}

/** Below lg, what comes after the last tank: the optional fields, then Send. */
function SendForm(controls: JarControls) {
  const { left, status, details, zipcodeError, onDetails, onZipcodeBlur } = controls
  return (
    <Box
      component="section"
      id={SEND_ID}
      aria-labelledby={`${SEND_ID}-title`}
      sx={{
        ...borderedPanelSx,
        borderRadius: 2,
        display: 'grid',
        gridTemplateColumns: vote.sendColumns,
        alignItems: 'end',
        gap: { xs: jtSpacing.gap.md, sm: jtSpacing.gap.xl },
        scrollMarginTop: (theme) =>
          `calc(${navigation.barHeight.md}px + ${theme.spacing(jtSpacing.gap.md)})`,
      }}
    >
      <Stack spacing={jtSpacing.gap.sm} sx={{ minWidth: 0 }}>
        <Typography id={`${SEND_ID}-title`} variant="h5" component="h3">
          {left === 0 ? 'Your jar is empty. Ready to send?' : 'Then send your water'}
        </Typography>
        <VoteDetailsFields
          details={details}
          zipcodeError={zipcodeError}
          onChange={onDetails}
          onZipcodeBlur={onZipcodeBlur}
        />
      </Stack>
      <Stack spacing={jtSpacing.gap.sm} sx={{ minWidth: 0 }}>
        {status === 'error' && <SendError />}
        <Stack spacing={jtSpacing.gap.xs}>
          <SendButton {...controls} />
          {/* Until the jar is empty, the bar just above offers this. */}
          {left === 0 && <StartOver {...controls} />}
        </Stack>
        <OneJarNote />
      </Stack>
    </Box>
  )
}

/** "Your water is in": it breaks only after "water", never inside a phrase. */
function SentTitle() {
  return (
    <Stack direction="row" spacing={jtSpacing.gap.xs} sx={{ alignItems: 'center' }}>
      <CheckCircleOutlineRoundedIcon
        aria-hidden
        sx={{ color: 'primary.main', width: vote.checkIcon, height: vote.checkIcon, flexShrink: 0 }}
      />
      <Typography variant="cardHeading" component="h3">
        <Box component="span" sx={{ whiteSpace: 'nowrap' }}>
          Your water
        </Box>{' '}
        <Box component="span" sx={{ whiteSpace: 'nowrap' }}>
          is in
        </Box>
      </Typography>
    </Stack>
  )
}

/**
 * After sending: the visitor's split, everyone's count, and where to go next. Spanning the
 * top (sm to lg), the split and everyone's count sit side by side.
 */
function SentPanel({
  sent,
  tally,
  failed,
  demo,
}: {
  sent: VoteShares
  tally: VoteTally | null
  failed: boolean
  demo: boolean
}) {
  const split = BALLOT.filter((key) => sent[key] > 0)
  const leader = tally && leaderOf(tally)

  return (
    <Stack spacing={jtSpacing.gap.lg}>
      <SentTitle />

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: vote.sentColumns,
          gap: jtSpacing.gap.lg,
        }}
      >
        <Stack spacing={jtSpacing.gap.sm}>
          <Typography variant="h5" component="h4">
            How you split your jar
          </Typography>
          <Stack component="ul" spacing={jtSpacing.gap.sm} sx={{ m: 0, p: 0, listStyle: 'none' }}>
            {split.map((key) => (
              <li key={key}>
                <PartsRow
                  name={SCENARIO_NAME[key]}
                  parts={Math.round(sent[key] * VOTE_POINTS)}
                  fill={sent[key]}
                />
              </li>
            ))}
          </Stack>
        </Stack>

        <Stack
          spacing={jtSpacing.gap.sm}
          aria-live="polite"
          sx={{
            borderColor: 'border.subtle',
            borderTop: { xs: 1, sm: 0, lg: 1 },
            borderLeft: { xs: 0, sm: 1, lg: 0 },
            pt: { xs: jtSpacing.gap.lg, sm: 0, lg: jtSpacing.gap.lg },
            pl: { xs: 0, sm: jtSpacing.gap.lg, lg: 0 },
          }}
        >
          <Stack
            direction="row"
            spacing={jtSpacing.gap.xs}
            sx={{ justifyContent: 'space-between', alignItems: 'center' }}
          >
            <Typography variant="h5" component="h4">
              Everyone so far
            </Typography>
            {demo && (
              <Box
                component="span"
                sx={{
                  px: 1.25,
                  py: 0.25,
                  borderRadius: 999,
                  bgcolor: 'translucent.primaryGreen',
                  color: 'primary.main',
                  typography: 'chipLabel',
                }}
              >
                Demo
              </Box>
            )}
          </Stack>
          {failed ? (
            <Typography variant="body2" component="p">
              Live results are unavailable right now.
            </Typography>
          ) : tally ? (
            <>
              <Stack direction="row" spacing={jtSpacing.gap.xs} sx={{ alignItems: 'baseline' }}>
                <Typography variant="statNumber" component="p" sx={{ color: 'salinity.teal' }}>
                  {tally.count.toLocaleString()}
                </Typography>
                <Typography variant="body2" component="p">
                  {tally.count === 1 ? 'jar poured' : 'jars poured'}
                </Typography>
              </Stack>
              {leader && (
                <Typography variant="body2" component="p">
                  Most water so far:{' '}
                  <Box component="span" sx={{ color: 'primary.main' }}>
                    {SCENARIO_NAME[leader]}
                  </Box>
                  , {partsLabel(everyonesParts(tally, leader))}
                </Typography>
              )}
            </>
          ) : (
            <Typography variant="body2" component="p">
              Loading everyone’s water…
            </Typography>
          )}
        </Stack>
      </Box>

      <Stack spacing={jtSpacing.gap.sm}>
        {/* Below lg the map is a screen or two further down, so this leads there. */}
        <Button
          variant="outlined"
          color="inherit"
          onClick={() => {
            const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
            document
              .getElementById(RESULTS_MAP_ID)
              ?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
          }}
          sx={{ display: { lg: 'none' }, borderColor: 'border.strong' }}
        >
          See the map and comments
        </Button>
        <ActionButton label="See how they rank" href="/scenarios/ranking" sx={{ width: '100%' }} />
        <Typography variant="captionProse" component="p" sx={{ color: 'base.100' }}>
          One jar per visitor. Your vote is saved on this device.
        </Typography>
      </Stack>
    </Stack>
  )
}

/** Round step button beside a tank: − takes a part back, + pours one in. */
function StepButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string
  disabled: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <Button
      variant="outlined"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      sx={{
        flexShrink: 0,
        minWidth: 0,
        width: vote.stepButton.size,
        height: vote.stepButton.size,
        // The theme sets button padding inside a breakpoint query.
        '&&': { padding: 0 },
      }}
    >
      {children}
    </Button>
  )
}

/** One future on the ballot: its photo, name, summary and story link, then its tank between − and +. */
function BallotCard({
  scenario,
  poured,
  canPour,
  onStep,
}: {
  scenario: VoteKey
  /** This visitor's parts in the tank. */
  poured: number
  canPour: boolean
  onStep: (delta: 1 | -1) => void
}) {
  const name = SCENARIO_NAME[scenario]
  const story = storyBySlug[scenarioSlug(scenario)]

  const stepButton = (delta: 1 | -1, label: string, disabled: boolean) => (
    <StepButton label={label} disabled={disabled} onClick={() => onStep(delta)}>
      {delta > 0 ? <AddRoundedIcon /> : <RemoveRoundedIcon />}
    </StepButton>
  )

  return (
    <Box component="article" aria-labelledby={`vote-${scenario}`} sx={raisedCardSx}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: `${vote.photo.thumbnail}px minmax(0, 1fr)`, sm: '100%' },
          columnGap: jtSpacing.gap.sm,
          p: { xs: jtSpacing.component.sm, sm: 0 },
          pb: 0,
        }}
      >
        <Box
          sx={{
            overflow: 'hidden',
            height: { xs: vote.photo.thumbnail, ...vote.photo.height },
            borderRadius: { xs: 1, sm: 0 },
          }}
        >
          <Box
            component="img"
            className="raised-card-media"
            src={assetUrl(story.image)}
            alt=""
            loading="lazy"
            sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Box>
        <Stack
          spacing={0.75}
          sx={{ minWidth: 0, p: { sm: jtSpacing.component.sm }, pb: { sm: 0 } }}
        >
          <Typography id={`vote-${scenario}`} variant="cardHeading" component="h3">
            {name}
          </Typography>
          <Typography variant="cardBody" component="p" sx={{ color: 'base.100', lineHeight: 1.35 }}>
            {story.shortSummary ?? story.summary}
          </Typography>
        </Stack>
      </Box>
      <Box sx={{ flex: 1 }} />
      <Stack spacing={0.75} sx={{ p: jtSpacing.component.sm, pt: jtSpacing.component.xs }}>
        <Stack
          direction="row"
          sx={{
            alignItems: 'center',
            justifyContent: 'space-between',
            minHeight: vote.stepButton.size,
          }}
        >
          {NO_STORY.has(scenario) ? (
            <span />
          ) : (
            <TextLink label="Read the story" href={`/scenarios/${story.slug}`} />
          )}
          <TankReading parts={poured} />
        </Stack>
        <Stack direction="row" spacing={jtSpacing.gap.xs} sx={{ alignItems: 'center' }}>
          {stepButton(-1, `Take one part back from ${name}`, poured === 0)}
          <ButtonBase
            aria-label={`Pour one part of your jar into ${name} (now ${partsLabel(poured)})`}
            disabled={!canPour}
            onClick={() => onStep(1)}
            sx={{
              ...glassSx,
              flex: 1,
              minWidth: 0,
              height: vote.tank.height,
              borderRadius: vote.tank.radius,
              '&:hover': { borderColor: 'salinity.teal' },
              '&.Mui-focusVisible': { ...focusRing, borderColor: 'salinity.teal' },
            }}
          >
            <Water fill={poured / VOTE_POINTS} seconds={vote.motion.riseSeconds} />
          </ButtonBase>
          {stepButton(1, `Pour one part of your jar into ${name}`, !canPour)}
        </Stack>
      </Stack>
    </Box>
  )
}

/** The third public workshop’s version of the vote, with real jars and tanks. Shown until the visitor votes. */
function WorkshopPhoto() {
  return (
    <Box component="figure" sx={{ m: 0 }}>
      <Box
        component="img"
        src={assetUrl('images/exhibition-vote.jpg')}
        alt="A hand pours water from a jar labeled “What future? What Delta?” into a glass tank, in front of an exhibition panel with a map of California’s rivers and dams."
        width={1160}
        height={870}
        loading="lazy"
        sx={{ display: 'block', width: '100%', height: 'auto', borderRadius: 2 }}
      />
      <Typography
        variant="captionProse"
        component="figcaption"
        sx={{ mt: jtSpacing.gap.sm, color: 'base.100' }}
      >
        At the third public workshop, participants voted by pouring a jar of fresh water into the
        tank of the future they preferred.
      </Typography>
    </Box>
  )
}

/** "Have your say": pour a jar of water into the futures you favor, then see everyone's. */
export default function VoteSection() {
  const [sentVote, setSentVote] = useState<SentVote | null>(readStoredVote)
  const sent = sentVote?.shares ?? null
  const [allocation, setAllocation] = useState<Allocation>(emptyAllocation)
  const [details, setDetails] = useState<VoteDetails>({})
  const [zipcodeError, setZipcodeError] = useState(false)
  const jarBeside = useMediaQuery(useTheme().breakpoints.up('lg'), { noSsr: true })
  const ballotRef = useRef<HTMLDivElement>(null)
  const justSent = useRef(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle')
  const [tally, setTally] = useState<VoteTally | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(
    () =>
      voteBackend?.subscribe(
        (next) => {
          setTally(next)
          setFailed(false)
        },
        () => setFailed(true),
      ),
    [],
  )

  // The results replace a ballot several screens tall, so bring their top into view.
  useEffect(() => {
    if (!sentVote || !justSent.current) return
    justSent.current = false
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ballotRef.current?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
  }, [sentVote])

  // A production build with no vote project configured shows nothing.
  if (!voteBackend) return null
  const backend = voteBackend

  const left = VOTE_POINTS - pointsUsed(allocation)

  /** The zipcode may be left out, but not left half typed. */
  const zipcodeOk = !details.zipcode || isZipcode(details.zipcode)

  const send = async () => {
    if (left !== 0) return
    if (!zipcodeOk) {
      setZipcodeError(true)
      document.getElementById(ZIPCODE_FIELD_ID)?.focus()
      return
    }
    const shares = toShares(allocation)
    setStatus('sending')
    try {
      await backend.submit(shares, details)
      try {
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ shares, time: new Date().toISOString() }),
        )
      } catch {
        // Private browsing may refuse storage; the vote still counted.
      }
      justSent.current = true
      setSentVote({ shares })
    } catch {
      setStatus('error')
    }
  }

  const controls: JarControls = {
    left,
    status,
    details,
    zipcodeError,
    onDetails: (next) => {
      setDetails(next)
      if (!next.zipcode || isZipcode(next.zipcode)) setZipcodeError(false)
    },
    onZipcodeBlur: () => setZipcodeError(!zipcodeOk),
    onSend: send,
    onReset: () => setAllocation(emptyAllocation()),
  }

  return (
    <RankingSection
      sectionId="vote"
      eyebrow="Have your say"
      title="What Future Scenario gets your vote?"
      titleComponent="h1"
      singleLineTitle
      introduction={
        sent
          ? 'Your water is in. Each tank now holds its share of everyone’s water; the dashed line marks your own pour. Pick a tank to see where that future is favored and what people said about it.'
          : INTRODUCTION
      }
      introductionMedia={sent ? undefined : <WorkshopPhoto />}
      background="base.800"
    >
      <Stack spacing={jtSpacing.section.sm}>
        <Stack
          spacing={jtSpacing.gap.md}
          sx={
            sent ? undefined : { pt: jtSpacing.gap.lg, borderTop: 1, borderColor: 'border.default' }
          }
        >
          <Typography
            variant="body1"
            sx={{ color: 'base.100', maxWidth: jtSpacing.paragraphMaxWidth.default }}
          >
            {sent ? 'See' : 'Before you vote, see'} how each future does on six criteria: {CRITERIA}
            . You can also weigh the ones that matter most to you and watch the ranking change.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} useFlexGap spacing={jtSpacing.gap.md}>
            <TextLink label="See how they rank" href="/scenarios/ranking" />
            <TextLink label="Read the scores by criterion" href="/scenarios/ranking/by-criterion" />
          </Stack>
        </Stack>

        {backend.mode === 'demo' && (
          <Typography variant="captionSmall" component="p" sx={{ color: 'warning.main' }}>
            Demo mode: no vote project is configured, so every result here is made up and your vote
            stays in this tab.
          </Typography>
        )}

        <Box
          ref={ballotRef}
          sx={{
            scrollMarginTop: (theme) =>
              `calc(${navigation.barHeight.md}px + ${theme.spacing(jtSpacing.gap.md)})`,
          }}
        >
          {sent ? (
            <VoteResults
              summary={
                <SentPanel
                  sent={sent}
                  tally={tally}
                  failed={failed}
                  demo={backend.mode === 'demo'}
                />
              }
              backend={backend}
              sent={sent}
              tally={tally}
            />
          ) : (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'minmax(0, 1fr)', ...vote.ballotLayout },
                gap: jtSpacing.gap.lg,
              }}
            >
              {jarBeside && <JarPanel {...controls} />}
              <Stack spacing={jtSpacing.gap.md}>
                <Box
                  component="ul"
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: vote.cardColumns,
                    gap: { xs: jtSpacing.gap.sm, sm: 2 },
                    m: 0,
                    p: 0,
                    listStyle: 'none',
                  }}
                >
                  {BALLOT.map((key) => (
                    <Box component="li" key={key} sx={{ minWidth: 0 }}>
                      <BallotCard
                        scenario={key}
                        poured={allocation[key]}
                        canPour={left > 0}
                        onStep={(delta) => setAllocation((current) => step(current, key, delta))}
                      />
                    </Box>
                  ))}
                </Box>
                {!jarBeside && <JarBar left={left} onReset={controls.onReset} />}
              </Stack>
              {!jarBeside && <SendForm {...controls} />}
            </Box>
          )}
        </Box>
      </Stack>
    </RankingSection>
  )
}
