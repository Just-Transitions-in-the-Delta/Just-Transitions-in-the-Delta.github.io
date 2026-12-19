// The Co-Learning page, a placeholder until the section is written: a note over a photo,
// then cards to pages that are ready. Words live in src/content/coLearning.ts.
import { Fragment } from 'react'
import { Box, Container, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import { CO_LEARNING_HERO, CO_LEARNING_NEXT } from '@/content/coLearning'
import { jtSpacing } from '@/theme'
import { Footer, Icon, Navbar, ScrollReveal, SectionHead } from '@/ui'
import { focusRing } from '@/ui/focusRing'
import { raisedCardSx } from '@/ui/surfaceStyles'
import { assetUrl } from '@/utils/baseUrl'

/** The page's content column, matching the About us page. */
const contentWidth = { width: '90dvw', px: 0 } as const

function Hero() {
  return (
    <Box
      component="header"
      id="top"
      sx={(theme) => ({
        minHeight: '64dvh',
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'flex-end',
        pt: jtSpacing.section.xl,
        pb: { xs: jtSpacing.section.md, md: jtSpacing.section.lg },
        backgroundImage: {
          xs: `linear-gradient(0deg, ${theme.palette.translucent[900]} 0%, ${theme.palette.translucent[700]} 45%, transparent 100%), url(${assetUrl(CO_LEARNING_HERO.image)})`,
          md: `linear-gradient(90deg, ${theme.palette.translucent[900]} 0%, ${theme.palette.translucent[700]} 38%, transparent 72%), url(${assetUrl(CO_LEARNING_HERO.image)})`,
        },
        backgroundSize: 'cover',
        backgroundPosition: { xs: '60% center', md: 'center 30%' },
      })}
    >
      <Container maxWidth={false} sx={contentWidth}>
        <ScrollReveal>
          <Typography variant="h1" component="h1">
            {CO_LEARNING_HERO.title}
          </Typography>
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <Typography
            variant="body1"
            component="p"
            sx={{ mt: jtSpacing.component.md, color: 'base.50' }}
          >
            {CO_LEARNING_HERO.note.map((sentence) => (
              <Fragment key={sentence}>
                <Box component="span" sx={{ display: 'inline-block' }}>
                  {sentence}
                </Box>{' '}
              </Fragment>
            ))}
          </Typography>
        </ScrollReveal>
      </Container>
    </Box>
  )
}

/** A photo card that links to another page; the whole card is the link. */
function PageCard({ card }: { card: (typeof CO_LEARNING_NEXT.cards)[number] }) {
  return (
    <Box
      component={Link}
      to={card.href}
      sx={{
        ...raisedCardSx,
        color: 'common.white',
        textDecoration: 'none',
        '&:focus-visible': focusRing,
        '& .card-arrow': { transition: 'transform 240ms ease' },
        '&:hover .card-arrow': { transform: 'translateX(4px)' },
      }}
    >
      <Box sx={{ overflow: 'hidden', aspectRatio: '2 / 1' }}>
        <Box
          component="img"
          className="raised-card-media"
          src={assetUrl(card.image)}
          alt=""
          loading="lazy"
          sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Box>
      <Box sx={{ p: jtSpacing.component.md }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: jtSpacing.gap.sm,
          }}
        >
          <Typography variant="cardTitle" component="h3">
            {card.title}
          </Typography>
          <Box
            component="span"
            className="card-arrow"
            aria-hidden
            sx={{ display: 'inline-flex', color: 'primary.main' }}
          >
            <Icon name="arrow-right" size={20} />
          </Box>
        </Box>
        <Typography variant="body2" component="p" sx={{ mt: jtSpacing.component.xs }}>
          {card.text}
        </Typography>
      </Box>
    </Box>
  )
}

/** Where to go until the section is written. */
function Meantime() {
  return (
    <Box
      component="section"
      id="meantime"
      sx={{ bgcolor: 'base.700', py: { xs: jtSpacing.section.md, md: jtSpacing.section.lg } }}
    >
      <Container maxWidth={false} sx={contentWidth}>
        <SectionHead title={CO_LEARNING_NEXT.title} sx={{ mb: jtSpacing.section.sm }} />
        <Box
          component="ul"
          sx={{
            m: 0,
            p: 0,
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(3, minmax(0, 1fr))' },
            gap: jtSpacing.gap.lg,
          }}
        >
          {CO_LEARNING_NEXT.cards.map((card, index) => (
            <ScrollReveal
              key={card.href}
              component="li"
              delay={index * 0.06}
              sx={{ listStyle: 'none' }}
            >
              <PageCard card={card} />
            </ScrollReveal>
          ))}
        </Box>
      </Container>
    </Box>
  )
}

export default function CoLearningPage() {
  return (
    <>
      <Navbar />
      <Box component="main" sx={{ color: 'common.white' }}>
        <Hero />
        <Meantime />
      </Box>
      <Footer />
    </>
  )
}
