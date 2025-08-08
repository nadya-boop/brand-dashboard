export type TabKey =
  | "high-value-audience"
  | "market-trends"
  | "recommended-property"
  | "creative-concepts"
  | "ai-assistant";

export type TabDef = { key: TabKey; label: string };

export const TABS: TabDef[] = [
  { key: "high-value-audience", label: "High-Value Audience" },
  { key: "market-trends", label: "Market Trends" },
  { key: "recommended-property", label: "Recommended Property" },
  { key: "creative-concepts", label: "Creative Concepts" },
  { key: "ai-assistant", label: "LISA AI Assistant" },
];

// Dummy data types and content per tab

// 1. High-Value Audience
export type AudienceType = "total" | "acquisition" | "expansion";

export interface AudienceSegment {
  segment: string;
  size: string;
  affinity: string;
  notes?: string;
}

export interface AudienceData {
  topSegments: AudienceSegment[];
  insights: string[];
}

export interface HighValueAudienceData {
  total: AudienceData;
  acquisition: AudienceData;
  expansion: AudienceData;
}

export const HIGH_VALUE_AUDIENCE_DATA: HighValueAudienceData = {
  total: {
    topSegments: [
      { segment: "Urban Professionals", size: "420k", affinity: "High" },
      { segment: "Eco-conscious Shoppers", size: "280k", affinity: "High" },
      { segment: "Deal Seekers", size: "360k", affinity: "Medium" },
    ],
    insights: [],
  },
  acquisition: {
    topSegments: [
      { segment: "Tech Early Adopters", size: "180k", affinity: "Very High" },
      { segment: "Young Professionals", size: "220k", affinity: "High" },
      { segment: "Innovation Seekers", size: "150k", affinity: "High" },
    ],
    insights: [
      "Lookalike audiences from recent purchasers outperformed by 9%",
      "Video content drives 23% higher engagement for new prospects",
    ],
  },
  expansion: {
    topSegments: [
      { segment: "Premium Subscribers", size: "95k", affinity: "Very High" },
      { segment: "Loyal Customers", size: "120k", affinity: "High" },
      { segment: "Cross-sell Prospects", size: "85k", affinity: "Medium" },
    ],
    insights: [
      "Personalized recommendations increase AOV by 15%",
      "Exclusive offers drive 28% higher conversion for existing customers",
    ],
  },
};

// 3. Market Trends
export interface TrendPoint {
  label: string;
  value: number;
  momPercent: number; // Month over Month percentage
  yoyPercent: number; // Year over Year percentage
}

export interface MarketTrendsData {
  categoryTrend: TrendPoint[];
  categoryHighlights: { title: string; detail: string }[];
}

export const MARKET_TRENDS_DATA: MarketTrendsData = {
  categoryTrend: [
    { label: "Jan", value: 2.9, momPercent: 5.2, yoyPercent: 12.4 },
    { label: "Feb", value: 3.1, momPercent: 6.9, yoyPercent: 15.2 },
    { label: "Mar", value: 3.0, momPercent: -3.2, yoyPercent: 8.7 },
    { label: "Apr", value: 3.4, momPercent: 13.3, yoyPercent: 18.9 },
    { label: "May", value: 3.6, momPercent: 5.9, yoyPercent: 22.1 },
    { label: "Jun", value: 3.2, momPercent: -11.1, yoyPercent: 10.3 },
  ],
  categoryHighlights: [
    { title: "December is the peak season", detail: "Market activity surges by +20% — the ideal window for high-impact campaigns." },
    { title: "April is the quietest month", detail: "Category drops by 15%, making it a cost-effective time for brand-building or testing." },
    { title: "Q2 shows volatile market movement", detail: "Use this period to test new messaging and formats while competitors adjust strategies." },
  ],
};

// 4. Recommended Inventory
export interface InventoryItem {
  placement: string;
  estReach: string;
  estCPM: string;
}

export interface RecommendedInventoryData {
  items: InventoryItem[];
  notes: string[];
}

export const RECOMMENDED_INVENTORY_DATA: RecommendedInventoryData = {
  items: [
    { placement: "Pre-roll ads", estReach: "TBD", estCPM: "TBD" },
    { placement: "Mid-roll ads", estReach: "TBD", estCPM: "TBD" },
    { placement: "Announcer-read ads", estReach: "TBD", estCPM: "TBD" },
    { placement: "Branded podcast series", estReach: "TBD", estCPM: "TBD" },
  ],
  notes: [
    "Prioritize high-viewability placements for brand recall",
    "Cap frequency at 3/day to manage CPM volatility",
  ],
};

// 4b. Recommended Property
export interface PropertyAffinity {
  overall: number; // 0–100
  acquisition: number; // 0–100
  expansion: number; // 0–100
}

export interface RecommendedPropertyItem {
  name: string;
  affinity: PropertyAffinity;
}

export interface RecommendedPropertyData {
  items: RecommendedPropertyItem[];
}

