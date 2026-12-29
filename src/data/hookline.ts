/**
 * =====================================================================
 * HOOKLINE MEDIA — CENTRALIZED SMM & CONTENT AGENCY DATA
 * Positioned strictly around Social Media Marketing, Management &
 * Content Production for coaches, creators, and business owners.
 * Non-SMM offers (SEO, Funnels, AI Automation) are archived in
 * `src/data/archivedServices.ts` for future activation.
 * =====================================================================
 */

export const SITE_META = {
  brandName: "Hookline Media",
  tagline: "Social Media Marketing · Management · Short-Form Content Agency",
  heroBadge: "Trusted by 10+ Coaches, Creators & Business Owners",
  canonicalUrl: "https://hooklinemedia.com/",
} as const;

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "What You Get", href: "#system" },
  { label: "Results", href: "#transformations" },
  { label: "Work Samples", href: "#samples" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export interface PipelineStage {
  id: number;
  label: string;
  short: string;
  timing: string;
  description: string;
  metric: string;
}

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 1,
    label: "Hook & Script Strategy",
    short: "Attract Right Buyers",
    timing: "60 min / wk",
    description:
      "We research winning topics, write direct-response hooks, and hand you crisp talking points—so you never stare at a blank camera.",
    metric: "1 hr filming / wk",
  },
  {
    id: 2,
    label: "Short-Form Video Editing",
    short: "Retention Engineered",
    timing: "Reels & Shorts",
    description:
      "We turn your raw clips or long-form videos into punchy, bullet-point Reels with dynamic captions, B-roll, and visual pacing.",
    metric: "Watch-time & saves",
  },
  {
    id: 3,
    label: "Done-For-You Management",
    short: "Multi-Platform Reach",
    timing: "IG · FB · LinkedIn",
    description:
      "Consistent publishing, profile bio positioning, carousel authority posts, and strategic hashtags—managed 100% on time.",
    metric: "Consistent presence",
  },
  {
    id: 4,
    label: "Trust & DM Conversion",
    short: "Views → Enquiries",
    timing: "Keyword CTAs",
    description:
      "Every piece of content follows an Attract → Trust → Convert rhythm with clear CTAs that spark profile visits, comments, and DMs.",
    metric: "Inbound DM leads",
  },
  {
    id: 5,
    label: "Profitable Client Pipeline",
    short: "Measurable Return",
    timing: "Compounding ROI",
    description:
      "Your social profile becomes a 24/7 authority asset that brings qualified coaching and service enquiries directly to your inbox.",
    metric: "New clients / mo",
  },
];

export const TRUST_METRICS = [
  { value: "10+", label: "Coaches & Brands Scaled" },
  { value: "~60m/wk", label: "Client Filming Time" },
  { value: "8×", label: "Verified Follower Growth" },
  { value: "100%", label: "Done-For-You Execution" },
];

export const COMPARISON_LISTS = {
  fragmented: [
    "Spending 10–15 hours a week guessing trends, scripting, and editing yourself",
    "Random posts that chase vanity views without speaking to paying buyers",
    "Hiring unreliable editors who miss deadlines and ignore your brand voice",
    "Inconsistent posting gaps that kill momentum and profile trust",
    "Strong expertise offline, but an invisible or outdated social presence",
  ],
  hooklineWay: [
    "You film ~60 minutes a week—we handle research, scripting, editing & posting",
    "Direct-response content built to attract ideal clients and spark DMs",
    "Dedicated creative partner who delivers on time and communicates fast",
    "Consistent weekly cadence across Instagram, Facebook & short-form feeds",
    "Clear business ROI: authority, profile growth, and inbound client enquiries",
  ],
} as const;

export const ROI_VALUE_HIGHLIGHTS = [
  {
    label: "Time Returned",
    value: "15+ hrs/wk saved",
    detail: "Stop editing at midnight. Spend ~1 hour filming and focus on coaching and closing.",
  },
  {
    label: "Client Economics",
    value: "1–2 Clients = ROI+",
    detail:
      "For high-ticket coaches & service owners, just 1–2 inbound clients per month from social covers the investment and compounds.",
  },
  {
    label: "Asset Compounding",
    value: "24/7 Proof Library",
    detail:
      "Every Reel, result highlight, and authority post stays on your profile—warming up prospects weeks before they message you.",
  },
] as const;

