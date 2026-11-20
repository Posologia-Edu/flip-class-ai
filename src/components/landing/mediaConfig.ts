/**
 * Central media registry for FlipClass landing page.
 *
 * Flip a flag to `true` ONLY after placing the matching compressed file in
 * `public/media/`. This guarantees zero wasted 404/SPA-fallback network
 * requests for pending video/audio assets.
 */
export const LANDING_MEDIA = {
  /** 8-10s muted H.264 ambient loop crossfaded over /media/hero-poster.jpg */
  heroAmbient: true,
  /** 60-75s spoken founder / academic authority story */
  founderStory: false,
  /** 45s product tour showreel opened from the Hero "Assistir demo" CTA */
  showreel: false,
  /** 8-12s muted H.264 loops for the 4 Product Showcase Bento cards */
  bentoClips: {
    "osce-socratic": false,
    "knowledge-graph": false,
    "student-twin": false,
    "copilot-highlights": false,
  } as Record<string, boolean>,
} as const;

export const LANDING_MEDIA_PATHS = {
  heroPoster: "/media/hero-poster.jpg",
  heroAmbient: "/media/hero-ambient.mp4",
  authorityPoster: "/media/authority-poster.jpg",
  founderStory: "/media/founder-story.mp4",
  showreel: "/media/showreel.mp4",
  bentoClips: {
    "osce-socratic": "/media/clip-osce-socratic.mp4",
    "knowledge-graph": "/media/clip-knowledge-graph.mp4",
    "student-twin": "/media/clip-student-twin.mp4",
    "copilot-highlights": "/media/clip-copilot-highlights.mp4",
  } as Record<string, string>,
} as const;
