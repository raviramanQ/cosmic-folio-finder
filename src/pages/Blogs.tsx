import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, User, TrendingUp, Star, Zap } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "How Planetary Transits Affect Stock Market Trends",
    excerpt: "Discover how Jupiter's movement through different zodiac signs influences market sentiment and creates investment opportunities.",
    content: "The ancient wisdom of astrology meets modern finance in this comprehensive guide. When Jupiter, the planet of expansion and growth, transits through fire signs like Aries, Leo, and Sagittarius, we often see increased optimism in the markets. This translates to higher valuations for growth stocks and technology companies. Conversely, when Jupiter moves through earth signs like Taurus, Virgo, and Capricorn, value stocks and stable blue-chip companies tend to perform better...",
    author: "Dr. Astro Finance",
    date: "2024-12-19",
    readTime: "5 min read",
    category: "Market Analysis",
    tags: ["Jupiter", "Transits", "Market Trends"]
  },
  {
    id: 2,
    title: "Saturn's Return: A Time for Conservative Investment Strategies",
    excerpt: "Learn why Saturn's return at age 29 and 58 often coincides with market corrections and how to prepare your portfolio.",
    content: "Saturn, the planet of discipline and structure, takes approximately 29.5 years to complete one orbit around the Sun. When Saturn returns to its natal position in your birth chart, it often brings significant life changes and financial restructuring. During these periods, which typically occur around ages 29 and 58, markets often experience increased volatility. This is the perfect time to review your investment strategy and consider more conservative approaches...",
    author: "Cosmic Portfolio Manager",
    date: "2024-12-18",
    readTime: "7 min read",
    category: "Investment Strategy",
    tags: ["Saturn", "Conservative", "Portfolio"]
  },
  {
    id: 3,
    title: "Venus in Retrograde: Love and Luxury Stocks",
    excerpt: "Explore how Venus retrograde periods affect consumer spending and which sectors to watch for investment opportunities.",
    content: "When Venus, the planet of love, beauty, and money, goes retrograde, it often brings a period of reflection on our values and relationships. In the financial markets, this can manifest as increased focus on luxury goods, beauty products, and relationship-oriented services. During Venus retrograde periods, companies in the cosmetics, jewelry, and dating app sectors often see increased volatility. This presents both risks and opportunities for astute investors...",
    author: "Venus Investment Advisor",
    date: "2024-12-17",
    readTime: "6 min read",
    category: "Sector Analysis",
    tags: ["Venus", "Luxury", "Consumer"]
  },
  {
    id: 4,
    title: "Mercury Retrograde: Communication Stocks and Tech Volatility",
    excerpt: "Understand how Mercury retrograde affects technology stocks and communication companies, plus strategies to navigate the chaos.",
    content: "Mercury retrograde periods are notorious for causing communication breakdowns, technology glitches, and travel delays. In the stock market, this often translates to increased volatility in technology stocks, communication companies, and transportation sectors. However, these periods also present unique opportunities for investors who can identify oversold conditions and temporary market inefficiencies...",
    author: "Tech Astrologer",
    date: "2024-12-16",
    readTime: "8 min read",
    category: "Technology",
    tags: ["Mercury", "Technology", "Communication"]
  },
  {
    id: 5,
    title: "Mars Energy: Aggressive Investment Strategies for Fire Signs",
    excerpt: "Discover how Mars influences aggressive investment strategies and which sectors benefit from increased Mars energy.",
    content: "Mars, the planet of action and aggression, governs our drive and determination. When Mars is strong in the sky or in your birth chart, it's an excellent time for aggressive investment strategies. Fire signs (Aries, Leo, Sagittarius) particularly benefit from Mars energy, often finding success in high-growth stocks, emerging markets, and innovative technologies. This article explores how to harness Mars energy for maximum investment returns...",
    author: "Mars Trading Expert",
    date: "2024-12-15",
    readTime: "6 min read",
    category: "Trading Strategy",
    tags: ["Mars", "Aggressive", "Fire Signs"]
  },
  {
    id: 6,
    title: "Lunar Phases and Market Cycles: A Complete Guide",
    excerpt: "Learn how the Moon's phases correlate with market cycles and how to use lunar energy for better investment timing.",
    content: "The Moon, representing our emotions and intuition, completes its cycle every 29.5 days. This lunar cycle often correlates with market sentiment and short-term price movements. New Moons often bring fresh starts and new investment opportunities, while Full Moons can bring clarity and reveal hidden market truths. Understanding these lunar influences can help you time your investments more effectively...",
    author: "Lunar Market Analyst",
    date: "2024-12-14",
    readTime: "9 min read",
    category: "Market Timing",
    tags: ["Moon", "Cycles", "Timing"]
  }
];

const Blogs = () => {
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
            <h1 className="text-4xl font-bold text-gray-800">AstroStocks Blog</h1>
          </div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Expert insights on astrology, investment strategies, and market analysis
          </p>
        </div>

        {/* Featured Post */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Featured Article</h2>
          <Card className="astro-card">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Badge className="bg-primary text-white">Featured</Badge>
                <Badge className="bg-green-100 text-green-700">{blogPosts[0].category}</Badge>
              </div>
              <CardTitle className="text-2xl font-bold text-gray-800">{blogPosts[0].title}</CardTitle>
              <p className="text-gray-600">{blogPosts[0].excerpt}</p>
              <div className="flex items-center gap-4 text-sm text-gray-500 mt-4">
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  {blogPosts[0].author}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {new Date(blogPosts[0].date).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {blogPosts[0].readTime}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">{blogPosts[0].content}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {blogPosts[0].tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.slice(1).map((post) => (
            <Card key={post.id} className="astro-card h-full">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Badge className="bg-blue-100 text-blue-700">{post.category}</Badge>
                </div>
                <CardTitle className="text-lg font-bold text-gray-800 line-clamp-2">{post.title}</CardTitle>
                <p className="text-gray-600 text-sm line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center gap-4 text-xs text-gray-500 mt-4">
                  <div className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {post.author}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {new Date(post.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readTime}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blogs; 