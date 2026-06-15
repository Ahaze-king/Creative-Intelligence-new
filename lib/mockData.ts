export type Channel = "google" | "meta" | "tiktok" | "linkedin" | "snapchat";
export type ScoreLevel = "high" | "mid" | "low";

export interface Hotspot {
  x: number;
  y: number;
  label: string;
  detail: string;
  type: "positive" | "warning" | "neutral";
}

export interface CreativeElement {
  name: string;
  value: string;
  effectiveness: "High" | "Medium" | "Low";
}

export interface RadarScores {
  emotion: number;
  composition: number;
  branding: number;
  clarity: number;
  innovation: number;
  visualImpact: number;
}

export interface TimeSeriesPoint {
  date: string;
  spend: number;
  ctr: number;
  impressions: number;
}

export interface Creative {
  id: string;
  title: string;
  campaign: string;
  channel: Channel;
  score: number;
  imageUrl: string;
  status: "Active" | "Paused" | "Draft";
  launchDate: string;
  elements: { name: string; color: string }[];
  metrics: {
    spend: number;
    impressions: number;
    ctr: number;
    convRate: number;
    roas: number;
  };
  delta: {
    spend: number;
    impressions: number;
    ctr: number;
    convRate: number;
  };
  insights: string[];
  quickInsight: string;
  recommendation: string;
  hotspots: Hotspot[];
  radarScores: RadarScores;
  creativeElements: CreativeElement[];
  topPerformer?: boolean;
  lowPerformer?: boolean;
}

export const timeSeriesData: TimeSeriesPoint[] = [
  { date: "Aug 25", spend: 140, ctr: 1.2, impressions: 18000 },
  { date: "Aug 28", spend: 160, ctr: 1.4, impressions: 21000 },
  { date: "Aug 31", spend: 155, ctr: 1.3, impressions: 20500 },
  { date: "Sep 2",  spend: 180, ctr: 1.6, impressions: 24000 },
  { date: "Sep 4",  spend: 175, ctr: 1.5, impressions: 23000 },
  { date: "Sep 7",  spend: 200, ctr: 1.8, impressions: 27000 },
  { date: "Sep 9",  spend: 195, ctr: 1.7, impressions: 26500 },
  { date: "Sep 12", spend: 220, ctr: 2.0, impressions: 30000 },
  { date: "Sep 14", spend: 215, ctr: 1.9, impressions: 29500 },
  { date: "Oct",    spend: 240, ctr: 2.1, impressions: 33000 },
  { date: "Nov",    spend: 260, ctr: 2.3, impressions: 36000 },
  { date: "Dec",    spend: 290, ctr: 2.5, impressions: 40000 },
];

