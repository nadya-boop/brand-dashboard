import React, { useState } from "react";

export default function OverviewCards() {
  const [showTargetingTooltip, setShowTargetingTooltip] = useState(false);
  const [showMarketTooltip, setShowMarketTooltip] = useState(false);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      {/* Targeting Potential Index Card */}
      <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm relative">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Growth Potential Index</h3>
          <div 
            className="cursor-help"
            onMouseEnter={() => setShowTargetingTooltip(true)}
            onMouseLeave={() => setShowTargetingTooltip(false)}
          >
            <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
        
        <div className="space-y-4">
          {/* Acquisition */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Acquisition</span>
              <span className="text-sm font-semibold text-gray-900">8.3 / 10</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="h-2 rounded-full transition-all duration-300" 
                style={{ width: '83%', backgroundColor: '#4CBFB1' }}
              ></div>
            </div>
          </div>
          
          {/* Expansion */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Expansion</span>
              <span className="text-sm font-semibold text-gray-900">7.1 / 10</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="h-2 rounded-full transition-all duration-300" 
                style={{ width: '71%', backgroundColor: '#FEC260' }}
              ></div>
            </div>
          </div>
        </div>
        
        {/* Tooltip for Targeting Potential Index */}
        {showTargetingTooltip && (
          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg shadow-lg z-10 max-w-xs">
            <div className="text-center">
              Strong acquisition potential with high-quality audience segments. Expansion opportunities show healthy growth indicators.
            </div>
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
          </div>
        )}
      </div>

      {/* Market Signal Card */}
      <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm relative">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Market Signal</h3>
          <div 
            className="cursor-help"
            onMouseEnter={() => setShowMarketTooltip(true)}
            onMouseLeave={() => setShowMarketTooltip(false)}
          >
            <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
        
        <div className="space-y-4">
          {/* Trend Indicator */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">Trend</span>
            <span className="text-sm font-semibold text-green-600">Rising</span>
          </div>
          
          {/* Market Score */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Market Strength</span>
              <span className="text-sm font-semibold text-gray-900">8.7 / 10</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="h-2 rounded-full transition-all duration-300" 
                style={{ width: '87%', backgroundColor: '#4CBFB1' }}
              ></div>
            </div>
          </div>
        </div>
        
        {/* Tooltip for Market Signal */}
        {showMarketTooltip && (
          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg shadow-lg z-10 max-w-xs">
            <div className="text-center">
              Market conditions are favorable with rising trends and strong audience engagement signals.
            </div>
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
          </div>
        )}
      </div>
    </div>
  );
}
