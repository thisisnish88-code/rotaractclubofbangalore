import React from 'react';
import { Zap, Users2, Trophy, Lightbulb, TrendingUp, Heart, Umbrella } from 'lucide-react';

const WhyJoinSection: React.FC = () => {
  const reasons = [
    {
      icon: Zap,
      title: 'Leadership Development',
      description: 'Develop essential leadership skills through hands-on experience and mentorship programs.'
    },
    {
      icon: Users2,
      title: 'Lifelong Network',
      description: 'Build meaningful connections with like-minded young professionals from diverse backgrounds.'
    },
    {
      icon: Umbrella,
      title: 'Service',
      description: 'Providing support and assistance to those in need, especially during challenging times.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation Hub',
      description: 'Be part of innovative projects that create real solutions for community challenges.'
    }
  ];

  return (
    <section className="section-padding">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl mb-6 px-4" style={{ color: '#ffffff', fontWeight: '700', textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' }}>
            Why Join <span style={{ color: '#99004d', fontWeight: '700', textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' }}>Team Uttishtha?</span>
          </h2>
          <p className="text-base sm:text-xl max-w-3xl mx-auto px-4" style={{ color: '#cccccc' }}>
            Discover the opportunities that await you as a member of our dynamic community
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10 max-w-7xl mx-auto px-4">
          {reasons.map((reason, index) => (
            <div 
              key={index}
              className="text-center group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative mb-6">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-magenta-500/20 to-purple-600/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-magenta-500/25"
                     style={{ background: 'linear-gradient(135deg, rgba(153, 0, 77, 0.2) 0%, rgba(76, 29, 149, 0.2) 100%)' }}>
                  <reason.icon className="w-10 h-10 text-magenta-400" style={{ color: '#99004d' }} />
                </div>
              </div>
              
              <h3 className="text-lg sm:text-xl mb-4" style={{ color: '#ffffff', fontWeight: '700', textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' }}>{reason.title}</h3>
              <p className="leading-relaxed text-sm sm:text-base" style={{ color: '#cccccc' }}>{reason.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <a href="/join" className="btn-primary text-base sm:text-lg px-6 sm:px-8 py-4 w-full sm:w-auto no-underline mx-4">
            Become a Member
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhyJoinSection;