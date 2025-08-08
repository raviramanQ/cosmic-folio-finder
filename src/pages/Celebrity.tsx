import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote, TrendingUp, Heart, Zap } from "lucide-react";

const celebrities = [
  {
    id: 1,
    name: "Rakesh Jhunjhunwala",
    profession: "stock invester",
    zodiac: "Cancer",
    rating: 5,
    testimonial: "AstroStocks AI has completely transformed my investment strategy! The cosmic insights helped me make some of my best investment decisions. I've seen a 40% increase in my portfolio since using their recommendations.",
    stocks: ["RELIANCE", "HDFCBANK", "TCS"],
    image: "https://akm-img-a-in.tosshub.com/indiatoday/images/story/202107/rakeshjhunjhunwala_%281%29_0.jpg?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Amitabh Bachchan",
    profession: "Actor & Entrepreneur",
    zodiac: "Libra",
    rating: 5,
    testimonial: "As someone who believes in the power of cosmic energy, AstroStocks AI has been a game-changer. Their predictions have been incredibly accurate, especially for long-term investments. Highly recommended!",
    stocks: ["ITC", "INFY", "MARUTI"],
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg1vefBXannUL5JuAmPiy1Mu8UwdF5nMB-FzBu7Y_NHGdvDKa4rH2FYRqHPPQTGr_ib8I&usqp=CAU?w=150&h=150&fit=crop&crop=face"
  },
    {
      id: 8,
      name: "PV Sindhu",
      profession: "Olympic Athlete",
      zodiac: "Cancer",
      rating: 4,
      testimonial: "Being an athlete, I value discipline and timing. AstroStocks AI delivers just that in the world of investments. The insights are unique and feel personalized.",
      stocks: ["NIKEIND", "DABUR", "BAJAJ-AUTO"],
      image: "https://images.unsplash.com/photo-1589571894960-20bbe2828d0a?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 9,
      name: "Falguni Nayar",
      profession: "Businesswoman & Founder (Nykaa)",
      zodiac: "Aquarius",
      rating: 5,
      testimonial: "AstroStocks AI understands modern investing and pairs it with ancient knowledge. As a businesswoman, I appreciate the clarity and innovation in their approach.",
      stocks: ["NYKAA", "HUL", "TATA-CONSUMER"],
      image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 10,
      name: "Virat Kohli",
      profession: "Cricketer & Entrepreneur",
      zodiac: "Scorpio",
      rating: 5,
      testimonial: "Consistency and timing are key – in cricket and investing. AstroStocks AI has helped me identify patterns I wouldn't have noticed otherwise. It’s a game-changer!",
      stocks: ["RELIANCE", "HUL", "MARICO"],
      image: "https://cf-img-a-in.tosshub.com/lingo/stak/images/story/202503/67d599cf52b40-rcb-superstar-virat-kohli-in-frame-151625670-16x9.jpg?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 11,
      name: "Chetan Bhagat",
      profession: "Author & Speaker",
      zodiac: "Taurus",
      rating: 4,
      testimonial: "AstroStocks AI brings a narrative to numbers. As a writer, I found their intuitive insights surprisingly logical and well-structured. Definitely worth exploring!",
      stocks: ["INFY", "PVRINOX", "TATACOMM"],
      image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 13,
      name: "Kiran Mazumdar-Shaw",
      profession: "Biotech Entrepreneur",
      zodiac: "Pisces",
      rating: 4,
      testimonial: "Astrology and science may seem like opposites, but AstroStocks AI bridges that beautifully. The predictions often mirror market movements, which is fascinating.",
      stocks: ["BIOCON", "CIPLA", "DRREDDY"],
      image: "https://images.unsplash.com/photo-1573497491208-6b1acb260507?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 15,
      name: "Anand Mahindra",
      profession: "Industrialist & Visionary",
      zodiac: "Taurus",
      rating: 5,
      testimonial: "AstroStocks AI taps into human nature with its cosmic strategy. I admire the innovation and have seen real value in their forecasts over time.",
      stocks: ["M&M", "TATAELXSI", "BHEL"],
      image: "https://www.startupurban.com/wp-content/uploads/2022/01/anand-mahindra.jpg?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 16,
      name: "Nikhil Kamath",
      profession: "Fintech Entrepreneur",
      zodiac: "Aries",
      rating: 5,
      testimonial: "AstroStocks AI brings a refreshing angle to finance. As someone from this space, I was impressed by how accurate and actionable their insights were.",
      stocks: ["ZOMATO", "IEX", "NYKAA"],
      image: "https://www.cheggindia.com/wp-content/uploads/2024/09/Nikhil-Kamath-Net-Worth.png?w=150&h=150&fit=crop&crop=face"
    }
  
  
];

const Celebrity = () => {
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
            <h1 className="text-4xl font-bold text-gray-800">Celebrity Testimonials</h1>
          </div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            See what celebrities are saying about their AstroStocks AI experience
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="astro-card text-center">
            <CardContent className="pt-6">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Star className="h-6 w-6 text-yellow-500" />
                <span className="text-2xl font-bold text-gray-800">4.8/5</span>
              </div>
              <p className="text-gray-600">Average Rating</p>
            </CardContent>
          </Card>
          <Card className="astro-card text-center">
            <CardContent className="pt-6">
              <div className="flex items-center justify-center gap-2 mb-2">
                <TrendingUp className="h-6 w-6 text-green-500" />
                <span className="text-2xl font-bold text-gray-800">35%</span>
              </div>
              <p className="text-gray-600">Average Portfolio Growth</p>
            </CardContent>
          </Card>
          <Card className="astro-card text-center">
            <CardContent className="pt-6">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Heart className="h-6 w-6 text-red-500" />
                <span className="text-2xl font-bold text-gray-800">10K+</span>
              </div>
              <p className="text-gray-600">Happy Users</p>
            </CardContent>
          </Card>
        </div>

        {/* Celebrity Testimonials */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {celebrities.map((celebrity) => (
            <Card key={celebrity.id} className="astro-card h-full">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <img 
                    src={celebrity.image} 
                    alt={celebrity.name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-gray-200"
                  />
                </div>
                <CardTitle className="text-xl font-bold text-gray-800">{celebrity.name}</CardTitle>
                <p className="text-gray-600">{celebrity.profession}</p>
                <div className="flex items-center justify-center gap-2 mt-2">
                  <Badge className="bg-purple-100 text-purple-700">{celebrity.zodiac}</Badge>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-4 w-4 ${i < celebrity.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
                      />
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <Quote className="absolute -top-2 -left-2 h-6 w-6 text-gray-300" />
                  <p className="text-gray-700 italic pl-4">"{celebrity.testimonial}"</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-gray-800">Recommended Stocks:</p>
                  <div className="flex flex-wrap gap-2">
                    {celebrity.stocks.map((stock) => (
                      <Badge key={stock} variant="outline" className="text-xs">
                        {stock}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <Card className="astro-card max-w-2xl mx-auto">
            <CardContent className="pt-8 pb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Join the Stars!</h2>
              <p className="text-gray-600 mb-6">
                Get your personalized stock recommendations based on your cosmic energy, just like these celebrities did.
              </p>
              <a 
                href="/" 
                className="purple-button px-8 py-3 text-lg inline-block"
              >
                Get Your Cosmic Portfolio
              </a>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Celebrity; 