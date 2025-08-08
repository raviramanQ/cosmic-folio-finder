import { useState } from "react";
import { BirthDetailsForm } from "@/components/BirthDetailsForm";
import { StockCard } from "@/components/StockCard";
import { fetchAstroStocksFromAI } from "@/services/astroLogic";
import { fetchStockPrices, StockData } from "@/services/stockApi";
import { TrendingUp, CheckCircle } from "lucide-react";
import { useRef } from "react";
import AboutUss  from "@/pages/ContentHome";

interface BirthDetails {
  dateOfBirth: string;
  timeOfBirth: string;
  placeOfBirth: string;
  investmentType: "short-term" | "long-term";
  investmentAmount: string;
}

interface AIStock {
  symbol: string;
  name: string;
  reason: string;
}

const Index = () => {
  const [stockRecommendations, setStockRecommendations] = useState<(StockData & { reason?: string })[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const userNameRef = useRef<string>("");

  const handleFormSubmit = async (birthDetails: BirthDetails) => {
    setIsLoading(true);
    setHasSubmitted(true);
    setError(null);
    // Try to extract name from form (if you add it to formData, update here)
    userNameRef.current = (document.getElementById("name") as HTMLInputElement)?.value || "Investor";
    try {
      // Fetch AI-powered stock recommendations
      const aiStocks: AIStock[] = await fetchAstroStocksFromAI(birthDetails);
      const symbols = aiStocks.map(s => s.symbol);
      // Fetch real-time stock prices
      const stockPrices = await fetchStockPrices(symbols);
      // Combine AI recommendations with stock data
      const confidenceLevels = [97, 91, 87, 82, 75];

      const finalRecommendations = aiStocks.map((ai, index) => ({
        symbol: ai.symbol,
        name: ai.name,
        price: stockPrices[ai.symbol]?.price || 0,
        change: stockPrices[ai.symbol]?.change || 0,
        changePercent: stockPrices[ai.symbol]?.changePercent || 0,
        recommendation: birthDetails.investmentType,
        astroTag: ai.reason,
        confidence: confidenceLevels[index] || 60, // fallback if more than 5 items
        reason: ai.reason,
      }));

      setStockRecommendations(finalRecommendations);
    } catch (err: any) {
      setError("Failed to fetch AI stock recommendations. Please try again.");
      setStockRecommendations([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="header-bg border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">AS</span>
              </div>
              <h1 className="text-xl font-bold text-gray-800">AstroStocks</h1>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-gray-600">
              <a href="/horoscope" className="hover:text-primary transition-colors">Horoscope</a>
              <a href="/blogs" className="hover:text-primary transition-colors">Blogs</a>
              <a href="/celebrity" className="hover:text-primary transition-colors">Celebrity</a>
            </nav>
            <div className="flex items-center gap-4">
              <select className="bg-white border border-gray-300 rounded px-3 py-1 text-sm">
                <option>English</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-black-100 mb-6 bg-gradient-to-r from-purple-800 via-yellow-600 to-blue-800 bg-clip-text text-transparent">
             AstroStocks
            </h1>
          </div>

      <div className="container mx-auto px-4 py-8">
        {!hasSubmitted ? (
          <>
            {/* Report Description Section */}
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="yellow-accent"></div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center">
                Unlock Your 2025 AstroStock Blueprint
              </h2>
              </div>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed text-center mt-4">
              Step into the new year with divine clarity. Using the ancient wisdom of Vedic astrology, 
              we decode Saturn’s karmic energies in Pisces and Jupiter’s financial blessings in Gemini 
              to craft a personalized stock roadmap just for you. Align your investments with the cosmos 
              — and let the stars guide your wealth journey.
            </p>
            </div>

            {/* Main Form Section */}
            <div className="max-w-6xl mx-auto">
              <div className="flex items-center justify-center gap-3 mb-8">
                <div className="yellow-accent"></div>
                <h3 className="text-2xl font-bold text-gray-800">
                  Get Your 2025 Stock Report
                </h3>
              </div>
              
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Form */}
                <div className="astro-card p-8">
                  <BirthDetailsForm onSubmit={handleFormSubmit} isLoading={isLoading} />
                </div>

                {/* Illustration */}
                <div className="flex justify-center lg:justify-end items-center">
                  <div className="relative">
                    <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-indigo-300 shadow-2xl bg-gradient-to-br from-indigo-50 to-purple-50">
                      <img 
                        src="https://i.pinimg.com/originals/7c/f1/b2/7cf1b20bfe5f1e70dcf1dad004a9b73b.gif" 
                        alt="AstroStock Report" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    {/* Stock Trending Up Icons */}
                    <div className="absolute -top-6 -left-6 bg-green-600 text-white p-2 rounded-full shadow-lg animate-pulse">
                      <TrendingUp className="h-10 w-10" />
                    </div>
                    <div className="absolute -top-4 -right-8 bg-blue-500 text-white p-2 rounded-full shadow-lg animate-bounce">
                      <TrendingUp className="h-10 w-10" />
                    </div>
                    <div className="absolute -bottom-6 -right-4 bg-purple-500 text-white p-2 rounded-full shadow-lg animate-pulse">
                      <TrendingUp className="h-6 w-6" />
                    </div>
                    
                    {/* Stock Symbols */}
                   <div className="absolute -left-16 top-1/4 bg-white p-2 rounded-lg shadow-lg border border-gray-200">
                    <div className="text-xs font-bold text-green-700">INFY</div>
                    <div className="text-xs text-green-500">▲ +2.4%</div>
                  </div>

                  <div className="absolute -right-20 top-1/3 bg-white p-2 rounded-lg shadow-lg border border-gray-200">
                    <div className="text-xs font-bold text-green-600">PAYTM</div>
                    <div className="text-xs text-green-500">▲ +1.6%</div>
                  </div>

                  <div className="absolute -bottom-8 -left-12 bg-white p-2 rounded-lg shadow-lg border border-gray-200">
                    <div className="text-xs font-bold text-green-700">ADANI ENT</div>
                    <div className="text-xs text-green-500">▲ +3.1%</div>
                  </div>

                    
                    {/* Decorative elements */}
                    <div className="absolute top-1/2 -right-8 w-4 h-4 bg-secondary rounded-full shadow-lg"></div>
                    
                    {/* Connection Lines (CSS-based) */}
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute top-1/4 left-0 w-16 h-0.5 bg-gradient-to-r from-green-400 to-transparent"></div>
                      <div className="absolute top-1/3 right-0 w-16 h-0.5 bg-gradient-to-l from-blue-400 to-transparent"></div>
                      <div className="absolute bottom-1/4 left-0 w-12 h-0.5 bg-gradient-to-r from-purple-400 to-transparent"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <AboutUss />

            {/* Benefits Section */}
            <footer className="bg-gray-100 text-gray-800 mt-16 border-t border-gray-200">
  <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
    {/* Column 1 - Branding */}
    <div>
      <h3 className="text-xl font-bold text-indigo-600 mb-2">AstroStocks AI</h3>
      <p className="text-gray-600">Blending astrology and market intelligence to guide your financial journey.</p>
    </div>

    {/* Column 2 - Quick Links */}
    <div>
      <h4 className="text-md font-semibold mb-2">Quick Links</h4>
      <ul className="space-y-1">
        <li><a href="/horoscope" className="hover:text-indigo-600">Horoscope</a></li>
        <li><a href="/about" className="hover:text-indigo-600 transition">🔍 About Us</a></li>

      
      </ul>
    </div>

    {/* Column 3 - Stay Connected */}
    <div>
      <h4 className="text-md font-semibold mb-2">Contact Us</h4>
      <p className="text-gray-600 mb-2">Get updates and insights directly to your inbox.</p>
      <form className="flex">
        <input
          type="email"
          placeholder="Your email"
          className="w-full px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white px-4 py-2 rounded-r-md hover:bg-indigo-700 transition"
        >
          Subscribe
        </button>
      </form>
    </div>
  </div>

 
</footer>
 
          </>
        ) : (
          <div className="space-y-8">
            {/* Back to form button */}
            <div className="text-center">
              <button
                onClick={() => {
                  setHasSubmitted(false);
                  setStockRecommendations([]);
                  setError(null);
                }}
                className="purple-button px-6 py-3"
              >
                Get New Stock Reading
              </button>
            </div>

            {/* Loading State */}
            {isLoading && (
              <div className="astro-card p-12 text-center">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-gray-800">Analyzing Your Cosmic Portfolio</h3>
                    <p className="text-gray-600">Aligning your celestial energies with market forces...</p>
                  </div>
                </div>
              </div>
            )}

            {/* Error State */}
            {error && (
              <div className="astro-card p-6 text-center">
                <p className="form-error">{error}</p>
              </div>
            )}

            {/* Results */}
            {stockRecommendations.length > 0 && (
              <>
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Your Cosmic Portfolio</h2>
                  <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
                Hello {userNameRef.current}! The celestial patterns unfolding this year — with Jupiter radiating stability in Taurus and Mars sparking innovation in Gemini — 
                indicate a powerful window for strategic investments. Your planetary chart highlights <strong>education, technology, healthcare, and energy</strong> 
                as sectors poised for growth and long-term prosperity. These alignments suggest a blend of steady returns and transformative opportunities, 
                guiding you toward ventures that resonate with both logic and intuition. Trust in the rhythm of the cosmos, align your actions with these favorable energies, 
                and let 2025 become the year your wealth journey truly accelerates.
              </p>

                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  {stockRecommendations.map((stock, index) => (
    <div
      key={`${stock.symbol}-${index}`}
      className="bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-between hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
    >
      <StockCard stock={stock} reason={stock.reason} />
    </div>
  ))}
</div>

              </>
            )}

            <footer className="bg-gray-50 text-gray-800 mt-16 border-t border-gray-200 shadow-inner">
  <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">

    {/* Column 1 - Branding */}
    <div>
      <h3 className="text-2xl font-bold text-indigo-600 mb-3">AstroStocks AI</h3>
      <p className="text-gray-600">
        🌌 Blending <span className="font-medium">Vedic wisdom</span> and market intelligence to guide your <span className="font-medium">financial journey</span> with clarity and confidence.
      </p>
    </div>

    {/* Column 2 - Navigation Links */}
    <div>
      <h4 className="text-md font-semibold text-indigo-500 mb-3">Explore</h4>
      <ul className="space-y-2 text-gray-700">
        <li><a href="/horoscope" className="hover:text-indigo-600 transition">🪐 Daily Horoscope</a></li>
        <li><a href="/about" className="hover:text-indigo-600 transition">🔍 About Us</a></li>
      </ul>
    </div>

    {/* Column 3 - Mantra & Affirmation */}
    <div>
      <h4 className="text-md font-semibold text-indigo-500 mb-3">🧘 Daily Mantra</h4>
      <p className="italic text-gray-600 mb-3">
        “Om Shreem Hreem Kleem Shreem Kleem Vitteshvaraya Namah”
      </p>
      <p className="text-xs text-gray-500">✨ Chant this mantra for prosperity & clarity before making investment decisions.</p>
    </div>

  </div>

</footer>

            
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;