export interface Pillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  deliverables: string[];
  outcome: string;
}

export const PILLARS: Pillar[] = [
  {
    id: "strategy",
    number: "01",
    title: "Hook & Position",
    subtitle: "Content Strategy & Scripting",
    summary:
      "We align every topic with what your ideal buyers actually struggle with—so views turn into qualified profile visits.",
    deliverables: [
      "Audience & Competitor Content Research",
      "High-Retention 3-Second Hooks",
      "Direct-Response Video Scripts",
      "Monthly Content Calendar & Angles",
      "Offer-Aligned Bio & Highlight Positioning",
    ],
    outcome: "Zero creative guesswork—just hit record on proven scripts",
  },
  {
    id: "production",
    number: "02",
    title: "Edit & Retain",
    subtitle: "Short-Form Video Production",
    summary:
      "Clean, high-retention editing tailored for coaches and founders—whether starting from short clips or long-form calls.",
    deliverables: [
      "Reels, TikTok & YouTube Shorts Editing",
      "Long-Form to Short-Form Repurposing",
      "Kinetic Captions & Visual Callouts",
      "Color, Audio & B-Roll Pacing",
    ],
    outcome: "Scroll-stopping authority videos delivered consistently on time",
  },
  {
    id: "management",
    number: "03",
    title: "Publish & Grow",
    subtitle: "Social Media Management",
    summary:
      "Full account execution across Instagram, Facebook, and short-form channels so your brand shows up every single week.",
    deliverables: [
      "Multi-Platform Scheduling & Publishing",
      "Persuasive Captions & Keyword Framing",
      "Authority Carousels & Proof Posts",
      "Consistent Weekly Posting Cadence",
    ],
    outcome: "Active, trustworthy social presence without lifting a finger",
  },
  {
    id: "conversion",
    number: "04",
    title: "Convert & Compound",
    subtitle: "Organic Lead Generation",
    summary:
      "We structure CTAs, proof highlights, and content pillars around Attract → Trust → Convert so followers become enquiries.",
    deliverables: [
      "Keyword Comment & DM Call-to-Actions",
      "Client Win & Transformation Showcases",
      "Engagement & Reach Diagnostics",
      "Monthly Content ROI Review",
    ],
    outcome: "Predictable inbound DMs and discovery calls from organic content",
  },
];

export interface Transformation {
  id: string;
  niche: string;
  clientLabel: string;
  outcomeBadge: string;
  before: string[];
  after: string[];
  screenshotNote: string;
  screenshotUrl?: string;
}

