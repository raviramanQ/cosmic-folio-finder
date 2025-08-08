import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, TrendingUp, Heart, Zap } from "lucide-react";

const zodiacSigns = [
  { name: "Aries", symbol: "♈", element: "Fire", dates: "Mar 21 - Apr 19" },
  { name: "Taurus", symbol: "♉", element: "Earth", dates: "Apr 20 - May 20" },
  { name: "Gemini", symbol: "♊", element: "Air", dates: "May 21 - Jun 20" },
  { name: "Cancer", symbol: "♋", element: "Water", dates: "Jun 21 - Jul 22" },
  { name: "Leo", symbol: "♌", element: "Fire", dates: "Jul 23 - Aug 22" },
  { name: "Virgo", symbol: "♍", element: "Earth", dates: "Aug 23 - Sep 22" },
  { name: "Libra", symbol: "♎", element: "Air", dates: "Sep 23 - Oct 22" },
  { name: "Scorpio", symbol: "♏", element: "Water", dates: "Oct 23 - Nov 21" },
  { name: "Sagittarius", symbol: "♐", element: "Fire", dates: "Nov 22 - Dec 21" },
  { name: "Capricorn", symbol: "♑", element: "Earth", dates: "Dec 22 - Jan 19" },
  { name: "Aquarius", symbol: "♒", element: "Air", dates: "Jan 20 - Feb 18" },
  { name: "Pisces", symbol: "♓", element: "Water", dates: "Feb 19 - Mar 20" }
];

const getHoroscopeContent = (sign: string) => {
  const horoscopes = {
    "Aries": {
      general: "Your fiery energy is at its peak today. Take bold steps in your investments.",
      love: "Passion runs high - perfect time for new relationships.",
      career: "Leadership opportunities await. Trust your instincts.",
      finance: "Consider tech stocks - your innovative spirit aligns well."
    },
    "Taurus": {
      general: "Stability is your strength. Focus on long-term investments.",
      love: "Deep connections form with patience and understanding.",
      career: "Your practical approach brings steady progress.",
      finance: "Real estate and stable blue-chip stocks favor you."
    },
    "Gemini": {
      general: "Communication is key today. Network for investment opportunities.",
      love: "Intellectual connections spark romance.",
      career: "Versatility opens new doors in your profession.",
      finance: "Diversify your portfolio - your adaptability is an asset."
    },
    "Cancer": {
      general: "Intuition guides your decisions. Trust your gut feelings.",
      love: "Emotional bonds deepen with family and close friends.",
      career: "Your nurturing nature creates strong team bonds.",
      finance: "Healthcare and family-oriented stocks show promise."
    },
    "Leo": {
      general: "Your charisma attracts success. Shine in all endeavors.",
      love: "Romance flourishes with confidence and warmth.",
      career: "Leadership roles come naturally to you.",
      finance: "Luxury brands and entertainment stocks align with your energy."
    },
    "Virgo": {
      general: "Attention to detail brings rewards. Analyze before investing.",
      love: "Practical love grows through shared goals.",
      career: "Your precision and organization are highly valued.",
      finance: "Research-driven investments in technology and healthcare."
    },
    "Libra": {
      general: "Balance is your mantra. Seek harmony in all decisions.",
      love: "Partnerships flourish with fairness and compromise.",
      career: "Diplomacy opens doors in professional relationships.",
      finance: "Balanced portfolios with equal weight distribution."
    },
    "Scorpio": {
      general: "Your intensity reveals hidden opportunities. Dig deep.",
      love: "Transformative relationships bring profound growth.",
      career: "Your strategic thinking uncovers hidden potentials.",
      finance: "Research-intensive stocks and emerging markets."
    },
    "Sagittarius": {
      general: "Adventure calls! Explore new investment territories.",
      love: "Freedom and honesty strengthen relationships.",
      career: "Your optimism attracts international opportunities.",
      finance: "International markets and travel-related stocks."
    },
    "Capricorn": {
      general: "Discipline brings long-term success. Stay the course.",
      love: "Commitment and loyalty build lasting bonds.",
      career: "Your ambition and reliability earn respect.",
      finance: "Conservative investments with steady growth potential."
    },
    "Aquarius": {
      general: "Innovation drives your success. Embrace new technologies.",
      love: "Intellectual and humanitarian connections thrive.",
      career: "Your unique perspective creates breakthrough solutions.",
      finance: "Futuristic stocks in AI, renewable energy, and tech."
    },
    "Pisces": {
      general: "Creativity flows freely. Trust your artistic instincts.",
      love: "Spiritual connections deepen romantic bonds.",
      career: "Your empathy and intuition guide career choices.",
      finance: "Creative industries and spiritual wellness stocks."
    }
  };
  
  return horoscopes[sign as keyof typeof horoscopes] || horoscopes["Aries"];
};

const Horoscope = () => {
  const [selectedSign, setSelectedSign] = useState("Aries");

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="header-bg border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <h1 className="text-xl font-bold text-gray-800">AstroStocks AI</h1>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-gray-600">
              <a href="/" className="hover:text-primary transition-colors">Home</a>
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

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="yellow-accent"></div>
            <h1 className="text-4xl font-bold text-gray-800">Daily Horoscope</h1>
          </div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover your daily cosmic guidance and how it influences your investment decisions
          </p>
        </div>

        {/* Zodiac Selection */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">Choose Your Sign</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 max-w-4xl mx-auto">
            {zodiacSigns.map((sign) => (
              <button
                key={sign.name}
                onClick={() => setSelectedSign(sign.name)}
                className={`astro-card p-4 text-center transition-all ${
                  selectedSign === sign.name ? 'ring-2 ring-primary' : ''
                }`}
              >
                <div className="text-2xl mb-2">{sign.symbol}</div>
                <div className="font-semibold text-sm">{sign.name}</div>
                <div className="text-xs text-gray-500">{sign.dates}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Horoscope Content */}
        {selectedSign && (
          <div className="max-w-4xl mx-auto">
            <Card className="astro-card">
              <CardHeader className="text-center">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <span className="text-4xl">{zodiacSigns.find(s => s.name === selectedSign)?.symbol}</span>
                  <div>
                    <CardTitle className="text-3xl font-bold text-gray-800">{selectedSign}</CardTitle>
                    <p className="text-gray-600">{zodiacSigns.find(s => s.name === selectedSign)?.element} • {zodiacSigns.find(s => s.name === selectedSign)?.dates}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-yellow-500" />
                      <h3 className="text-lg font-semibold text-gray-800">General</h3>
                    </div>
                    <p className="text-gray-700">{getHoroscopeContent(selectedSign).general}</p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Heart className="h-5 w-5 text-red-500" />
                      <h3 className="text-lg font-semibold text-gray-800">Love</h3>
                    </div>
                    <p className="text-gray-700">{getHoroscopeContent(selectedSign).love}</p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-green-500" />
                      <h3 className="text-lg font-semibold text-gray-800">Career</h3>
                    </div>
                    <p className="text-gray-700">{getHoroscopeContent(selectedSign).career}</p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-blue-500" />
                      <h3 className="text-lg font-semibold text-gray-800">Finance</h3>
                    </div>
                    <p className="text-gray-700">{getHoroscopeContent(selectedSign).finance}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Horoscope; 