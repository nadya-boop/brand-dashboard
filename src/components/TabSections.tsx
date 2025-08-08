import React, { useState } from "react";
import {
  CREATIVE_CONCEPTS_DATA,
  HIGH_VALUE_AUDIENCE_DATA,
  MARKET_TRENDS_DATA,
  RECOMMENDED_INVENTORY_DATA,
  RECOMMENDED_PROPERTY_DATA,
  AudienceType,
  TabKey,
} from "@/data/dummyData";
import AIChatBot from "@/components/AIChatBot";
import ProgressBar from "@/components/ProgressBar";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="py-6">
      <h3 className="text-sm font-semibold text-gray-900 tracking-wide">{title}</h3>
      <div className="mt-3 border-t border-gray-200" />
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

export default function TabSections({ activeTab }: { activeTab: TabKey }) {
  if (activeTab === "high-value-audience") {
    const [selectedAudienceType, setSelectedAudienceType] = useState<AudienceType>("total");
    
    const audienceData = HIGH_VALUE_AUDIENCE_DATA[selectedAudienceType];
    
    return (
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900">High-Value Audience</h2>
        <div className="border-b border-gray-200" />
        
        {/* Audience Type Selector */}
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setSelectedAudienceType("total")}
            className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
              selectedAudienceType === "total"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Total
          </button>
          <button
            onClick={() => setSelectedAudienceType("acquisition")}
            className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
              selectedAudienceType === "acquisition"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Acquisition
          </button>
          <button
            onClick={() => setSelectedAudienceType("expansion")}
            className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
              selectedAudienceType === "expansion"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Expansion
          </button>
        </div>
        
        <Section title="Top Segments">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-gray-600">
                  <th className="py-2 pr-4 font-medium">Segment</th>
                  <th className="py-2 pr-4 font-medium">Size</th>
                  <th className="py-2 pr-4 font-medium">Affinity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {audienceData.topSegments.map((row) => (
                  <tr key={row.segment} className="text-gray-800">
                    <td className="py-2 pr-4">{row.segment}</td>
                    <td className="py-2 pr-4">{row.size}</td>
                    <td className="py-2 pr-4">{row.affinity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
        <Section title="Insights">
          <div className="space-y-4">
            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">KEY TAGS</h4>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Affluent</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Educated</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Professionals</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Urban</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">High Income</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Early Adopters</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Quality-Driven</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Brand Loyal</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Self-Improvement</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Innovation-Seeking</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Culturally Aware</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Active Lifestyle</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Fine Dining</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Travel</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Wellness</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Success-Oriented</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Emotionally Intelligent</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Confident</span>
              </div>
            </div>
            <div className="rounded-lg border border-gray-200 bg-white p-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-semibold text-gray-900">AUDIENCE PROFILE</h4>
                <button
                  onClick={() => {
                    const content = `AUDIENCE PROFILE

This audience consists of affluent, educated, and aspirational individuals aged 25 to 54, living in urban and elite suburban areas of New South Wales and Queensland. They are typically professionals, managers, business owners, or senior decision-makers with a household income well above the national average. Most live in freestanding houses in capital cities or major metropolitan centres and enjoy a stable, upwardly mobile lifestyle.

They value success, self-improvement, and staying ahead—both personally and professionally. Their purchase behaviour is driven by quality, innovation, exclusivity, and brand trust. Many see themselves as early adopters of technology and are comfortable researching and testing new solutions. They have high expectations for design, performance, and customer experience.

This audience is well-informed and culturally aware. They read industry news, listen to podcasts, and engage with thoughtful content that reflects their aspirations. They respond well to communications that are insightful, well-structured, and aligned with their lifestyle goals. Emotional motivators include recognition, control, personal growth, and family wellbeing. Practical motivators include convenience, long-term value, and high-performance outcomes.

They typically lead active lives—investing in fitness, travel, property, education, and wellness. Leisure time may include fine dining, the arts, weekend getaways, and curated digital experiences. While they're brand loyal, they will switch if values like sustainability, innovation, or service are unmet.

Messaging tone should be smart, emotionally intelligent, and confident. Avoid gimmicks, over-promises, or mass-market positioning. Use language that acknowledges their success, independence, and evolving needs.`;
                    
                    const blob = new Blob([content], { type: 'text/plain' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = 'audience-profile.txt';
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);
                  }}
                  className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                >
                  <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download
                </button>
              </div>
              <div className="text-sm text-gray-700 space-y-3">
                <p>
                  This audience consists of affluent, educated, and aspirational individuals aged 25 to 54, living in urban and elite suburban areas of New South Wales and Queensland. They are typically professionals, managers, business owners, or senior decision-makers with a household income well above the national average. Most live in freestanding houses in capital cities or major metropolitan centres and enjoy a stable, upwardly mobile lifestyle.
                </p>
                <p>
                  They value success, self-improvement, and staying ahead—both personally and professionally. Their purchase behaviour is driven by quality, innovation, exclusivity, and brand trust. Many see themselves as early adopters of technology and are comfortable researching and testing new solutions. They have high expectations for design, performance, and customer experience.
                </p>
                <p>
                  This audience is well-informed and culturally aware. They read industry news, listen to podcasts, and engage with thoughtful content that reflects their aspirations. They respond well to communications that are insightful, well-structured, and aligned with their lifestyle goals. Emotional motivators include recognition, control, personal growth, and family wellbeing. Practical motivators include convenience, long-term value, and high-performance outcomes.
                </p>
                <p>
                  They typically lead active lives—investing in fitness, travel, property, education, and wellness. Leisure time may include fine dining, the arts, weekend getaways, and curated digital experiences. While they're brand loyal, they will switch if values like sustainability, innovation, or service are unmet.
                </p>
                <p>
                  Messaging tone should be smart, emotionally intelligent, and confident. Avoid gimmicks, over-promises, or mass-market positioning. Use language that acknowledges their success, independence, and evolving needs.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {audienceData.insights.map((text, idx) => (
                <div key={idx} className="rounded-lg border border-gray-200 bg-white p-4 text-sm text-gray-700">
                  {text}
                </div>
              ))}
            </div>
          </div>
        </Section>
      </div>
    );
  }

  if (activeTab === "market-trends") {
    return (
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900">Market Trends</h2>
        <div className="border-b border-gray-200" />
        <Section title="Category Trend">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {MARKET_TRENDS_DATA.categoryTrend.map((p) => (
              <div key={p.label} className="flex flex-col items-center gap-2">
                <div className="w-8 h-24 bg-gray-200 flex items-end">
                  <div
                    className="w-8 bg-gray-800"
                    style={{ height: `${Math.min(100, p.value * 25)}%` }}
                  />
                </div>
                <div className="text-xs text-gray-600">{p.label}</div>
                <div className="text-xs text-gray-500 text-center">
                  <div className={`${p.momPercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {p.momPercent >= 0 ? '+' : ''}{p.momPercent}% MoM
                  </div>
                  <div className={`${p.yoyPercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {p.yoyPercent >= 0 ? '+' : ''}{p.yoyPercent}% YoY
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>
        <Section title="Highlights">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {MARKET_TRENDS_DATA.categoryHighlights.map((h) => (
              <div key={h.title} className="rounded-lg border border-gray-200 bg-white p-4">
                <div className="text-sm font-medium text-gray-800">{h.title}</div>
                <div className="text-sm text-gray-700 mt-1">{h.detail}</div>
              </div>
            ))}
          </div>
        </Section>
      </div>
    );
  }

  // removed recommended-inventory tab

  if (activeTab === "recommended-property") {
    return (
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900">Recommended Property</h2>
        <div className="border-b border-gray-200" />
        <Section title="Shows with Affinity Metrics">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {RECOMMENDED_PROPERTY_DATA.items.map((property) => (
              <div key={property.name} className="rounded-lg border border-gray-200 bg-white p-4">
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">{property.name}</h4>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">Overall Affinity</span>
                    <span className="text-sm font-medium text-gray-900">{property.affinity.overall}%</span>
                  </div>
                  <ProgressBar
                    label=""
                    value={property.affinity.overall}
                    explanation=""
                  />
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">Acquisition Affinity</span>
                    <span className="text-sm font-medium text-gray-900">{property.affinity.acquisition}%</span>
                  </div>
                  <ProgressBar
                    label=""
                    value={property.affinity.acquisition}
                    explanation=""
                  />
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">Expansion Affinity</span>
                    <span className="text-sm font-medium text-gray-900">{property.affinity.expansion}%</span>
                  </div>
                  <ProgressBar
                    label=""
                    value={property.affinity.expansion}
                    explanation=""
                  />
                </div>
              </div>
            ))}
          </div>
        </Section>
      </div>
    );
  }

  if (activeTab === "creative-concepts") {
    const [selectedCreativeAudienceType, setSelectedCreativeAudienceType] = useState<AudienceType>("total");
    
    const creativeData = CREATIVE_CONCEPTS_DATA.creativeHighlights[selectedCreativeAudienceType];
    const messageData = CREATIVE_CONCEPTS_DATA.messageSuggestions[selectedCreativeAudienceType];
    
    return (
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900">Creative Concepts</h2>
        <div className="border-b border-gray-200" />
        
        {/* Audience Type Selector */}
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setSelectedCreativeAudienceType("total")}
            className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
              selectedCreativeAudienceType === "total"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Total Audience
          </button>
          <button
            onClick={() => setSelectedCreativeAudienceType("acquisition")}
            className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
              selectedCreativeAudienceType === "acquisition"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Acquisition
          </button>
          <button
            onClick={() => setSelectedCreativeAudienceType("expansion")}
            className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
              selectedCreativeAudienceType === "expansion"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Expansion
          </button>
        </div>
        
        <Section title="Creative Highlights">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Tone of Voice</h4>
              <p className="text-sm text-gray-700">{creativeData.toneOfVoice}</p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Motivational Hook</h4>
              <p className="text-sm text-gray-700">{creativeData.motivationalHook}</p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Suggested Music Type</h4>
              <p className="text-sm text-gray-700">{creativeData.suggestedMusicType}</p>
            </div>
          </div>
        </Section>
        
        <Section title="Top 3 Recommended Properties – Creative Message Suggestions">
          <div className="space-y-4">
            {messageData.map((suggestion, idx) => (
              <div key={idx} className="rounded-lg border border-gray-200 bg-white p-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-2">{suggestion.property}</h4>
                <p className="text-sm text-gray-700">{suggestion.message}</p>
              </div>
            ))}
          </div>
        </Section>
        
        <Section title="Concept Cards">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {CREATIVE_CONCEPTS_DATA.concepts.map((c) => (
              <div key={c.concept} className="rounded-lg border border-gray-200 bg-white p-4">
                <div className="text-sm font-medium text-gray-800">{c.concept}</div>
                <div className="text-sm text-gray-700 mt-1">{c.description}</div>
              </div>
            ))}
          </div>
        </Section>
        <Section title="Testing Plan">
          <ol className="list-decimal list-inside text-sm text-gray-700 space-y-1">
            {CREATIVE_CONCEPTS_DATA.testingPlan.map((t, idx) => (
              <li key={idx}>{t}</li>
            ))}
          </ol>
        </Section>
      </div>
    );
  }

  if (activeTab === "ai-assistant") {
    return (
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900">AI Assistant</h2>
        <div className="border-b border-gray-200" />
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <AIChatBot />
        </div>
      </div>
    );
  }
}