export const TRANSFORMATIONS: Transformation[] = [
  {
    id: "strongjon",
    niche: "Business Mentor for Fitness Coaches",
    clientLabel: "Jon Vlahogiannakos (@strongjonfitness)",
    outcomeBadge: "697 → 5,572 Followers (8× Growth)",
    before: [
      "697 followers and 253 posts with limited daily visibility",
      "Strong coaching methodology hidden behind low reach",
      "Harder for cold prospects to trust authority at first glance",
      "Needed consistent volume to turn profile visits into enquiries",
    ],
    after: [
      "Scaled to 5,572 followers and 2,943 consistent posts",
      "Clear niche positioning: 'Business Mentor for Fitness Coaches'",
      "Dedicated 'RESULTS' highlight turning profile visitors into believers",
      "High-output content library working 24/7 to attract fitness coaches",
    ],
    screenshotNote: "Verified Instagram Growth — @strongjonfitness",
    screenshotUrl: "/proof/strongjon-before-after.jpg",
  },
  {
    id: "trainwithalki",
    niche: "Gym + Running · Reel Creator",
    clientLabel: "Alki (@trainwithalki)",
    outcomeBadge: "4,253 → 16.2K Followers (+11.9K)",
    before: [
      "4,253 followers across 235 posts with slower organic momentum",
      "Consistent fitness niche presence, but untapped Reel reach",
      "Smaller audience funneling into coaching & brand partnerships",
    ],
    after: [
      "Scaled to 16.2K followers across 440 posts (~3.8× audience growth)",
      "Consistent Reel output turning profile views into new followers",
      "Stronger social proof driving coaching Typeform enquiries & links",
    ],
    screenshotNote: "Verified Instagram Growth — @trainwithalki",
    screenshotUrl: "/proof/trainwithalki-before-after.jpg",
  },
  {
    id: "ph-training",
    niche: "Personal Training Studio (Chicago)",
    clientLabel: "Peter Hachaj — Owner, PH Training",
    outcomeBadge: "Long-Form → Bullet-Point Reels",
    before: [
      "Long-form training footage sitting unused instead of reaching local clients",
      "Time-consuming to edit, format, and post consistently on IG & FB",
      "Needed a responsive partner to manage both Instagram and Facebook",
    ],
    after: [
      "Long-form videos cut into crisp, high-impact bullet-point Reels",
      "Consistent Instagram & Facebook publishing delivered on schedule",
      "Fast communication so Peter focuses on training clients in Chicago",
    ],
    screenshotNote: "Verified Video Testimonial Included Below",
  },
  {
    id: "lachlan",
    niche: "Strength & Performance Coach",
    clientLabel: "Lachlan Paterson (@lachiepaterson.lxp)",
    outcomeBadge: "High-Retention Educational Edits",
    before: [
      "Raw gym demonstration clips without visual hooks or exercise callouts",
      "Viewers scrolling past before seeing the coaching breakdown",
      "Needed repeatable formatting across weekly training tips",
    ],
    after: [
      "Bold 3-second title hooks ('Bulletproof Grip') & live hold timers",
      "Clean kinetic captions + rapid movement cuts boosting watch time",
      "Save-worthy educational Reels positioning Lachlan as the go-to coach",
    ],
    screenshotNote: "Live Sample Playable in Work Samples Below",
  },
];

export type SampleCategory =
  | "All Samples"
  | "Short-Form Edits"
  | "Authority & Mindset"
  | "Client Proof";

export const SAMPLE_CATEGORIES: SampleCategory[] = [
  "All Samples",
  "Short-Form Edits",
  "Authority & Mindset",
  "Client Proof",
];

export interface WorkSample {
  id: string;
  title: string;
  category: Exclude<SampleCategory, "All Samples">;
  format: "9:16" | "16:9";
  summary: string;
  detail: string;
  deliverables: string[];
  /** Direct Google Drive MP4 stream (HTML5 <video> with CORS) */
  streamUrl?: string;
  /** Google Drive /preview iframe fallback URL */
  videoUrl?: string;
  /** Lightweight local poster thumbnail under /public/testimonials/ */
  posterUrl?: string;
  /** Live proof image path under /public/proof/ */
  thumbnailUrl?: string;
}