export const RECOMMENDED_PROPERTY_DATA: RecommendedPropertyData = {
  items: [
    {
      name: "The Briefing",
      affinity: { overall: 85, acquisition: 78, expansion: 72 }
    },
    {
      name: "Fitzy & Wippa with Kate Ritchie",
      affinity: { overall: 92, acquisition: 88, expansion: 81 }
    },
    {
      name: "The Marty Sheargold Show",
      affinity: { overall: 76, acquisition: 82, expansion: 69 }
    },
    {
      name: "Hamish & Andy",
      affinity: { overall: 89, acquisition: 85, expansion: 78 }
    },
    {
      name: "Healthy-ish by Body+Soul",
      affinity: { overall: 94, acquisition: 91, expansion: 87 }
    },
    {
      name: "It's A Lot with Abbie Chatfield",
      affinity: { overall: 81, acquisition: 79, expansion: 75 }
    },
  ],
};

// 5. Creative Concepts
export interface CreativeHighlight {
  toneOfVoice: string;
  motivationalHook: string;
  suggestedMusicType: string;
}

export interface CreativeMessageSuggestion {
  property: string;
  message: string;
}

export interface CreativeConceptsData {
  concepts: CreativeConcept[];
  testingPlan: string[];
  creativeHighlights: {
    total: CreativeHighlight;
    acquisition: CreativeHighlight;
    expansion: CreativeHighlight;
  };
  messageSuggestions: {
    total: CreativeMessageSuggestion[];
    acquisition: CreativeMessageSuggestion[];
    expansion: CreativeMessageSuggestion[];
  };
}

export interface CreativeConcept {
  concept: string;
  description: string;
}

export const CREATIVE_CONCEPTS_DATA: CreativeConceptsData = {
  concepts: [
    {
      concept: "Day-in-the-life UGC",
      description:
        "Authentic creator walkthrough highlighting product benefits and outcomes.",
    },
    {
      concept: "Before/After Carousel",
      description:
        "Visual transformation story emphasizing measurable improvements.",
    },
    {
      concept: "Expert Tip Series",
      description:
        "Short snippets with practical advice anchored to brand value props.",
    },
  ],
  testingPlan: [
    "Rotate hooks every 5–7 days to reduce fatigue",
    "Test square vs. vertical format in parallel",
  ],
  creativeHighlights: {
    total: {
      toneOfVoice: "Empowering & Confident",
      motivationalHook: "Aspiration & Success",
      suggestedMusicType: "Modern ambient with subtle beats",
    },
    acquisition: {
      toneOfVoice: "Playful & Innovative",
      motivationalHook: "Fear of missing out & Discovery",
      suggestedMusicType: "Energetic beats with tech elements",
    },
    expansion: {
      toneOfVoice: "Reassuring & Trustworthy",
      motivationalHook: "Convenience & Value",
      suggestedMusicType: "Acoustic with warm undertones",
    },
  },
  messageSuggestions: {
    total: [
      {
        property: "The Briefing",
        message: "Join the conversation that shapes tomorrow's decisions. Your insights matter."
      },
      {
        property: "Fitzy & Wippa with Kate Ritchie",
        message: "Where entertainment meets authenticity. Be part of the story that everyone's talking about."
      },
      {
        property: "The Marty Sheargold Show",
        message: "Smart humor for smart people. Don't just listen—be part of the wit."
      }
    ],
    acquisition: [
      {
        property: "The Briefing",
        message: "Stay ahead of the curve. Be the first to know what's shaping our future."
      },
      {
        property: "Fitzy & Wippa with Kate Ritchie",
        message: "Don't miss out on the most talked-about moments. Join the conversation now."
      },
      {
        property: "The Marty Sheargold Show",
        message: "Discover the humor that's making waves. Be part of the next big thing."
      }
    ],
    expansion: [
      {
        property: "The Briefing",
        message: "Trusted insights delivered daily. Your reliable source for what matters most."
      },
      {
        property: "Fitzy & Wippa with Kate Ritchie",
        message: "Your daily dose of entertainment, perfectly crafted for your lifestyle."
      },
      {
        property: "The Marty Sheargold Show",
        message: "Quality humor that fits seamlessly into your day. Worth every moment."
      }
    ],
  },
};



// Brand Audience Insight Module
export interface BrandAudienceInsightData {
  overallAffinity: number; // 0–100
  acquisitionAffinity: number; // 0–100
  expansionAffinity: number; // 0–100
}

export const BRAND_AUDIENCE_INSIGHT_DATA: BrandAudienceInsightData = {
  overallAffinity: 78,
  acquisitionAffinity: 84,
  expansionAffinity: 69,
};

// Brand Audience Affinity (three dimensions with descriptions)
export type AffinityKey = "overall" | "acquisition" | "expansion";

export interface BrandAudienceAffinityDimension {
  key: AffinityKey;
  label: string;
  value: number; // 0–100
  description: string;
}

export const BRAND_AUDIENCE_AFFINITY: BrandAudienceAffinityDimension[] = [
  {
    key: "overall",
    label: "Overall audience affinity",
    value: 78,
    description: "How well the brand aligns with the total listener base",
  },
  {
    key: "acquisition",
    label: "Acquisition affinity",
    value: 84,
    description: "Strength of match with high-potential new customers",
  },
  {
    key: "expansion",
    label: "Expansion affinity",
    value: 69,
    description:
      "Alignment with existing customers for cross-sell or upsell opportunities",
  },
];


