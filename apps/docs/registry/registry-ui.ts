import type { RegistryEntry } from './schema';

/**
 * UI components. One entry per component; the build script does the rest.
 * (Mirrors Magic UI's registry-ui.ts — blocks/lib get their own files later.)
 */
export const ui: RegistryEntry[] = [
  {
    name: 'icon-trail-button',
    type: 'component',
    addedAt: '2026-09-09',
    title: 'Icon Trail Button',
    description:
      'A pill button whose icon pill expands on hover or focus, playing out a staggered chevron trail before it parks. CSS transitions and a small state machine — no animation library.',
    media: {
      // image: '/media/icon-trail-button/poster.png',
      // video: '/media/icon-trail-button/preview.mp4',
    },
    dependencies: [], // CSS-only — no gsap
    registryDependencies: [],
    // Colors, easing and sizes are inline in the component — no @theme tokens
    // required, so nothing is added to the consumer's globals.css.
    cssVars: {},
    files: [
      // React — single self-contained file (icon + hook + trail + button)
      {
        path: 'registry/tweenui/icon-trail-button.tsx',
        target: 'components/tweenui/icon-trail-button.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/icon-trail-button.tsx',
      },
    ],
    usage: {
      react: `import IconTrailButton from '@/components/tweenui/icon-trail-button';

export default function Example() {
  return <IconTrailButton>Get started</IconTrailButton>;
}`,
    },
  },
  {
    name: 'sliding-tabs',
    type: 'component',
    addedAt: '2026-09-09',
    title: 'Sliding Tabs',
    description:
      'A pill nav whose lime indicator scales in under the first tab, then slides to follow the pointer or keyboard focus. Leaving the nav returns it to the active tab.',
    media: {
      // image: '/media/sliding-tabs/poster.png',
      // video: '/media/sliding-tabs/preview.mp4',
    },
    dependencies: ['gsap', '@gsap/react'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/sliding-tabs.tsx',
        target: 'components/tweenui/sliding-tabs.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/sliding-tabs.tsx',
      },
    ],
    usage: {
      react: `import SlidingTabs from '@/components/tweenui/sliding-tabs';

const items = [
  { value: 'home', label: 'Home' },
  { value: 'about', label: 'About' },
  { value: 'services', label: 'Service' },
];

export default function Example() {
  return <SlidingTabs items={items} defaultValue="home" />;
}`,
    },
  },
  {
    name: 'avatar-reveal',
    type: 'component',
    addedAt: '2026-09-09',
    title: 'Avatar Reveal',
    description:
      'Three stacked avatars that scale and unblur in from the left on an elastic ease, then a caption slides in from the right.',
    media: {},
    dependencies: ['gsap', '@gsap/react'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/avatar-reveal.tsx',
        target: 'components/tweenui/avatar-reveal.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/avatar-reveal.tsx',
      },
    ],
    usage: {
      react: `import AvatarReveal from '@/components/tweenui/avatar-reveal';

export default function Example() {
  return <AvatarReveal>2,000+ teams shipping faster this week.</AvatarReveal>;
}`,
    },
  },
  {
    name: 'auth-modal',
    type: 'component',
    addedAt: '2026-09-09',
    title: 'Auth Modal',
    description:
      'A login modal: the backdrop fades, the panel scales up, then the close button, title, sign-in providers and email field stagger in. Closing plays the sequence in reverse.',
    media: {},
    dependencies: ['gsap', '@gsap/react'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/auth-modal.tsx',
        target: 'components/tweenui/auth-modal.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/auth-modal.tsx',
      },
    ],
    usage: {
      react: `import { useState } from 'react';
import AuthModal from '@/components/tweenui/auth-modal';

export default function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Sign in
      </button>
      <AuthModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}`,
    },
  },
  {
    name: 'number-counter',
    type: 'component',
    addedAt: '2026-09-09',
    title: 'Number Counter',
    description:
      'An animated stats counter whose digits spin up once when the stat scrolls into view. ScrollTrigger fires it, Number Flow handles the count.',
    media: {},
    dependencies: ['gsap', '@gsap/react', '@number-flow/react'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/number-counter.tsx',
        target: 'components/tweenui/number-counter.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'instant',
        label: 'Instant',
        reactSource: 'registry/tweenui/number-counter.tsx',
      },
      {
        id: 'viewport',
        label: 'Viewport',
        reactSource: 'registry/tweenui/number-counter.tsx',
      },
    ],
    usage: {
      react: `import NumberCounter from '@/components/tweenui/number-counter';

export default function Example() {
  return (
    <p>
      <NumberCounter value={150} instant />+ projects delivered
    </p>
  );
}`,
    },
  },
  {
    name: 'voice-sample-player',
    type: 'component',
    addedAt: '2026-09-09',
    title: 'Voice Sample Player',
    description:
      'An audio player pill: press play and the name slides away, a lime waveform equalizer slides in and starts oscillating, and the icon morphs to pause. Pass a src to play real audio.',
    media: {},
    dependencies: ['gsap', '@gsap/react'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/voice-sample-player.tsx',
        target: 'components/tweenui/voice-sample-player.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/voice-sample-player.tsx',
      },
    ],
    usage: {
      react: `import VoiceSamplePlayer from '@/components/tweenui/voice-sample-player';

export default function Example() {
  return (
    <VoiceSamplePlayer
      name="Ada Lovelace"
      description="British female · warm & precise"
      avatar="/avatars/ada.jpg"
      src="/audio/ada-sample.mp3"
    />
  );
}`,
    },
  },
  {
    name: 'flip-card',
    type: 'component',
    addedAt: '2026-09-09',
    title: 'Flip Card',
    description:
      'A card that flips in 3D on hover or tap — the front rotates out while the back rotates in with its description, feature list and CTA staggering into place.',
    media: {},
    dependencies: ['gsap', '@gsap/react'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/flip-card.tsx',
        target: 'components/tweenui/flip-card.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/flip-card.tsx',
      },
    ],
    usage: {
      react: `import FlipCard from '@/components/tweenui/flip-card';

export default function Example() {
  return (
    <FlipCard
      eyebrow="(01)"
      title="Web Design"
      subtitle="Interfaces that convert"
      description="Research-led product and marketing design, from wireframe to polished UI."
      image="/services/web-design.jpg"
      features={['UX & UI design', 'Design systems', 'Prototyping']}
      href="/services/web-design"
      ctaText="Explore service"
    />
  );
}`,
    },
  },
  {
    name: 'faq-accordion',
    type: 'component',
    addedAt: '2026-09-09',
    title: 'FAQ Accordion',
    description:
      'A single-open accordion that animates its height open while the answer reveals line by line through a SplitText mask and the icon morphs from plus to minus.',
    media: {},
    dependencies: ['gsap', '@gsap/react'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/faq-accordion.tsx',
        target: 'components/tweenui/faq-accordion.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/faq-accordion.tsx',
      },
    ],
    usage: {
      react: `import FaqAccordion from '@/components/tweenui/faq-accordion';

const items = [
  { question: 'What is Tween UI?', answer: 'GSAP & CSS animated components for React.' },
  { question: 'How do I install it?', answer: 'Copy the source, or add it with the CLI.' },
];

export default function Example() {
  return <FaqAccordion items={items} />;
}`,
    },
  },
  {
    name: 'shiny-button',
    type: 'component',
    addedAt: '2026-09-09',
    title: 'Shiny Button',
    description:
      'A pill button with a diagonal light sweep that glides across on hover while the leading sparkle twinkles. Pure CSS — no GSAP dependency.',
    media: {},
    dependencies: [], // CSS-only — no gsap
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/shiny-button.tsx',
        target: 'components/tweenui/shiny-button.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/shiny-button.tsx',
      },
    ],
    usage: {
      react: `import ShinyButton from '@/components/tweenui/shiny-button';

export default function Example() {
  return <ShinyButton onClick={() => {}}>Get started</ShinyButton>;
}`,
    },
  },
  {
    name: 'text-roll-button',
    type: 'component',
    addedAt: '2026-09-09',
    title: 'Text Roll Button',
    description:
      'A pill button whose label rolls up character by character on hover — the current text lifts out the top as a fresh copy rolls in from below, on a fine per-character stagger.',
    media: {},
    dependencies: ['gsap', '@gsap/react'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/text-roll-button.tsx',
        target: 'components/tweenui/text-roll-button.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/text-roll-button.tsx',
      },
    ],
    usage: {
      react: `import TextRollButton from '@/components/tweenui/text-roll-button';

export default function Example() {
  return <TextRollButton onClick={() => {}}>Try now</TextRollButton>;
}`,
    },
  },
  {
    name: 'slide-arrow-button',
    type: 'component',
    addedAt: '2026-09-09',
    title: 'Slide Arrow Button',
    description:
      'A pill button whose label rolls up on hover while the chevron slides out of its lime badge and a fresh one slides in from the left. Pure CSS — no GSAP dependency.',
    media: {},
    dependencies: [], // CSS-only — no gsap
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/slide-arrow-button.tsx',
        target: 'components/tweenui/slide-arrow-button.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/slide-arrow-button.tsx',
      },
    ],
    usage: {
      react: `import SlideArrowButton from '@/components/tweenui/slide-arrow-button';

export default function Example() {
  return <SlideArrowButton onClick={() => {}}>Get started</SlideArrowButton>;
}`,
    },
  },
  {
    name: 'glow-button',
    type: 'component',
    addedAt: '2026-09-09',
    title: 'Glow Button',
    description:
      'A pill button floating over a soft red, amber, violet and cyan glow that sharpens as the button lifts and a chevron slides through its slot. Pure CSS — no GSAP dependency.',
    media: {},
    dependencies: [], // CSS-only — no gsap
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/glow-button.tsx',
        target: 'components/tweenui/glow-button.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/glow-button.tsx',
      },
    ],
    usage: {
      react: `import GlowButton from '@/components/tweenui/glow-button';

export default function Example() {
  return <GlowButton onClick={() => {}}>Get started</GlowButton>;
}`,
    },
  },
  {
    name: 'magnetic-button',
    type: 'component',
    addedAt: '2026-09-30',
    title: 'Magnetic Button',
    description:
      'A pill button pulled toward the cursor once it comes near, its label drifting a little further for parallax depth, then easing back to rest when the cursor leaves the field.',
    media: {},
    dependencies: ['gsap', '@gsap/react'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/magnetic-button.tsx',
        target: 'components/tweenui/magnetic-button.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/magnetic-button.tsx',
      },
    ],
    usage: {
      react: `import MagneticButton from '@/components/tweenui/magnetic-button';

export default function Example() {
  return <MagneticButton onClick={() => {}}>Get started</MagneticButton>;
}`,
    },
  },
  {
    name: 'dot-bloom-button',
    type: 'component',
    addedAt: '2026-10-04',
    title: 'Dot Bloom Button',
    description:
      'A button whose leading dot blooms into a fill that floods the whole surface on hover, while the label rolls up to a fresh copy and flips to the contrasting color.',
    media: {},
    dependencies: [],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/dot-bloom-button.tsx',
        target: 'components/tweenui/dot-bloom-button.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/dot-bloom-button.tsx',
      },
    ],
    usage: {
      react: `import DotBloomButton from '@/components/tweenui/dot-bloom-button';

export default function Example() {
  return <DotBloomButton onClick={() => {}}>Get started</DotBloomButton>;
}`,
    },
  },
  {
    name: 'arrow-tile-button',
    type: 'component',
    addedAt: '2026-10-08',
    title: 'Arrow Tile Button',
    description:
      'A label slab paired with a detached arrow tile: the tilt variant has the tile knock the slab so its letters topple in a wave away from it and spring upright, and the swap variant rolls the tile to the front as the letters lift in its wake.',
    media: {},
    dependencies: [],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/arrow-tile-button.tsx',
        target: 'components/tweenui/arrow-tile-button.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/arrow-tile-button.tsx',
      },
    ],
    usage: {
      react: `import ArrowTileButton from '@/components/tweenui/arrow-tile-button';

export default function Example() {
  return <ArrowTileButton onClick={() => {}}>Get started</ArrowTileButton>;
}`,
    },
  },
  {
    name: 'focus-frame-button',
    type: 'component',
    addedAt: '2026-10-08',
    title: 'Focus Frame Button',
    description:
      'A framed button that locks on like a viewfinder on hover: the hairline folds into its corners, the brackets snap shut while the label rolls up and a fresh return arrow slides in.',
    media: {},
    dependencies: [],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/focus-frame-button.tsx',
        target: 'components/tweenui/focus-frame-button.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/focus-frame-button.tsx',
      },
    ],
    usage: {
      react: `import FocusFrameButton from '@/components/tweenui/focus-frame-button';

export default function Example() {
  return <FocusFrameButton onClick={() => {}}>Talk to the team</FocusFrameButton>;
}`,
    },
  },
  {
    name: 'slant-morph-button',
    type: 'component',
    addedAt: '2026-10-08',
    title: 'Slant Morph Button',
    description:
      'A slanted label and arrow tile whose diagonal seam smoothly flips its lean like a hinge on hover with GSAP MorphSVG, while the colors trade places and a fresh arrow slides through.',
    media: {},
    dependencies: ['gsap', '@gsap/react'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/slant-morph-button.tsx',
        target: 'components/tweenui/slant-morph-button.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/slant-morph-button.tsx',
      },
    ],
    usage: {
      react: `import SlantMorphButton from '@/components/tweenui/slant-morph-button';

export default function Example() {
  return <SlantMorphButton onClick={() => {}}>Discover the library</SlantMorphButton>;
}`,
    },
  },
  {
    name: 'logo-orbit',
    type: 'component',
    addedAt: '2026-09-09',
    title: 'Logo Orbit',
    description:
      'Logos spaced evenly around a ring that rotates continuously, each mark counter-rotated so it always stays upright. Hover pauses the orbit.',
    media: {},
    dependencies: ['gsap', '@gsap/react'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/logo-orbit.tsx',
        target: 'components/tweenui/logo-orbit.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/logo-orbit.tsx',
      },
    ],
    usage: {
      react: `import LogoOrbit from '@/components/tweenui/logo-orbit';

const logos = [
  { src: '/logos/slack.svg', alt: 'Slack' },
  { src: '/logos/figma.svg', alt: 'Figma' },
  { src: '/logos/github.svg', alt: 'GitHub' },
];

export default function Example() {
  return <LogoOrbit logos={logos} size={320} speed={1} />;
}`,
    },
  },
  {
    name: 'logo-cycle',
    type: 'component',
    addedAt: '2026-09-09',
    title: 'Logo Cycle',
    description:
      'A logo row that holds a fixed count and cycles the extras: the current set staggers up and blurs out as the next slides in from below. Hover pauses the loop.',
    media: {},
    dependencies: ['gsap', '@gsap/react'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/logo-cycle.tsx',
        target: 'components/tweenui/logo-cycle.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/logo-cycle.tsx',
      },
    ],
    usage: {
      react: `import LogoCycle from '@/components/tweenui/logo-cycle';

const logos = [
  { src: '/logos/slack.svg', alt: 'Slack' },
  { src: '/logos/figma.svg', alt: 'Figma' },
  { src: '/logos/github.svg', alt: 'GitHub' },
  { src: '/logos/linear.svg', alt: 'Linear' },
  { src: '/logos/notion.svg', alt: 'Notion' },
  { src: '/logos/vercel.svg', alt: 'Vercel' },
  { src: '/logos/react.svg', alt: 'React' },
  { src: '/logos/tailwind.svg', alt: 'Tailwind CSS' },
];

export default function Example() {
  return <LogoCycle logos={logos} visibleCount={6} />;
}`,
    },
  },
  {
    name: 'logo-wave',
    type: 'component',
    addedAt: '2026-09-09',
    title: 'Logo Wave',
    description:
      'An endless logo strip where the mark nearest the midpoint rises and scales up while its neighbors step down into a wave. Hover pauses the marquee.',
    media: {},
    dependencies: ['gsap', '@gsap/react'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/logo-wave.tsx',
        target: 'components/tweenui/logo-wave.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/logo-wave.tsx',
      },
    ],
    usage: {
      react: `import LogoWave from '@/components/tweenui/logo-wave';

const logos = [
  { src: '/logos/slack.svg', alt: 'Slack' },
  { src: '/logos/figma.svg', alt: 'Figma' },
  { src: '/logos/github.svg', alt: 'GitHub' },
  { src: '/logos/linear.svg', alt: 'Linear' },
  { src: '/logos/notion.svg', alt: 'Notion' },
  { src: '/logos/vercel.svg', alt: 'Vercel' },
];

export default function Example() {
  return <LogoWave logos={logos} duration={30} />;
}`,
    },
  },
  {
    name: 'image-fan-slider',
    type: 'component',
    addedAt: '2026-09-09',
    title: 'Image Fan Slider',
    description:
      'An image gallery slider: a fan of photos that auto-advances — the active one large and sharp, its neighbors rotated and blurred on each side. Hover pauses. Pure CSS transitions.',
    media: {},
    dependencies: [],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/image-fan-slider.tsx',
        target: 'components/tweenui/image-fan-slider.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/image-fan-slider.tsx',
      },
    ],
    usage: {
      react: `import ImageFanSlider from '@/components/tweenui/image-fan-slider';

const images = [
  { src: '/photos/one.jpg', alt: 'Portrait one' },
  { src: '/photos/two.jpg', alt: 'Portrait two' },
  { src: '/photos/three.jpg', alt: 'Portrait three' },
];

export default function Example() {
  return <ImageFanSlider images={images} />;
}`,
    },
  },
  {
    name: 'morphing-text',
    type: 'component',
    addedAt: '2026-09-21',
    title: 'Morphing Text',
    description:
      'A headline text animation whose last word cycles through a list with a gooey blur morph — an SVG alpha threshold fuses the outgoing and incoming words into one liquid shape while the slot eases between word widths.',
    media: {},
    dependencies: ['gsap', '@gsap/react'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/morphing-text.tsx',
        target: 'components/tweenui/morphing-text.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/morphing-text.tsx',
      },
    ],
    usage: {
      react: `import MorphingText from '@/components/tweenui/morphing-text';

export default function Example() {
  return (
    <MorphingText
      prefix="Motion that feels like"
      words={['magic', 'water', 'silk', 'gravity']}
      className="text-6xl font-medium tracking-tight"
    />
  );
}`,
    },
  },
  {
    name: 'wordmark-reveal',
    type: 'component',
    addedAt: '2026-09-27',
    title: 'Wordmark Reveal',
    description:
      'A display wordmark text reveal that assembles itself on the first scroll — every letter turns in on its own vertical axis, then a script line leans in along the baseline. A cue holds the screen until you answer it, or it plays on mount with `instant`. ScrollTrigger and SplitText.',
    media: {},
    dependencies: ['gsap', '@gsap/react'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/wordmark-reveal.tsx',
        target: 'components/tweenui/wordmark-reveal.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'scroll',
        label: 'Scroll',
        reactSource: 'registry/tweenui/wordmark-reveal.tsx',
      },
      {
        id: 'instant',
        label: 'Instant',
        reactSource: 'registry/tweenui/wordmark-reveal.tsx',
      },
    ],
    usage: {
      react: `import WordmarkReveal from '@/components/tweenui/wordmark-reveal';

export default function Example() {
  return (
    <WordmarkReveal
      title={'Tween\\nUI'}
      script="in motion"
      cue="Scroll down to reveal"
      className="font-serif text-6xl"
    />
  );
}`,
    },
  },
  {
    name: 'svg-draw',
    type: 'component',
    addedAt: '2026-10-14',
    title: 'SVG Draw',
    description:
      'Wrap any inline SVG and it draws itself in: every path, line, circle, rect and polygon traces its outline, one after another, then its fill fades in. Outline icons draw in their own stroke, filled logos are traced in a thin line that fades as they fill. Plays when it scrolls into view or on mount. GSAP DrawSVG and ScrollTrigger.',
    media: {},
    dependencies: ['gsap', '@gsap/react'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/svg-draw.tsx',
        target: 'components/tweenui/svg-draw.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/svg-draw.tsx',
      },
    ],
    usage: {
      react: `import SvgDraw from '@/components/tweenui/svg-draw';

export default function Example() {
  return (
    <SvgDraw className="text-teal-700">
      <svg viewBox="0 0 24 24" className="size-24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6-4.5-4.2 6.1-.7z" />
      </svg>
    </SvgDraw>
  );
}`,
    },
    docs: 'Wrap inline SVG markup, not an <img src="*.svg">: only shapes in the page DOM can be traced. Give it a new key to play it again.',
  },
  {
    name: 'spring-tooltip',
    type: 'component',
    addedAt: '2026-10-25',
    title: 'Spring Tooltip',
    description:
      'One tooltip shared by a toolbar of icon buttons. It unfurls from a nub at the button, then travels: moving to a neighbour slides it across and resizes it on critically damped springs while a soft mask wipes the old label out and the new one in, and a fast sweep keeps its velocity instead of restarting. GSAP ticker, no provider.',
    media: {},
    dependencies: ['gsap', '@gsap/react'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/spring-tooltip.tsx',
        target: 'components/tweenui/spring-tooltip.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/spring-tooltip.tsx',
      },
    ],
    usage: {
      react: `import { Bold, Italic, Link2 } from 'lucide-react';
import SpringTooltip from '@/components/tweenui/spring-tooltip';

const items = [
  { label: 'Bold', shortcut: 'Ctrl B', icon: <Bold /> },
  { label: 'Italic', shortcut: 'Ctrl I', icon: <Italic /> },
  { label: 'Insert link', shortcut: 'Ctrl K', icon: <Link2 /> },
];

export default function Example() {
  return <SpringTooltip items={items} aria-label="Text formatting" />;
}`,
    },
    docs: 'The component renders the buttons itself from an items array, so one tooltip can serve every trigger without a context provider.',
  },
  {
    name: 'pixel-fill-button',
    type: 'component',
    addedAt: '2026-11-01',
    title: 'Pixel Fill Button',
    description:
      'An outlined mono button split by a dashed rule. Hover and teal pixels bloom out from the exact point the cursor came in, each flashing lime before it settles, so a lime edge rides the wave; leave and they drain out through the point you left by. The label rolls up and the arrow slides through as it fills.',
    media: {},
    dependencies: ['gsap', '@gsap/react'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/pixel-fill-button.tsx',
        target: 'components/tweenui/pixel-fill-button.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/pixel-fill-button.tsx',
      },
    ],
    usage: {
      react: `import PixelFillButton from '@/components/tweenui/pixel-fill-button';

export default function Example() {
  return <PixelFillButton onClick={() => {}}>Learn more</PixelFillButton>;
}`,
    },
  },
  {
    name: 'morphing-search',
    type: 'component',
    addedAt: '2026-11-01',
    title: 'Morphing Search',
    description:
      'A frosted pill search bar that turns terms into filter chips. Focus it and a panel of recent searches and suggestions blooms out of the bar like a drop of goo; press Enter and the word you typed lifts out of the field, flashes lime and lands in the bar as a teal chip. Remove a chip and the word flies back into the recent list.',
    media: {},
    dependencies: ['gsap'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/morphing-search.tsx',
        target: 'components/tweenui/morphing-search.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/morphing-search.tsx',
      },
    ],
    usage: {
      react: `import MorphingSearch from '@/components/tweenui/morphing-search';

export default function Example() {
  return (
    <MorphingSearch
      placeholder="Search Tween UI"
      label="Search Tween UI components"
      defaultChips={['Buttons']}
      defaultRecents={['Spring Tooltip', 'Navbar Gooey Bloom']}
      maxChips={4}
      suggestions={['Pixel Fill Button', 'Glow Button', 'Sliding Tabs', 'Morphing Text']}
    />
  );
}`,
    },
  },
  {
    name: 'theme-toggle-reveal',
    type: 'component',
    addedAt: '2026-11-08',
    title: 'Theme Toggle Reveal',
    description:
      'A pill toggle labelled Light mode or Dark mode. Click it and the new theme is drawn in pixels out from the toggle, in one of eight reveals: circle, diamond, equalizer bars, a diagonal sweep, a zipper closing from top and bottom, sparks, sonar rings or a spiral. View Transitions API with the cross-fade switched off; the sun pulls in its rays and the label turns like a drum.',
    media: {},
    dependencies: ['gsap', '@gsap/react', 'lucide-react'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/theme-toggle-reveal.tsx',
        target: 'components/tweenui/theme-toggle-reveal.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Circle',
        reactSource: 'registry/tweenui/theme-toggle-reveal.tsx',
      },
      {
        id: 'diamond',
        label: 'Diamond',
        reactSource: 'registry/tweenui/theme-toggle-reveal.tsx',
      },
      {
        id: 'equalizer',
        label: 'Equalizer',
        reactSource: 'registry/tweenui/theme-toggle-reveal.tsx',
      },
      {
        id: 'sweep',
        label: 'Sweep',
        reactSource: 'registry/tweenui/theme-toggle-reveal.tsx',
      },
      {
        id: 'zipper',
        label: 'Zipper',
        reactSource: 'registry/tweenui/theme-toggle-reveal.tsx',
      },
      {
        id: 'sparks',
        label: 'Sparks',
        reactSource: 'registry/tweenui/theme-toggle-reveal.tsx',
      },
      {
        id: 'sonar',
        label: 'Sonar',
        reactSource: 'registry/tweenui/theme-toggle-reveal.tsx',
      },
      {
        id: 'spiral',
        label: 'Spiral',
        reactSource: 'registry/tweenui/theme-toggle-reveal.tsx',
      },
    ],
    usage: {
      react: `'use client';

import { useTheme } from 'next-themes';
import ThemeToggleReveal from '@/components/tweenui/theme-toggle-reveal';

export default function Example() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <ThemeToggleReveal
      theme={resolvedTheme === 'dark' ? 'dark' : 'light'}
      onThemeChange={setTheme}
    />
  );
}`,
    },
  },
  {
    name: 'elastic-slider',
    type: 'component',
    addedAt: '2026-11-08',
    title: 'Elastic Slider',
    description:
      'A budget slider drawn as a ruler of ticks. The ticks swell in a smooth wave that follows your cursor, fill with the accent up to the value, and stretch apart like an accordion when you pull past either end, then spring back. The big number rolls with Number Flow, and a minus/plus pill steps it by a fixed amount.',
    media: {},
    dependencies: ['gsap', '@gsap/react', '@number-flow/react'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/elastic-slider.tsx',
        target: 'components/tweenui/elastic-slider.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Budget',
        reactSource: 'registry/tweenui/elastic-slider.tsx',
      },
    ],
    usage: {
      react: `'use client';

import { useState } from 'react';
import ElasticSlider from '@/components/tweenui/elastic-slider';

export default function Example() {
  const [budget, setBudget] = useState(7500);
  return (
    <ElasticSlider
      label="Monthly budget"
      min={0}
      max={20000}
      step={100}
      buttonStep={100}
      value={budget}
      onValueChange={setBudget}
      prefix="$"
    />
  );
}`,
    },
  },
  {
    name: 'package-command',
    type: 'component',
    addedAt: '2026-11-08',
    title: 'Package Command',
    description:
      'An install command in npm, pnpm, yarn and bun inside a small terminal card. A pill slides between the tabs, and only the characters that differ between managers flip like a split-flap board. Copying draws a check and sweeps a selection across the line. The choice is remembered and every block on the page follows it.',
    media: {},
    dependencies: ['gsap', '@gsap/react'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/package-command.tsx',
        target: 'components/tweenui/package-command.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Default',
        reactSource: 'registry/tweenui/package-command.tsx',
      },
    ],
    usage: {
      react: `import PackageCommand from '@/components/tweenui/package-command';

export default function Example() {
  return <PackageCommand packages={['gsap', '@gsap/react']} />;
}`,
    },
  },
  {
    name: 'ink-stroke-button',
    type: 'component',
    addedAt: '2026-11-08',
    title: 'Ink Stroke Button',
    description:
      'A teal button with lime ink that flows under the cursor. The ink is a small fluid simulation in WebGL: a pool floods in from whichever edge the cursor crosses, the ink is pushed along the way you move, curls aside when you stop and fades back to teal in about a second. The label flips colour under the ink.',
    media: {},
    dependencies: ['gsap', '@gsap/react'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/ink-stroke-button.tsx',
        target: 'components/tweenui/ink-stroke-button.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/ink-stroke-button.tsx',
      },
    ],
    usage: {
      react: `import InkStrokeButton from '@/components/tweenui/ink-stroke-button';

export default function Example() {
  return <InkStrokeButton onClick={() => {}}>Start a project</InkStrokeButton>;
}`,
    },
  },
  {
    name: 'password-strength',
    type: 'component',
    addedAt: '2026-11-22',
    title: 'Password Strength',
    description:
      'A password field with a four-bar strength meter. The bars fill one after another and shift from red to teal as the password gets stronger, the strength word rolls in, and each requirement draws a check when it is met. The eye blinks and draws a slash across itself to show or hide the password.',
    media: {},
    dependencies: ['gsap', '@gsap/react'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/password-strength.tsx',
        target: 'components/tweenui/password-strength.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Default',
        reactSource: 'registry/tweenui/password-strength.tsx',
      },
    ],
    usage: {
      react: `import PasswordStrength from '@/components/tweenui/password-strength';

export default function Example() {
  return (
    <form>
      <PasswordStrength />
    </form>
  );
}`,
    },
  },
  {
    name: 'morph-dropzone',
    type: 'component',
    addedAt: '2026-12-02',
    title: 'Morph Dropzone',
    description:
      'A file dropzone whose upload icon morphs into a file-plus while files hover and the dashed edge marches. Rows fold in one after another, progress eases to each new value, finished uploads draw a check, failures shake once and offer a retry. Supports drop, paste and browse.',
    media: {},
    dependencies: ['gsap', '@gsap/react', '@number-flow/react'],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/morph-dropzone.tsx',
        target: 'components/tweenui/morph-dropzone.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Default',
        reactSource: 'registry/tweenui/morph-dropzone.tsx',
      },
    ],
    usage: {
      react: `import MorphDropzone from '@/components/tweenui/morph-dropzone';

export default function Example() {
  return (
    <MorphDropzone
      accept="image/*,.pdf"
      maxSize={10 * 1024 * 1024}
      onUpload={(item, { onProgress, signal }) => uploadFile(item.file, { onProgress, signal })}
    />
  );
}`,
    },
  },
  {
    name: 'relay-arrow-button',
    type: 'component',
    addedAt: '2026-12-02',
    title: 'Relay Arrow Button',
    description:
      'A two-part pill button: a lime label pill beside a teal arrow tile. On hover or focus the pill grows under the tile and wraps it, the tile tucks in with a small overshoot, and the arrow slides out while its twin slides in from the left. The button settles down a touch when pressed. Pure CSS — no GSAP dependency.',
    media: {},
    dependencies: [],
    registryDependencies: [],
    cssVars: {},
    files: [
      {
        path: 'registry/tweenui/relay-arrow-button.tsx',
        target: 'components/tweenui/relay-arrow-button.tsx',
        kind: 'react',
      },
    ],
    variants: [
      {
        id: 'default',
        label: 'Preview',
        reactSource: 'registry/tweenui/relay-arrow-button.tsx',
      },
    ],
    usage: {
      react: `import RelayArrowButton from '@/components/tweenui/relay-arrow-button';

export default function Example() {
  return <RelayArrowButton onClick={() => {}}>Explore components</RelayArrowButton>;
}`,
    },
  },
];
