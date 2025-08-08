import React, { useState } from "react";
import { 
  HIGH_VALUE_AUDIENCE_DATA, 
  MARKET_TRENDS_DATA, 
  RECOMMENDED_PROPERTY_DATA, 
  CREATIVE_CONCEPTS_DATA 
} from "@/data/dummyData";

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export default function AIChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hi! I'm your KFCCC brand assistant. I have access to your specific brand data including audience insights, market trends, recommended properties, and creative strategies. Ask me anything about your KFCCC brand performance and I'll provide data-driven insights.",
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputValue);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        isUser: false,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1000);
  };

  const generateAIResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes("audience") || input.includes("segment")) {
      const totalSegments = HIGH_VALUE_AUDIENCE_DATA.total.topSegments;
      const segmentsList = totalSegments.map(s => `${s.segment} (${s.size})`).join(", ");
      return `Based on your KFCCC audience data, I can see strong affinity with: ${segmentsList}. The acquisition audience shows high engagement with Tech Early Adopters (180k), while expansion opportunities exist with Premium Subscribers (95k). Your affluent, educated audience aged 25-54 in NSW and Queensland shows high brand loyalty and quality-driven behavior.`;
    }
    
    if (input.includes("trend") || input.includes("market")) {
      const highlights = MARKET_TRENDS_DATA.categoryHighlights;
      const trendsInfo = highlights.map(h => `${h.title}: ${h.detail}`).join(" ");
      return `Your KFCCC market trends show: ${trendsInfo} Your category trend shows December peak (+20% activity) and April quiet period (-15% category drop). Q2 volatility is perfect for testing new KFCCC messaging while competitors adjust.`;
    }
    
    if (input.includes("creative") || input.includes("tone")) {
      const totalCreative = CREATIVE_CONCEPTS_DATA.creativeHighlights.total;
      return `For your KFCCC brand, I recommend: **Tone of Voice**: ${totalCreative.toneOfVoice}, **Motivational Hook**: ${totalCreative.motivationalHook}, **Music Type**: ${totalCreative.suggestedMusicType}. This aligns with your affluent, success-oriented audience who value quality and innovation.`;
    }
    
    if (input.includes("property") || input.includes("show")) {
      const topProperties = RECOMMENDED_PROPERTY_DATA.items.slice(0, 3);
      const propertyList = topProperties.map(p => `${p.name} (${p.affinity.overall}% overall)`).join(", ");
      return `Your KFCCC top recommended properties are: ${propertyList}. These shows have strong audience alignment with your brand values and high engagement potential for your target demographic.`;
    }
    
    if (input.includes("growth") || input.includes("potential")) {
      return `Your KFCCC Growth Potential Index shows strong acquisition potential (8.3/10) with high-quality audience segments. Expansion opportunities (7.1/10) indicate healthy growth indicators. Market signals are favorable with rising trends, suggesting good timing for KFCCC campaign expansion.`;
    }
    
    if (input.includes("strategy") || input.includes("campaign")) {
      return `Based on your KFCCC data, I recommend: 1) Focus on December for high-impact KFCCC campaigns (+20% activity), 2) Use April for cost-effective brand building (-15% category drop), 3) Test new KFCCC messaging in Q2 volatile period, 4) Target Urban Professionals and Eco-conscious segments, 5) Leverage top 3 recommended properties for maximum KFCCC reach.`;
    }
    
    if (input.includes("brand") || input.includes("kfccc")) {
      return `KFCCC is your premium brand targeting affluent, educated professionals aged 25-54 in NSW and Queensland. Your audience values quality, innovation, and success. They're early adopters, brand loyal, and respond well to empowering, confident messaging. Your brand positioning aligns perfectly with this high-value demographic.`;
    }
    
    return "I can help you analyze your KFCCC brand insights! Try asking about audience segments, market trends, creative strategies, recommended properties, campaign performance, or specific brand positioning. What would you like to know about KFCCC?";
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="h-96 bg-white rounded-lg border border-gray-200">
      {/* Header */}
      <div className="text-white p-4 rounded-t-lg" style={{ backgroundColor: '#4CBFB1' }}>
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <span className="text-sm font-bold" style={{ color: '#4CBFB1' }}>AI</span>
          </div>
          <div>
            <h3 className="font-semibold">LISA AI Assistant</h3>
            <p className="text-xs text-white opacity-90">Ask me anything about your KFCCC data</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto h-64">
        <div className="space-y-3">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isUser ? "justify-end" : "justify-start"}`}
            >
                              <div
                  className={`max-w-xs px-3 py-2 rounded-lg ${
                    message.isUser
                      ? "text-white"
                      : "bg-gray-100 text-gray-800"
                  }`}
                  style={message.isUser ? { backgroundColor: '#4CBFB1' } : {}}
                >
                <p className="text-sm">{message.text}</p>
                <p className="text-xs opacity-70 mt-1">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 text-gray-800 max-w-xs px-3 py-2 rounded-lg">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex space-x-2">
                      <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about your KFCCC data..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:border-transparent"
              style={{ focusRingColor: '#4CBFB1' }}
              disabled={isLoading}
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isLoading}
              className="px-4 py-2 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: '#4CBFB1' }}
            >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
