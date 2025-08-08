import React from 'react';

const AboutUs: React.FC = () => {
  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Cosmic background */}
      <div className="absolute inset-0 bg-[url('/src/assets/cosmic-bg.jpg')] bg-cover bg-center opacity-0 "></div>
      
      {/* Animated stars */}
      <div className="absolute inset-0">
        <div className="stars"></div>
        <div className="stars2"></div>
        <div className="stars3"></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-black-100 mb-6 bg-gradient-to-r from-purple-800 via-yellow-600 to-blue-800 bg-clip-text text-transparent">
               About AstroStocks
            </h1>
            <p className="text-xl text-blue-800">
              Where Ancient Wisdom Meets Modern Finance
            </p>
          </div>

          {/* Mission Section */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-white/20">
            <h2 className="text-3xl font-bold text-black-100 mb-4 flex items-center">
              <span className="text-yellow-400 mr-3">✨</span>
              Our Mission
            </h2>
            <p className="text-black text-lg leading-relaxed">
              At Cosmic Folio Finder, we bridge the mystical world of astrology with the practical realm of modern finance. 
              Our innovative platform combines ancient Vedic wisdom with cutting-edge AI technology to provide personalized 
              investment recommendations that align with your unique astrological profile.
            </p>
          </div>

          {/* What We Do */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-black-100 mb-4 flex items-center">
                <span className="text-blue-400 mr-3">🔮</span>
                Astrological Analysis
              </h3>
              <p className="text-black">
                We analyze your birth details including date, time, and place of birth to create your unique astrological profile. 
                This includes your zodiac sign, planetary positions, and cosmic influences that affect financial decisions.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-black-100 mb-4 flex items-center">
                <span className="text-green-400 mr-3">📈</span>
                AI-Powered Recommendations
              </h3>
              <p className="text-black">
                Our advanced AI system processes your astrological data along with current market trends to generate 
                personalized stock recommendations that align with your cosmic blueprint and investment goals.
              </p>
            </div>
          </div>

          {/* Features */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-white/20">
            <h2 className="text-3xl font-bold text-black-100 mb-6 flex items-center">
              <span className="text-purple-400 mr-3">🌟</span>
              Key Features
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl mb-3">🎯</div>
                <h4 className="text-xl font-semibold text-black-100 mb-2">Personalized Analysis</h4>
                <p className="text-black text-sm">
                  Custom astrological profiles based on your unique birth details
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">🤖</div>
                <h4 className="text-xl font-semibold text-black-100 mb-2">AI Technology</h4>
                <p className="text-black text-sm">
                  Advanced AI algorithms for accurate stock recommendations
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">📊</div>
                <h4 className="text-xl font-semibold text-black-100 mb-2">Market Insights</h4>
                <p className="text-black text-sm">
                  Real-time market data combined with astrological insights
                </p>
              </div>
            </div>
          </div>

          {/* Technology Stack */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-white/20">
            <h2 className="text-3xl font-bold text-black-100 mb-6 flex items-center">
              <span className="text-cyan-400 mr-3">⚡</span>
              Technology Stack
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-xl font-semibold text-black-100 mb-3">Frontend</h4>
                <ul className="text-black space-y-2">
                  <li>• React 18 with TypeScript</li>
                  <li>• Vite for fast development</li>
                  <li>• Tailwind CSS for styling</li>
                  <li>• shadcn/ui components</li>
                </ul>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-black-100 mb-3">AI & Backend</h4>
                <ul className="text-black space-y-2">
                  <li>• OpenAI GPT-4 for recommendations</li>
                  <li>• Vercel for deployment</li>
                  <li>• Real-time API integration</li>
                  <li>• Secure environment variables</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <h2 className="text-3xl font-bold text-black-100 mb-6 flex items-center">
              <span className="text-pink-400 mr-3">💫</span>
              Get Started
            </h2>
            <p className="text-black text-lg mb-6">
              Ready to discover your cosmic investment path? Our platform is designed to be intuitive and accessible, 
              providing you with personalized astrological stock recommendations in minutes.
            </p>
            <div className="text-center">
              <a 
                href="/" 
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-black-100 font-semibold rounded-full hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105"
              >
                <span className="mr-2">🚀</span>
                Start Your Cosmic Journey
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs; 