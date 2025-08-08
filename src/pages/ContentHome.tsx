import React from 'react';

const AboutUss: React.FC = () => {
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
        <div className="max-w-5xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-12">
           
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
            At astroStocks, we bridge the mystical world of astrology with the practical realm of modern finance. 
            Our mission is to empower individuals to make smarter, more confident investment decisions by aligning their
            financial strategies with the wisdom of the stars.  

            We believe that every investor has a unique cosmic blueprint that influences their decision-making style, 
            risk tolerance, and long-term goals. By combining ancient Vedic astrology with the precision of modern AI, 
            we transform these cosmic patterns into actionable financial insights.  

            Beyond just predicting trends, our goal is to help people cultivate financial discipline, embrace long-term 
            thinking, and invest in sectors that naturally resonate with their planetary strengths. In doing so, we 
            not only aim to maximize returns but also ensure that every investment feels aligned with who you truly are.  

            Ultimately, our mission is to create a world where technology and tradition work hand-in-hand — guiding you 
            toward financial growth, stability, and a future that’s written in both the markets and the stars.
            </p>

          </div>

          {/* Our Story / Timeline */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-white/20">
            <h2 className="text-3xl font-bold text-black-100 mb-6 flex items-center">
              <span className="text-orange-400 mr-3">📜</span>
              Our Journey
            </h2>
            <div className="space-y-6">
              {[
                { year: '5 Aug ', text: 'Idea was born to merge astrology & finance.' },
                { year: '6 Aug ', text: 'Built our AI-powered astrological engine.' },
                { year: '7 Aug ', text: 'Launched AstroStocks to the public.' },
              ].map((item, index) => (
                <div key={index} className="flex items-start">
                  <div className="text-xl font-bold text-purple-600 w-20">{item.year}</div>
                  <p className="text-black">{item.text}</p>
                </div>
              ))}
            </div>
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

          {/* How It Works */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-white/20">
            <h2 className="text-3xl font-bold text-black-100 mb-6 flex items-center">
              <span className="text-teal-400 mr-3">⚙️</span>
              How It Works
            </h2>
            <div className="grid md:grid-cols-4 gap-6 text-center">
              {[
                { icon: '📅', title: 'Enter Birth Details', text: 'Provide your date, time, and place of birth.' },
                { icon: '🔍', title: 'Astro Analysis', text: 'We map your planets & financial influences.' },
                { icon: '🤖', title: 'AI Processing', text: 'Our AI merges astrology with market trends.' },
                { icon: '🚀', title: 'Get Insights', text: 'Receive your personalized stock recommendations.' },
              ].map((step, index) => (
                <div key={index}>
                  <div className="text-4xl mb-3">{step.icon}</div>
                  <h4 className="text-xl font-semibold text-black-100 mb-1">{step.title}</h4>
                  <p className="text-black text-sm">{step.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Team Section */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-white/20">
            <h2 className="text-3xl font-bold text-black-100 mb-6 flex items-center">
              <span className="text-indigo-400 mr-3">👥</span>
              Meet the Team
            </h2>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              {[
                { name: 'Ravi Raman', role: 'Founder & Visionary', fact: 'Merges ancient wisdom with AI' },
                { name: 'OpenAI', role: 'Lead Astrologer', fact: 'Reads charts faster than you check stocks' },
                { name: 'Vicky', role: 'Data Scientist', fact: 'Loves crunching cosmic + financial data' },
              ].map((member, index) => (
                <div key={index} className="p-4 bg-white/20 rounded-xl">
                  <div className="text-5xl mb-3">🪐</div>
                  <h4 className="text-xl font-bold text-black-100">{member.name}</h4>
                  <p className="text-black">{member.role}</p>
                  <p className="text-sm text-gray-700 mt-1 italic">"{member.fact}"</p>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-white/20">
            <h2 className="text-3xl font-bold text-black-100 mb-6 flex items-center">
              <span className="text-yellow-300 mr-3">💬</span>
              Testimonials
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { quote: 'AstroStocks helped me invest smarter and avoid risky stocks. Amazing accuracy!', name: 'Ankit, Mumbai' },
                { quote: 'I love how my portfolio aligns with my stars now.', name: 'Sneha, Delhi' },
              ].map((review, index) => (
                <div key={index} className="p-4 bg-white/20 rounded-xl">
                  <p className="text-black italic mb-2">"{review.quote}"</p>
                  <p className="text-sm text-gray-700">- {review.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-white/20">
            <h2 className="text-3xl font-bold text-black-100 mb-6 flex items-center">
              <span className="text-pink-400 mr-3">❓</span>
              FAQ
            </h2>
            <div className="space-y-4">
              {[
                { q: 'Is astrology really accurate for investments?', a: 'Our platform uses astrology as a guiding tool along with AI-driven financial insights.' },
                { q: 'How secure is my data?', a: 'We prioritize privacy and use encryption to protect all your information.' },
                { q: 'Can I use AstroStocks if I’m new to investing?', a: 'Absolutely! Our platform is beginner-friendly and intuitive.' },
              ].map((faq, index) => (
                <div key={index}>
                  <h4 className="font-bold text-black-100">{faq.q}</h4>
                  <p className="text-black text-sm">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact / Call to Action */}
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

export default AboutUss;
