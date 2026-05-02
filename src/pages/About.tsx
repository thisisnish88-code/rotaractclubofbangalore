import React from 'react';
import PageTransition from '../components/PageTransition';
import { Globe, Users, Target, Eye, Heart, Award } from 'lucide-react';

const About: React.FC = () => {
  const coreTeam = [
    {
      name: 'PP Rtn. Ramkumar Seshu',
      title: 'Club Advisor',
      image: ''
    },
    {
      name: 'PHF Rtr Rtn Pujashree Kalyanashetty',
      title: 'Club Mentor',
      image: ''
    },
    {
      name: 'Rtr Akila A',
      title: 'President',
      image: 'https://i.postimg.cc/HLYyc1W3/Akila.jpg'
    },
    {
      name: 'IPP Rtr Andrew Simon',
      title: 'Immediate Past President',
      image: 'https://i.postimg.cc/MTXdhr4Z/Andrew.jpg'
    },
    {
      name: 'Rtr Chaula Dixit',
      title: 'Vice President',
      image: 'https://i.postimg.cc/NjJXWfwT/Chauala.jpg'
    },
    {
      name: 'Rtr Dr Sanjana Tiwari',
      title: 'Secretary - Administration',
      image: 'https://i.postimg.cc/rFW0fCfB/Sanjana.jpg'
    },
    {
      name: 'Rtr Ria Jain',
      title: 'Secretary - Operations',
      image: 'https://i.postimg.cc/X7F3R2Sg/Ria.jpg'
    },
    {
      name: 'Rtr Veekshitha K Girish',
      title: 'Secretary - Initiatives',
      image: ''
    },
    {
      name: 'Rtr Bmenet Nigatu',
      title: 'Joint Secretary',
      image: ''
    },
    {
      name: 'Rtr Ajith G A',
      title: 'Treasurer',
      image: 'https://i.postimg.cc/fLFDNmgm/Ajith.jpg'
    },
    {
      name: 'PP Rtr Pradeep Selvam',
      title: 'Seargent-at-Arms',
      image: ''
    }
  ];


  const boardOfDirectors = [
    {
      name: 'PDRR Rtr Joseph Wilson',
      title: 'Club Trainer',
      image: 'https://i.postimg.cc/N08cKLf2/Joseph.jpg'
    },
    {
      name: 'Rtr Rakshith R Gupta',
      title: 'Director - Finance',
      image: 'https://i.postimg.cc/hvf61Ggr/Rakshith.jpg'
    },
    {
      name: 'Rtr Ayush Agarwala',
      title: 'Director - Finance',
      image: ''
    },
    {
      name: 'Rtr Nishitha J Bhandary',
      title: 'Director - Club Service & Communications',
      image: ''
    },
    {
      name: 'Rtr Nandini Vikram',
      title: 'Director - Club Service',
      image: 'https://i.postimg.cc/cLwqz63k/Nandini.jpg'
    },
    {
      name: 'Rtr Srilakshmi R',
      title: 'Director - Community Service',
      image: 'https://i.postimg.cc/CKWprDP2/Srilakshnai.jpg'
    },
    {
      name: 'IPP Rtr N Sasmitha Reddy',
      title: 'Director - Community Service',
      image: ''
    },
    {
      name: 'Rtr Varshini M',
      title: 'Director - Community Service',
      image: 'https://i.postimg.cc/JnmPhzGn/Varshini.jpg'
    },
    {
      name: 'Rtr Aarna Rajesh Gupta',
      title: 'Director - Professional Development',
      image: 'https://i.postimg.cc/zGRWZFtS/Aarna.jpg'
    },
    {
      name: 'Rtr Anusha D M',
      title: 'Director - Professional Development',
      image: 'https://i.postimg.cc/cLZTsJjb/Anusha.webp'
    },
    {
      name: 'Rtr Roopashree S',
      title: 'Director - International Service',
      image: 'https://i.postimg.cc/rsjGs17Z/Roopashree.jpg'
    },
    {
      name: 'Rtr Sahana Devi',
      title: 'Director - International Service & Ecopact',
      image: 'https://i.postimg.cc/cLy1CpMj/sahana.jpg'
    },
    {
      name: 'PP Rtr Diya Fathima',
      title: 'Director - Partners in Service',
      image: 'https://i.postimg.cc/T34yt7rJ/Diya.jpg'
    },
    {
      name: 'Rtr Nakshatra Suroshi',
      title: 'Director - Communications',
      image: ''
    },
    {
      name: 'Rtr Akshaya R',
      title: 'Director - Creatives',
      image: 'https://i.postimg.cc/0yqXbn6Z/Akshaya.jpg'
    },
    {
      name: 'Rtr Venkatesh S K',
      title: 'Director - Creatives',
      image: 'https://i.postimg.cc/Bv5BRfMG/Venktesh.jpg'
    },
    {
      name: 'Rtr Lavanya M',
      title: 'Director - Public Image & Public Relations',
      image: 'https://i.postimg.cc/wMrKCmFZ/Lavanya.jpg'
    },
    {
      name: 'Rtr Shreyas Uttarkar',
      title: 'Director - Growth and Branding',
      image: ''
    },
    {
      name: 'PP Rtr Sharath S Holalkere',
      title: 'Director - Youth Development and Engagement',
      image: ''
    },
    {
      name: 'Rtr Nishanth K',
      title: 'Director - Partnerships',
      image: 'https://i.postimg.cc/L5Rvh07p/Nish.jpg'
    },
    {
      name: 'Rtr Gulnar Kohli',
      title: 'Mental Health Committee Chair',
      image: 'https://i.postimg.cc/GtcJbT83/Gulnar.jpg'
    },
    {
      name: 'Rtr Sam Angelo',
      title: 'Director - International Relations',
      image: 'https://i.postimg.cc/vBBbCbb1/Sam.jpg'
    },
    {
      name: 'Rtr Mohammed Siddique',
      title: 'Director - Fellowship',
      image: 'https://i.postimg.cc/0QTmNttC/Mohd-Siddiqui.jpg'
    }
  ];

  const TeamCard: React.FC<{ member: any; index: number }> = ({ member, index }) => (
    <div 
      className="card text-center group team-card"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="relative mb-6 overflow-hidden rounded-2xl">
        {member.image ? (
          <img 
            src={member.image} 
            alt={member.name}
            className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div 
            className="w-full h-64 flex items-center justify-center transition-transform duration-500 group-hover:scale-110"
            style={{ background: 'linear-gradient(135deg, rgba(153,0,77,0.3) 0%, rgba(76,29,149,0.3) 100%)' }}
          >
            <span style={{ 
              fontSize: '3rem', 
              fontWeight: '700', 
              color: '#99004d',
              letterSpacing: '0.1em'
            }}>
              {member.name.split(' ').filter((w: string) => w.match(/^[A-Z]/)).slice(-2).map((w: string) => w[0]).join('')}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      
      <h3 className="text-2xl mb-2" style={{ color: '#ffffff', fontWeight: '700' }}>
        {member.name}
      </h3>
      <p className="text-lg font-medium" style={{ color: '#99004d' }}>
        {member.title}
      </p>
    </div>
  );

  return (
    <PageTransition>
      <div className="pt-20">
        {/* What is Rotaract Section */}
        <section className="section-padding">
          <div className="container">
            <div className="text-center mb-16">
              <h1 className="text-5xl lg:text-6xl mb-6" 
                  style={{ 
                    color: '#ffffff', 
                    fontWeight: '700', 
                    textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' 
                  }}>
                About <span style={{ color: '#99004d' }}>Rotaract</span>
              </h1>
              <p className="text-xl max-w-4xl mx-auto" style={{ color: '#cccccc' }}>
                Discover the global movement of young leaders making a difference
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
              <div className="card text-center">
                <Globe className="w-16 h-16 mx-auto mb-6" style={{ color: '#99004d' }} />
                <h3 className="text-2xl mb-4" style={{ color: '#ffffff', fontWeight: '700' }}>
                  Global Network
                </h3>
                <p className="leading-relaxed" style={{ color: '#cccccc' }}>
                  Rotaract is a global network of 250,000+ young leaders aged 18-30, operating in over 180 countries and geographical areas.
                </p>
              </div>

              <div className="card text-center">
                <Users className="w-16 h-16 mx-auto mb-6" style={{ color: '#99004d' }} />
                <h3 className="text-2xl mb-4" style={{ color: '#ffffff', fontWeight: '700' }}>
                  Youth Leadership
                </h3>
                <p className="leading-relaxed" style={{ color: '#cccccc' }}>
                  Partnered by Rotary clubs, Rotaract develops leadership skills while addressing community needs through service projects.
                </p>
              </div>

              <div className="card text-center">
                <Heart className="w-16 h-16 mx-auto mb-6" style={{ color: '#99004d' }} />
                <h3 className="text-2xl mb-4" style={{ color: '#ffffff', fontWeight: '700' }}>
                  Service Above Self
                </h3>
                <p className="leading-relaxed" style={{ color: '#cccccc' }}>
                  Following Rotary's motto "Service Above Self," Rotaractors create lasting change in their communities and beyond.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* About Our Club Section */}
        <section className="section-padding">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl mb-6" 
                  style={{ 
                    color: '#ffffff', 
                    fontWeight: '700', 
                    textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' 
                  }}>
                Rotaract Club of <span style={{ color: '#99004d' }}>Bangalore</span>
              </h2>
              <p className="text-xl max-w-4xl mx-auto" style={{ color: '#cccccc' }}>
                Chartered in 1968, partnered by Rotary Club of Bangalore 
              </p>
            </div>

            {/* Core Values */}
            <div className="max-w-6xl mx-auto">
              <h3 className="text-3xl text-center mb-12" style={{ color: '#ffffff', fontWeight: '700' }}>
                Our Core Values
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="text-center group" style={{ animationDelay: '0s' }}>
                  <div className="card transition-all duration-300 group-hover:shadow-lg group-hover:shadow-magenta-500/20">
                    <div className="text-4xl mb-4 opacity-70">🫡</div>
                    <h4 className="text-xl font-semibold mb-3" style={{ color: '#ffffff' }}>
                      Respect
                    </h4>
                    <p className="text-sm leading-relaxed" style={{ color: '#cccccc' }}>
                      We listen, value, and treat everyone with dignity.
                    </p>
                  </div>
                </div>
                
                <div className="text-center group" style={{ animationDelay: '0.1s' }}>
                  <div className="card transition-all duration-300 group-hover:shadow-lg group-hover:shadow-magenta-500/20">
                    <div className="text-4xl mb-4 opacity-70">🤝</div>
                    <h4 className="text-xl font-semibold mb-3" style={{ color: '#ffffff' }}>
                      Trust
                    </h4>
                    <p className="text-sm leading-relaxed" style={{ color: '#cccccc' }}>
                      We build dependable and honest relationships.
                    </p>
                  </div>
                </div>
                
                <div className="text-center group" style={{ animationDelay: '0.2s' }}>
                  <div className="card transition-all duration-300 group-hover:shadow-lg group-hover:shadow-magenta-500/20">
                    <div className="text-4xl mb-4 opacity-70">🧭</div>
                    <h4 className="text-xl font-semibold mb-3" style={{ color: '#ffffff' }}>
                      Accountability
                    </h4>
                    <p className="text-sm leading-relaxed" style={{ color: '#cccccc' }}>
                      We take ownership of our words and actions.
                    </p>
                  </div>
                </div>
                
                <div className="text-center group" style={{ animationDelay: '0.3s' }}>
                  <div className="card transition-all duration-300 group-hover:shadow-lg group-hover:shadow-magenta-500/20">
                    <div className="text-4xl mb-4 opacity-70">🔍</div>
                    <h4 className="text-xl font-semibold mb-3" style={{ color: '#ffffff' }}>
                      Transparency
                    </h4>
                    <p className="text-sm leading-relaxed" style={{ color: '#cccccc' }}>
                      We are open, clear, and consistent in communication.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Club Info */}
            <div className="mt-16 text-center">
              <div className="card max-w-4xl mx-auto">
                <div className="grid md:grid-cols-3 gap-8">
                  <div>
                    <h4 className="text-2xl mb-2" style={{ color: '#99004d', fontWeight: '700' }}>
                      Charter Year
                    </h4>
                    <p className="text-xl" style={{ color: '#ffffff' }}>1968</p>
                  </div>
                  <div>
                    <h4 className="text-2xl mb-2" style={{ color: '#99004d', fontWeight: '700' }}>
                      Partner Club
                    </h4>
                    <p className="text-xl" style={{ color: '#ffffff' }}>Rotary Club of Bangalore</p>
                  </div>
                  <div>
                    <h4 className="text-2xl mb-2" style={{ color: '#99004d', fontWeight: '700' }}>
                      District
                    </h4>
                    <p className="text-xl" style={{ color: '#ffffff' }}>3192</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Meet the Team Section */}
        <section className="section-padding">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl mb-6" 
                  style={{ 
                    color: '#ffffff', 
                    fontWeight: '700', 
                    textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' 
                  }}>
                Meet <span style={{ color: '#99004d' }}>Team Uttishtha</span>
              </h2>
              <p className="text-xl max-w-4xl mx-auto" style={{ color: '#cccccc' }}>
                The passionate leaders driving our mission forward
              </p>
            </div>

            {/* Core Team */}
            <div className="mb-20">
              <h3 className="text-3xl text-center mb-12" style={{ color: '#ffffff', fontWeight: '700' }}>
                Core Team | RY 2025-26
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
                {coreTeam.map((member, index) => (
                  <TeamCard key={index} member={member} index={index} />
                ))}
              </div>
            </div>


            {/* Board of Directors */}
            <div>
              <h3 className="text-3xl text-center mb-12" style={{ color: '#ffffff', fontWeight: '700' }}>
                Board of Directors
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 max-w-7xl mx-auto">
                {boardOfDirectors.map((member, index) => (
                  <TeamCard key={index} member={member} index={index} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default About;