export const creatives: Creative[] = [
  {
    id: "c1",
    title: "Hot off the press: the freshest trends in generative AI",
    campaign: "Agentforce Awareness — Gen AI Trends",
    channel: "linkedin",
    score: 3.4,
    imageUrl: "/sf-gen-ai-trends.png",
    status: "Active",
    launchDate: "MM/DD/YYYY",
    lowPerformer: true,
    elements: [
      { name: "Text Heavy", color: "bg-red-100 text-red-600" },
      { name: "No Character", color: "bg-orange-100 text-orange-600" },
      { name: "Low Contrast", color: "bg-gray-100 text-gray-600" },
      { name: "Generic CTA", color: "bg-yellow-100 text-yellow-700" },
    ],
    metrics: { spend: 4100, impressions: 31200, ctr: 0.8, convRate: 0.3, roas: 1.2 },
    delta: { spend: -12, impressions: -21, ctr: -38, convRate: -27 },
    insights: [
      "This creative is underperforming — the headline is too generic and lacks a clear value proposition. The absence of a brand character or visual hook results in low scroll-stop rate and poor CTR.",
      "The color palette blends into the LinkedIn feed, reducing distinctiveness. Consider a stronger contrast background and adding a recognizable brand character like Einstein.",
    ],
    quickInsight: "Low performer — CTR 0.8%, 50% below the B2B SaaS LinkedIn benchmark of 1.6%.",
    recommendation: "Replace the generic headline with a data-driven stat (e.g. '79% of sellers use AI — are you?'), add Einstein character for brand recall, and switch to a high-contrast dark teal background.",
    hotspots: [
      { x: 50, y: 20, label: "Weak Headline", detail: "Generic phrasing fails to stop the scroll — specific stats or questions outperform declarative headlines by 36% in B2B ads.", type: "warning" },
      { x: 70, y: 65, label: "Missing Brand Character", detail: "Ads with branded mascots or characters generate 28% higher recall. The absence of Einstein or Astro is a missed opportunity.", type: "warning" },
      { x: 30, y: 50, label: "Low Visual Contrast", detail: "The color palette doesn't stand out in the feed — distinctiveness is a primary driver of attention and brand recall.", type: "warning" },
      { x: 50, y: 85, label: "Generic CTA", detail: "A specific, benefit-driven CTA (e.g. 'See the AI ROI data') converts 2.1× better than a generic 'Learn More' button.", type: "neutral" },
    ],
    radarScores: { emotion: 3, composition: 4, branding: 3, clarity: 4, innovation: 2, visualImpact: 3 },
    creativeElements: [
      { name: "Headline Tone", value: "Generic, Flat", effectiveness: "Low" },
      { name: "Brand Character", value: "Missing", effectiveness: "Low" },
      { name: "Color Contrast", value: "Low, Blends In", effectiveness: "Low" },
      { name: "Human Face", value: "Absent", effectiveness: "Low" },
      { name: "Product Preview", value: "Unclear", effectiveness: "Medium" },
      { name: "CTA Strength", value: "Weak, Generic", effectiveness: "Low" },
    ],
  },
  {
    id: "c2",
    title: "53% of shoppers think poor customer service is the worst shopping experience",
    campaign: "Connected Shoppers Report — Google Display",
    channel: "google",
    score: 3.2,
    imageUrl: "/sf-shoppers-report.png",
    status: "Active",
    launchDate: "MM/DD/YYYY",
    lowPerformer: true,
    elements: [
      { name: "Text Heavy", color: "bg-red-100 text-red-600" },
      { name: "Generic", color: "bg-gray-100 text-gray-600" },
      { name: "No Character", color: "bg-orange-100 text-orange-600" },
    ],
    metrics: { spend: 3120, impressions: 34600, ctr: 0.6, convRate: 0.2, roas: 0.8 },
    delta: { spend: -9, impressions: -18, ctr: -44, convRate: -31 },
    insights: [
      "Text-heavy creative with no visual anchor is failing to differentiate in a crowded display environment. Without an Einstein character or product UI, the ad looks generic versus Salesforce's strong visual brand system.",
    ],
    quickInsight: "CTR down 44% in 14 days. No brand character, no visual hook — blending into the noise.",
    recommendation: "Add Einstein or Astro mascot, reduce copy to one sharp stat, and use the signature Salesforce teal/green palette. Apply the same visual formula as the top-performing Gen AI Trends creative.",
    hotspots: [
      { x: 50, y: 40, label: "No Visual Anchor", detail: "B2B display ads without a recognisable brand element (character, strong color) are 3× less likely to be recalled.", type: "warning" },
      { x: 30, y: 25, label: "Text Overload", detail: "7 text elements are competing for attention. Best-performing Salesforce ads use a single headline + one stat.", type: "warning" },
      { x: 70, y: 70, label: "Missing Brand Palette", detail: "The teal/green Salesforce color system generates 31% better brand recognition. This creative uses neither.", type: "warning" },
    ],
    radarScores: { emotion: 2, composition: 3, branding: 4, clarity: 5, innovation: 3, visualImpact: 3 },
    creativeElements: [
      { name: "Brand Character", value: "Einstein, Astro, Blaze", effectiveness: "Low" },
      { name: "Headline Clarity", value: "Single Hook", effectiveness: "Low" },
      { name: "Color System", value: "Salesforce Teal/Green", effectiveness: "Low" },
      { name: "Product UI", value: "Credibility Preview", effectiveness: "Low" },
      { name: "Copy Length", value: "Concise, Scannable", effectiveness: "Low" },
      { name: "Visual Hierarchy", value: "Clear Focal Point", effectiveness: "Low" },
    ],
  },
  {
    id: "c3",
    title: "79% of sellers say sales are up — find out how",
    campaign: "State of Sales — LinkedIn Campaign",
    channel: "linkedin",
    score: 8.3,
    imageUrl: "/sf-state-of-sales.png",
    status: "Active",
    launchDate: "MM/DD/YYYY",
    elements: [
      { name: "Social Proof", color: "bg-green-100 text-green-700" },
      { name: "Data-led", color: "bg-blue-100 text-blue-700" },
      { name: "Astro Character", color: "bg-teal-100 text-teal-700" },
    ],
    metrics: { spend: 5480, impressions: 71200, ctr: 2.2, convRate: 1.6, roas: 4.1 },
    delta: { spend: 12, impressions: 17, ctr: 28, convRate: 11 },
    insights: [
      "Stat-led headlines ('79% of sellers') are proven high-performers in B2B because they anchor a credible claim in one glance. The Astro character and product UI reinforce Salesforce's visual system.",
    ],
    quickInsight: "Consistent top-3 performer — stat headline format is resonating strongly with VP+ buyers.",
    recommendation: "Test variant headlines: '4 in 5 sellers say AI helped close their last deal' — reframe the stat for different audience roles (AE vs. Sales Manager vs. VP).",
    hotspots: [
      { x: 50, y: 30, label: "Stat Headline Power", detail: "Specific percentages increase CTR by 36% over generic benefit claims in B2B LinkedIn ads.", type: "positive" },
      { x: 20, y: 70, label: "Astro Character", detail: "Astro mascot drives brand recognition and makes the ad feel distinctly Salesforce vs. generic SaaS competitors.", type: "positive" },
      { x: 70, y: 65, label: "Product UI Integration", detail: "Embedded UI screenshot within the creative reduces landing page cognitive jump and increases conversion.", type: "positive" },
    ],
    radarScores: { emotion: 7, composition: 9, branding: 9, clarity: 9, innovation: 7, visualImpact: 8 },
    creativeElements: [
      { name: "Stat Headline", value: "Credibility, Social Proof", effectiveness: "High" },
      { name: "Astro Mascot", value: "Brand Recognition", effectiveness: "High" },
      { name: "Product UI", value: "Trust, Clarity", effectiveness: "High" },
      { name: "Color System", value: "Teal/Green Palette", effectiveness: "High" },
      { name: "CTA Clarity", value: "Learn How — Direct", effectiveness: "High" },
    ],
  },
  {
    id: "c4",
    title: "Forecast with confidence — powered by Agentforce",
    campaign: "Pipeline & Forecasting — Sales Cloud",
    channel: "meta",
    score: 7.6,
    imageUrl: "/sf-forecast-confidence.png",
    status: "Active",
    launchDate: "MM/DD/YYYY",
    elements: [
      { name: "Product Demo", color: "bg-purple-100 text-purple-700" },
      { name: "Trust Building", color: "bg-blue-100 text-blue-700" },
      { name: "Executive Tone", color: "bg-indigo-100 text-indigo-700" },
    ],
    metrics: { spend: 4100, impressions: 58300, ctr: 1.8, convRate: 1.3, roas: 3.2 },
    delta: { spend: 9, impressions: 13, ctr: 21, convRate: 8 },
    insights: [
      "Pipeline/forecast messaging is Salesforce's strongest conversion angle for Sales VP+ persona. The Blaze character and embedded UI combination creates a compelling 'show don't tell' ad format.",
    ],
    quickInsight: "CTR +21% this period — pipeline confidence messaging is resonating with Q4 planning season.",
    recommendation: "Layer in a testimonial micro-quote from a recognized Sales VP to increase credibility further. Test a 'See your pipeline in real-time' CTA vs the current 'Learn how'.",
    hotspots: [
      { x: 60, y: 55, label: "Embedded Product UI", detail: "Pipeline dashboard preview inside the creative sets accurate expectations and pre-qualifies interested buyers.", type: "positive" },
      { x: 25, y: 65, label: "Blaze Character", detail: "Blaze signals 'community and growth' — emotionally aligned with the forecast/pipeline use case.", type: "positive" },
      { x: 70, y: 30, label: "Human Face Credibility", detail: "The featured Salesforce Blazer adds peer credibility — peers trust peers more than brand messages.", type: "positive" },
    ],
    radarScores: { emotion: 7, composition: 8, branding: 9, clarity: 8, innovation: 7, visualImpact: 8 },
    creativeElements: [
      { name: "Pipeline UI", value: "Proof, Clarity", effectiveness: "High" },
      { name: "Blaze Mascot", value: "Brand, Community", effectiveness: "High" },
      { name: "Human Credibility", value: "Peer Trust", effectiveness: "High" },
      { name: "Headline Confidence", value: "Outcome Focus", effectiveness: "High" },
      { name: "CTA Specificity", value: "Conversion Clarity", effectiveness: "Medium" },
    ],
  },
  {
    id: "c5",
    title: "The freshest trends in generative AI — Story Format",
    campaign: "Agentforce Awareness — Vertical Story",
    channel: "meta",
    score: 7.9,
    imageUrl: "/sf-gen-ai-vertical.png",
    status: "Active",
    launchDate: "MM/DD/YYYY",
    elements: [
      { name: "Native Format", color: "bg-pink-100 text-pink-700" },
      { name: "Story/Reels", color: "bg-orange-100 text-orange-700" },
      { name: "Mobile First", color: "bg-purple-100 text-purple-700" },
    ],
    metrics: { spend: 3660, impressions: 94100, ctr: 2.9, convRate: 1.0, roas: 2.6 },
    delta: { spend: 20, impressions: 38, ctr: 32, convRate: 4 },
    insights: [
      "Vertical story format is capturing high impressions and CTR with the mobile-first audience, but conversion is lower — a landing page optimisation opportunity exists.",
    ],
    quickInsight: "Impressions up 38% — story format is dominating on mobile. Conversion gap suggests landing page friction.",
    recommendation: "Create a mobile-optimised landing page (single scroll, no nav) specifically for Story/Reels traffic. Test 'Watch the demo' CTA vs. the current download CTA.",
    hotspots: [
      { x: 50, y: 20, label: "Native Vertical Composition", detail: "Creatives built natively for Story format outperform repurposed square/landscape ads by 62% on Meta.", type: "positive" },
      { x: 50, y: 60, label: "Large Readable Headline", detail: "Big, bold text in the top 40% of the frame captures attention before video starts — critical for auto-play.", type: "positive" },
      { x: 50, y: 85, label: "Conversion Gap", detail: "High CTR but 1.0% conversion rate suggests a mobile landing page mismatch. Story audience needs a lighter destination.", type: "warning" },
    ],
    radarScores: { emotion: 7, composition: 9, branding: 8, clarity: 8, innovation: 8, visualImpact: 8 },
    creativeElements: [
      { name: "Native Format", value: "Story, Reels, TikTok", effectiveness: "High" },
      { name: "Mobile Typography", value: "Large, Bold, Readable", effectiveness: "High" },
      { name: "Brand Palette", value: "Consistent Teal", effectiveness: "High" },
      { name: "Landing Page Fit", value: "Mobile CTA Match", effectiveness: "Low" },
      { name: "Einstein Anchor", value: "Character Recognition", effectiveness: "High" },
    ],
  },
  {
    id: "c6",
    title: "State of Sales 2024 — See the Data",
    campaign: "State of Sales — Paid Social",
    channel: "meta",
    score: 8.0,
    imageUrl: "/sf-state-of-sales-2.png",
    status: "Active",
    launchDate: "MM/DD/YYYY",
    elements: [
      { name: "Research Report", color: "bg-teal-100 text-teal-700" },
      { name: "Astro Character", color: "bg-blue-100 text-blue-700" },
      { name: "Clean Layout", color: "bg-green-100 text-green-700" },
    ],
    metrics: { spend: 3880, impressions: 62400, ctr: 2.0, convRate: 1.4, roas: 3.5 },
    delta: { spend: 7, impressions: 14, ctr: 19, convRate: 9 },
    insights: [
      "The light-background variant of State of Sales performs well on Meta's feed where dark ads can feel intrusive. The Astro/Blaze duo and clean whitespace creates a premium editorial feel.",
    ],
    quickInsight: "Steady performer across both Meta feed and LinkedIn — strong brand equity creative.",
    recommendation: "A/B test adding a second stat in smaller type below the main headline to give more 'evidence' for skeptical buyers. Try 'Learn How →' hyperlink-style CTA vs. button.",
    hotspots: [
      { x: 50, y: 30, label: "Editorial Stat Headline", detail: "Clean, large-type stat headline creates a magazine/editorial feel — premium positioning that elevates perceived value.", type: "positive" },
      { x: 20, y: 70, label: "Dual Character Pairing", detail: "Astro + Blaze together signal Salesforce community — resonates with existing Salesforce ecosystem buyers.", type: "positive" },
      { x: 65, y: 65, label: "Light Background — Feed Fit", detail: "Light-teal backgrounds blend with Meta's white feed while still standing out with the headline. Reduces ad fatigue.", type: "positive" },
    ],
    radarScores: { emotion: 7, composition: 9, branding: 9, clarity: 9, innovation: 7, visualImpact: 8 },
    creativeElements: [
      { name: "Editorial Layout", value: "Premium, Clean", effectiveness: "High" },
      { name: "Character Duo", value: "Community, Trust", effectiveness: "High" },
      { name: "Light Palette", value: "Feed-native, Premium", effectiveness: "High" },
      { name: "Stat Headline", value: "Credibility, Hook", effectiveness: "High" },
      { name: "Report Anchor", value: "Authority, Download", effectiveness: "Medium" },
    ],
  },
  {
    id: "c7",
    title: "Hear from 1,000+ marketers on how they're experimenting with AI",
    campaign: "Gen AI for Marketing — LinkedIn Thought Leadership",
    channel: "linkedin",
    score: 7.4,
    imageUrl: "/sf-marketers-ai.png",
    status: "Active",
    launchDate: "MM/DD/YYYY",
    elements: [
      { name: "Product Led", color: "bg-blue-100 text-blue-700" },
      { name: "Enterprise", color: "bg-slate-100 text-slate-700" },
      { name: "Innovation", color: "bg-indigo-100 text-indigo-700" },
    ],
    metrics: { spend: 4320, impressions: 49800, ctr: 1.7, convRate: 1.2, roas: 2.9 },
    delta: { spend: 6, impressions: 9, ctr: 14, convRate: 6 },
    insights: [
      "Agentforce product messaging is gaining traction with enterprise IT decision-makers on LinkedIn but needs a stronger visual identity tie-in to the Salesforce brand system.",
    ],
    quickInsight: "Solid CTR trend, but lacking the visual brand signature of top performers — add Einstein or Astro to lift recognition.",
    recommendation: "Integrate an Agentforce UI screenshot showing autonomous agents in action. The 'show the product doing the work' format converts 2.4× better than abstract AI messaging.",
    hotspots: [
      { x: 50, y: 40, label: "Team Collaboration Context", detail: "Business team imagery signals enterprise relevance and peer validation — key for group buying decisions.", type: "positive" },
      { x: 30, y: 25, label: "Missing Brand Character", detail: "Top-performing Salesforce ads include Einstein or Astro. Adding a character here would lift recall by ~28%.", type: "warning" },
      { x: 70, y: 65, label: "No Product UI", detail: "Without a product UI preview, the ad is making abstract claims. Show Agentforce agents in action to prove the value.", type: "warning" },
    ],
    radarScores: { emotion: 6, composition: 7, branding: 6, clarity: 7, innovation: 7, visualImpact: 7 },
    creativeElements: [
      { name: "Brand Character", value: "Einstein, Agentforce", effectiveness: "Low" },
      { name: "Product UI", value: "Agent in Action", effectiveness: "Low" },
      { name: "Enterprise Context", value: "Team, Decision-maker", effectiveness: "High" },
      { name: "Headline Specificity", value: "Clear Outcome", effectiveness: "Medium" },
      { name: "Color System", value: "Salesforce Palette", effectiveness: "Medium" },
    ],
  },
  {
    id: "c8",
    title: "Turn inactive users into lifelong subscribers — 50 email best practices",
    campaign: "Email Marketing Guide — Google Display",
    channel: "google",
    score: 4.1,
    imageUrl: "/sf-email-guide.png",
    status: "Active",
    launchDate: "MM/DD/YYYY",
    elements: [
      { name: "Abstract", color: "bg-gray-100 text-gray-600" },
      { name: "Tech-generic", color: "bg-red-100 text-red-600" },
      { name: "No Story", color: "bg-orange-100 text-orange-600" },
    ],
    metrics: { spend: 2740, impressions: 31200, ctr: 0.8, convRate: 0.4, roas: 1.2 },
    delta: { spend: 2, impressions: -9, ctr: -29, convRate: -22 },
    insights: [
      "Abstract data visualization imagery with generic 'AI automation' messaging is underperforming. Buyers can't see themselves in the creative — there's no human, no product, no character to anchor the message.",
    ],
    quickInsight: "CTR declining -29% — abstract AI imagery is losing to more concrete, story-driven competitors.",
    recommendation: "Replace the abstract tech visual with a real Revenue Cloud dashboard screenshot. Add a specific stat: 'Close 23% more deals with AI-powered revenue intelligence.' Show the outcome, not the technology.",
    hotspots: [
      { x: 50, y: 45, label: "Abstract Imagery", detail: "Abstract AI/data visuals are among the lowest-performing ad formats in B2B SaaS. Buyers need to see the product working.", type: "warning" },
      { x: 25, y: 30, label: "Missing Human Element", detail: "No person, mascot, or UI = no emotional connection. Ads with faces or characters outperform abstract 3× in conversion.", type: "warning" },
      { x: 70, y: 65, label: "Generic AI Claim", detail: "'Automate with AI' is claimed by 60+ SaaS vendors. Replace with a specific, quantified Salesforce proof point.", type: "warning" },
    ],
    radarScores: { emotion: 3, composition: 5, branding: 4, clarity: 5, innovation: 5, visualImpact: 4 },
    creativeElements: [
      { name: "Human/Character", value: "Relatability, Trust", effectiveness: "Low" },
      { name: "Product UI", value: "Proof, Specificity", effectiveness: "Low" },
      { name: "Specific Stat", value: "Credibility, Hook", effectiveness: "Low" },
      { name: "Brand Palette", value: "Salesforce System", effectiveness: "Low" },
      { name: "Story Arc", value: "Problem → Solution", effectiveness: "Low" },
    ],
  },
];

export const aggregateMetrics = {
  spend: { value: 33540, delta: 11 },
  impressions: { value: 1480000, delta: 19 },
  ctr: { value: 2.1, delta: 22 },
  convRate: { value: 1.4, delta: 8 },
};

export const channelLabels: Record<string, string> = {
  meta: "Meta",
  google: "Google",
  tiktok: "TikTok",
  linkedin: "LinkedIn",
  snapchat: "Snapchat",
};

export const topCreativeElements = [
  { name: "Brand Character",   facebook: 9, linkedin: 9, snapchat: 7 },
  { name: "Stat Headline",     facebook: 8, linkedin: 9, snapchat: 6 },
  { name: "Product UI",        facebook: 7, linkedin: 9, snapchat: 5 },
  { name: "Social Proof",      facebook: 8, linkedin: 9, snapchat: 7 },
  { name: "Color System",      facebook: 9, linkedin: 8, snapchat: 8 },
  { name: "Human Face",        facebook: 9, linkedin: 8, snapchat: 8 },
  { name: "Native Format",     facebook: 9, linkedin: 7, snapchat: 9 },
];