export const WORK_SAMPLES: WorkSample[] = [
  {
    id: "sample-lachlan-grip",
    title: "3 Exercises for Bulletproof Grip — Coach Reel",
    category: "Short-Form Edits",
    format: "9:16",
    summary:
      "Strength coach Reel featuring bold 3-second hook framing, live timer overlays, and kinetic captions.",
    detail:
      "Edited for @lachiepaterson.lxp: transforms raw gym footage into a high-retention 25-second breakdown with numbered exercise callouts (Dead Hang, Plate Hold, Farmer's Carry) built for saves and shares.",
    deliverables: [
      "3-sec hook title frame",
      "Live timer & step overlays",
      "Kinetic caption styling",
      "Tight movement jump-cuts",
    ],
    streamUrl: "https://drive.usercontent.google.com/download?id=1Cvw_Z9scoNcz3AqqKdoBRycXsMrrnULj&export=download&confirm=t",
    videoUrl: "https://drive.google.com/file/d/1Cvw_Z9scoNcz3AqqKdoBRycXsMrrnULj/preview",
    posterUrl: "/testimonials/testimonial-2-poster.jpg",
  },
  {
    id: "sample-balance-routine",
    title: "30 Seconds a Day for Better Balance",
    category: "Short-Form Edits",
    format: "9:16",
    summary:
      "Fast-paced instructional fitness edit with numbered visual steps and crisp motion graphics.",
    detail:
      "Structured step-by-step pacing ('02 — Breathe', '04 — Hold', '06 — Squat + Rise') designed to keep viewers watching through every movement cue.",
    deliverables: [
      "Step-by-step motion callouts",
      "High-contrast retention text",
      "Sound & rhythm pacing",
      "Save-worthy evergreen format",
    ],
    streamUrl: "https://drive.usercontent.google.com/download?id=1giTdx4v0pWSqnVNp5z2IUawOlalAgjNn&export=download&confirm=t",
    videoUrl: "https://drive.google.com/file/d/1giTdx4v0pWSqnVNp5z2IUawOlalAgjNn/preview",
    posterUrl: "/testimonials/balance-routine-poster.jpg",
  },
  {
    id: "sample-football-mindset",
    title: "Before You Win — Authority Mindset Storytelling",
    category: "Authority & Mindset",
    format: "9:16",
    summary:
      "Cinematic athlete & mindset Reel blending editorial serif captions with double-exposure B-roll.",
    detail:
      "Built for coaches and personal brands who want deeper emotional resonance—pairing authentic voiceover storytelling with moody pacing and clean visual transitions.",
    deliverables: [
      "Editorial serif captioning",
      "Double-exposure transitions",
      "Storytelling arc pacing",
      "Share-driven hook audio",
    ],
    streamUrl: "https://drive.usercontent.google.com/download?id=1xLQ_kYxD1FpkckAVnnM9scn8gZzvwJeu&export=download&confirm=t",
    videoUrl: "https://drive.google.com/file/d/1xLQ_kYxD1FpkckAVnnM9scn8gZzvwJeu/preview",
    posterUrl: "/testimonials/testimonial-1-poster.jpg",
  },
  {
    id: "sample-strongjon-proof",
    title: "@strongjonfitness — 697 to 5,572 Followers",
    category: "Client Proof",
    format: "16:9",
    summary:
      "Full Instagram positioning & high-volume content growth for a Business Mentor for Fitness Coaches.",
    detail:
      "Scaled profile footprint from 697 followers (253 posts) to 5,572 followers (2,943 posts) with clear niche positioning and a dedicated Results highlight.",
    deliverables: [
      "8× follower growth",
      "2,943-post content footprint",
      "Niche bio positioning",
      "Results highlight architecture",
    ],
    thumbnailUrl: "/proof/strongjon-before-after.jpg",
  },
  {
    id: "sample-trainwithalki-proof",
    title: "@trainwithalki — 4,253 to 16.2K Followers",
    category: "Client Proof",
    format: "16:9",
    summary:
      "Verified Instagram growth for Gym + Running Reel creator Alki across 205 additional posts.",
    detail:
      "Grew @trainwithalki from 4,253 followers (235 posts) to 16.2K followers (440 posts), multiplying profile reach and authority supporting his Typeform coaching links.",
    deliverables: [
      "~3.8× follower growth (+11.9K)",
      "235 → 440 posts published",
      "Consistent Reel reach engine",
      "Stronger profile authority",
    ],
    thumbnailUrl: "/proof/trainwithalki-before-after.jpg",
  },
  {
    id: "sample-showcase-5",
    title: "PH Training (@phtrainingchicago) — Fitness Coach Reel",
    category: "Short-Form Edits",
    format: "9:16",
    summary:
      "Kinetic-caption vertical edit with animated waveform and step callouts for Chicago coach Peter Hachaj.",
    detail:
      "Turns long-form coaching breakdowns into sharp, numbered vertical Reels styled with dynamic typography, audio waveform accents, and retention-focused cuts.",
    deliverables: [
      "Vertical 9:16 framing",
      "Animated waveform & step graphics",
      "Bold kinetic caption styling",
      "Platform-ready export",
    ],
    streamUrl: "https://drive.usercontent.google.com/download?id=1azOSYvs_I4qcCRgSFFDIx6tXyi7tP8if&export=download&confirm=t",
    videoUrl: "https://drive.google.com/file/d/1azOSYvs_I4qcCRgSFFDIx6tXyi7tP8if/preview",
    posterUrl: "/testimonials/sample-vid5-poster.jpg",
  },
  {
    id: "sample-peter-testimonial",
    title: "PH Training — Long-Form to Bullet-Point Reels",
    category: "Client Proof",
    format: "9:16",
    summary:
      "Chicago studio owner Peter Hachaj shares how Hookline Media runs his Instagram & Facebook video engine.",
    detail:
      "We take Peter's long-form training discussions and turn them into focused, bullet-point Instagram and Facebook Reels—delivered consistently and on time.",
    deliverables: [
      "Long-to-short repurposing",
      "IG & FB page management",
      "Bullet-point hook edits",
      "Reliable weekly turnaround",
    ],
    streamUrl: "https://drive.usercontent.google.com/download?id=1eth1_WBtkfnOdRUJg0k0xy9YADyjG2ml&export=download&confirm=t",
    videoUrl: "https://drive.google.com/file/d/1eth1_WBtkfnOdRUJg0k0xy9YADyjG2ml/preview",
    posterUrl: "/testimonials/peter-hachaj-poster.jpg",
  },
];

export interface VideoTestimonial {
  id: string;
  name: string;
  niche: string;
  quote: string;
  duration: string;
  streamUrl?: string;
  videoUrl: string;
  posterUrl?: string;
}

export interface TextTestimonial {
  id: string;
  name: string;
  niche: string;
  result: string;
  quote: string;
  rating: number;
  avatarInitials: string;
  avatarUrl?: string;
}

export const VIDEO_TESTIMONIALS: VideoTestimonial[] = [
  {
    id: "vid-peter-hachaj",
    name: "Peter Hachaj",
    niche: "Owner, PH Training · Chicago, US",
    quote:
      "Vamsi at Hookline Media helps me with my Instagram and Facebook—cutting long-form videos into short, specific bullet-point clips. Very responsive, on time, and communicative. I totally recommend him.",
    duration: "0:53",
    streamUrl: "https://drive.usercontent.google.com/download?id=1eth1_WBtkfnOdRUJg0k0xy9YADyjG2ml&export=download&confirm=t",
    videoUrl: "https://drive.google.com/file/d/1eth1_WBtkfnOdRUJg0k0xy9YADyjG2ml/preview",
    posterUrl: "/testimonials/peter-hachaj-poster.jpg",
  },
  {
    id: "vid-lachlan-sample",
    name: "Lachlan Paterson (@lachiepaterson.lxp)",
    niche: "Strength Coach · Short-Form Showcase",
    quote:
      "High-retention fitness coaching edits—turning raw gym demonstrations into crisp, scroll-stopping Reels with clear hook titles and live timers.",
    duration: "0:25",
    streamUrl: "https://drive.usercontent.google.com/download?id=1Cvw_Z9scoNcz3AqqKdoBRycXsMrrnULj&export=download&confirm=t",
    videoUrl: "https://drive.google.com/file/d/1Cvw_Z9scoNcz3AqqKdoBRycXsMrrnULj/preview",
    posterUrl: "/testimonials/testimonial-2-poster.jpg",
  },
  {
    id: "vid-mindset-sample",
    name: "Client Production Reel",
    niche: "Authority & Mindset Storytelling",
    quote:
      "Cinematic short-form storytelling built to deepen audience trust and position coaches as an undeniable authority in their niche.",
    duration: "0:46",
    streamUrl: "https://drive.usercontent.google.com/download?id=1xLQ_kYxD1FpkckAVnnM9scn8gZzvwJeu&export=download&confirm=t",
    videoUrl: "https://drive.google.com/file/d/1xLQ_kYxD1FpkckAVnnM9scn8gZzvwJeu/preview",
    posterUrl: "/testimonials/testimonial-1-poster.jpg",
  },
];

