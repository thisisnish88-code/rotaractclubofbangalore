import React from 'react';
import PageTransition from '../components/PageTransition';
import { Zap, Users2, Trophy, Lightbulb, UserPlus, MessageCircle, ExternalLink } from 'lucide-react';

const JoinUs: React.FC = () => {
  const benefits = [
    {
      icon: Zap,
      title: 'Leadership Development',
      description: 'Develop essential leadership skills through hands-on experience, mentorship programs, and real-world project management opportunities.'
    },
    {
      icon: Users2,
      title: 'Lifelong Network',
      description: 'Build meaningful connections with like-minded young professionals from diverse backgrounds across Bangalore and beyond.'
    },
    {
      icon: Trophy,
      title: 'Personal Growth',
      description: 'Gain recognition for your contributions and accelerate your personal and professional growth through awards and certifications.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation Hub',
      description: 'Be part of innovative projects that create real solutions for community challenges while developing creative problem-solving skills.'
    }
  ];

  return (
    <PageTransition>
      <div className="pt-20">
      {/* Header */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-16">
            <h1 className="text-5xl lg:text-6xl mb-6" 
                style={{ 
                  color: '#ffffff', 
                  fontWeight: '700', 
                  textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' 
                }}>
              Join <span style={{ color: '#99004d' }}>Team Uttishtha</span>
            </h1>
            <p className="text-xl max-w-4xl mx-auto" style={{ color: '#cccccc' }}>
              Become part of a dynamic community of young leaders making a real difference in Bangalore
            </p>
          </div>
        </div>
      </section>

      {/* Why Join Rotaract */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl mb-6" 
                style={{ 
                  color: '#ffffff', 
                  fontWeight: '700', 
                  textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' 
                }}>
              Why Join <span style={{ color: '#99004d' }}>Rotaract?</span>
            </h2>
            <p className="text-xl max-w-3xl mx-auto" style={{ color: '#cccccc' }}>
              Discover the opportunities that await you as a member of our dynamic community
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="text-center group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative mb-6">
                  <div className="w-20 h-20 mx-auto bg-gradient-to-br from-magenta-500/20 to-purple-600/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-magenta-500/25"
                       style={{ background: 'linear-gradient(135deg, rgba(153, 0, 77, 0.2) 0%, rgba(76, 29, 149, 0.2) 100%)' }}>
                    <benefit.icon className="w-10 h-10" style={{ color: '#99004d' }} />
                  </div>
                </div>
                
                <h3 className="text-xl mb-4" style={{ color: '#ffffff', fontWeight: '700' }}>
                  {benefit.title}
                </h3>
                <p className="leading-relaxed" style={{ color: '#cccccc' }}>
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Join */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl mb-6" 
                style={{ 
                  color: '#ffffff', 
                  fontWeight: '700', 
                  textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' 
                }}>
              How to <span style={{ color: '#99004d' }}>Join</span>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="card text-center">
              <h3 className="text-3xl mb-8" style={{ color: '#ffffff', fontWeight: '700' }}>
                Membership Eligibility
              </h3>
              
              <div className="grid md:grid-cols-2 gap-12 mb-12">
                <div>
                  <h4 className="text-2xl mb-4" style={{ color: '#99004d', fontWeight: '700' }}>
                    Age Requirement
                  </h4>
                  <p className="text-lg" style={{ color: '#cccccc' }}>
                    Open to young professionals and students aged 18-30 years
                  </p>
                </div>
                
                <div>
                  <h4 className="text-2xl mb-4" style={{ color: '#99004d', fontWeight: '700' }}>
                    Commitment
                  </h4>
                  <p className="text-lg" style={{ color: '#cccccc' }}>
                    Willingness to actively participate in community service projects
                  </p>
                </div>
              </div>

              <div className="space-y-6 text-left">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-magenta-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
                       style={{ backgroundColor: 'rgba(153, 0, 77, 0.2)' }}>
                    <span className="text-sm font-bold" style={{ color: '#99004d' }}>1</span>
                  </div>
                  <div>
                    <h5 className="text-xl mb-2" style={{ color: '#ffffff', fontWeight: '600' }}>
                      Submit Application
                    </h5>
                    <p style={{ color: '#cccccc' }}>
                      Fill out our membership application form with your details and motivation to join.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-magenta-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
                       style={{ backgroundColor: 'rgba(153, 0, 77, 0.2)' }}>
                    <span className="text-sm font-bold" style={{ color: '#99004d' }}>2</span>
                  </div>
                  <div>
                    <h5 className="text-xl mb-2" style={{ color: '#ffffff', fontWeight: '600' }}>
                      Interview Process
                    </h5>
                    <p style={{ color: '#cccccc' }}>
                      Participate in a friendly interview with our membership committee to understand your interests and goals.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-magenta-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
                       style={{ backgroundColor: 'rgba(153, 0, 77, 0.2)' }}>
                    <span className="text-sm font-bold" style={{ color: '#99004d' }}>3</span>
                  </div>
                  <div>
                    <h5 className="text-xl mb-2" style={{ color: '#ffffff', fontWeight: '600' }}>
                      Welcome & Orientation
                    </h5>
                    <p style={{ color: '#cccccc' }}>
                      Join our orientation program to learn about Rotaract values, ongoing projects, and how to get involved.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center">
            <div className="card max-w-4xl mx-auto">
              <h2 className="text-4xl lg:text-5xl mb-8" 
                  style={{ 
                    color: '#ffffff', 
                    fontWeight: '700', 
                    textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' 
                  }}>
                Ready to Make a <span style={{ color: '#99004d' }}>Difference?</span>
              </h2>
              <p className="text-xl mb-12 max-w-2xl mx-auto" style={{ color: '#cccccc' }}>
                Join Team Uttishtha today and be part of a movement that's transforming communities across Bangalore.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <a 
                  href="https://wa.me/918971496144" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-primary flex items-center space-x-3 text-lg px-8 py-4 min-w-[250px] no-underline"
                >
                  <UserPlus className="w-6 h-6" />
                  <span>Contact Us to Join</span>
                </a>

                <a 
                  href="https://wa.me/918971496144" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-secondary flex items-center space-x-3 text-lg px-8 py-4 min-w-[250px] no-underline"
                >
                  <MessageCircle className="w-6 h-6" />
                  <span>WhatsApp Us</span>
                </a>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-700">
                <p className="text-lg" style={{ color: '#cccccc' }}>
                  Have questions? Reach out to us on{' '}
                  <a href="https://www.instagram.com/rotaractclubofbangalore" 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="font-semibold hover:underline"
                     style={{ color: '#99004d' }}>
                    Instagram
                  </a>{' '}
                  or email us at{' '}
                  <a href="mailto:rcbsecretariat2526@gmail.com" 
                     className="font-semibold hover:underline"
                     style={{ color: '#99004d' }}>
                    rcbsecretariat2526@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
    </PageTransition>
  );
};

export default JoinUs;