export const TEXT_TESTIMONIALS: TextTestimonial[] = [
  {
    id: "txt-peter",
    name: "Peter Hachaj",
    niche: "Owner, PH Training (Chicago)",
    result: "IG + FB Managed",
    quote:
      "He's helping me with my Instagram and Facebook page, cutting long-form videos into short, specific bullet-point videos. Very responsive, on time, and very communicative.",
    rating: 5,
    avatarInitials: "PH",
  },
  {
    id: "txt-jon",
    name: "Jon Vlahogiannakos",
    niche: "Business Mentor for Fitness Coaches (@strongjonfitness)",
    result: "697 → 5,572 Followers",
    quote:
      "Consistent content volume and sharp niche positioning transformed @strongjonfitness from 697 followers to 5,572+ with 2,943 posts and a dedicated Results showcase.",
    rating: 5,
    avatarInitials: "JV",
  },
  {
    id: "txt-lachlan",
    name: "Lachlan Paterson",
    niche: "Strength Coach (@lachiepaterson.lxp)",
    result: "High-Retention Reels",
    quote:
      "Raw gym tips transformed into tight, kinetic-captioned Reels with clear 3-second hooks and exercise timers that hold viewer attention.",
    rating: 5,
    avatarInitials: "LP",
  },
  {
    id: "txt-alki",
    name: "Alki",
    niche: "Gym + Running Creator (@trainwithalki)",
    result: "4,253 → 16.2K Followers",
    quote:
      "Consistent short-form output grew @trainwithalki from 4,253 followers (235 posts) to 16.2K followers (440 posts)—multiplying reach and credibility across his profile.",
    rating: 5,
    avatarInitials: "AK",
  },
];

export const PROCESS_STEPS = [
  {
    num: "01",
    title: "Profile & Offer Audit",
    desc: "We audit your Instagram/Facebook positioning, hooks, and content gaps—then map a content plan tailored to your highest-margin offer.",
  },
  {
    num: "02",
    title: "Script & Film (~1 Hr/Wk)",
    desc: "We hand you researched hooks and bullet-point talking points. You record for ~60 minutes a week (or send existing long-form clips).",
  },
  {
    num: "03",
    title: "Edit, Optimize & Post",
    desc: "We edit high-retention Reels, write persuasive captions, design authority posts, and publish consistently across your social channels.",
  },
  {
    num: "04",
    title: "Convert & Compound",
    desc: "We track what drives saves, profile visits, and DM enquiries—doubling down on winning formats every week for compounding ROI.",
  },
];

export const FAQ_ITEMS = [
  {
    q: "How much filming time do I actually need each week?",
    a: "About 60 minutes per week. We handle topic research, hook scripting, video editing, captions, cover framing, and scheduling—or we can repurpose your existing long-form coaching calls and podcasts into short-form Reels.",
  },
  {
    q: "How does social media content actually turn into paying clients?",
    a: "We never post random trends just for views. Every week combines Attract content (broad niche hooks), Trust content (client wins & breakdowns), and Convert content (clear CTAs prompting qualified buyers to DM you or visit your bio).",
  },
  {
    q: "What makes Hookline Media different from hiring a cheap freelance editor?",
    a: "A freelance editor waits for your instructions and cuts clips in isolation. Hookline Media owns the full loop—content strategy, direct-response hooks, retention editing, multi-platform management, and on-time communication.",
  },
  {
    q: "What happens after I book my Free Content & Social Audit?",
    a: "We review your current Instagram/Facebook/social presence, spot why ideal clients are scrolling past or not messaging, and walk you through a clear, zero-pressure 30-day content roadmap.",
  },
];

export const OTHER_BOTTLENECK_OPTION = "Other";

export const BOTTLENECK_OPTIONS = [
  "Low reach / reels not holding viewer attention",
  "Getting views but zero inbound DMs or clients",
  "No time to script, edit, and post consistently",
  "Long-form videos sitting unused (need repurposing)",
  "Need full done-for-you SMM & content management",
  OTHER_BOTTLENECK_OPTION,
] as const;
