import React from 'react';
import { Mic, Lightbulb, Users } from 'lucide-react';

const ProjectsPreview: React.FC = () => {
  const projects = [
    {
      icon: Mic,
      title: 'Stars of Speech 2.0',
      description: '240+ students across 2 schools trained in spoken English over 6 months. 80% of students moved from beginner to intermediate level.',
      image: 'https://i.postimg.cc/rmx5gh5P/Whats-App-Image-2025-08-09-at-13-49-45-137140d1.jpg'
    },
    {
      icon: Lightbulb,
      title: 'Build for Bengaluru',
      description: 'A 30-hour hackathon at REVA University. 2000+ registrations, 472 teams from 76+ cities across India. ₹6,60,000 value generated.',
      image: 'https://i.postimg.cc/vHBbFqX3/IMG-20260425-103204.jpg'
    },
    {
      icon: Users,
      title: 'Utpluta',
      description: 'Large-scale swimming competition at Basavanagudi Aquatic Centre. 700+ athletes competed including para-swimmers. 1500+ overall footfall.',
      image: 'https://i.postimg.cc/qR5Qt7VK/v-Ra-Zbce-T6Nj6PULj7T8r-M.jpg'
    }
  ];

  return (
    <section className="section-padding" id="projects">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl mb-6 px-4" style={{ color: '#ffffff', fontWeight: '700', textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' }}>
            Our <span style={{ color: '#99004d', fontWeight: '700', textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' }}>Impact Projects</span>
          </h2>
          <p className="text-base sm:text-xl max-w-3xl mx-auto px-4" style={{ color: '#cccccc' }}>
            Transforming communities through dedicated service and innovative solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10 max-w-7xl mx-auto px-4">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="card group"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="relative overflow-hidden rounded-xl mb-6">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <project.icon className="w-8 h-8 text-magenta-400" style={{ color: '#99004d' }} />
                </div>
              </div>
              
              <h3 className="text-xl sm:text-2xl mb-4" style={{ color: '#f2c6dc', fontWeight: '700', textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' }}>{project.title}</h3>
              <p className="leading-relaxed text-sm sm:text-base" style={{ color: '#cccccc' }}>{project.description}</p>
              
              <div className="mt-6">
                <a href="https://temp.com" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="text-magenta-400 hover:text-magenta-300 font-semibold flex items-center space-x-2 transition-colors duration-300 no-underline text-sm sm:text-base"
                   style={{ color: '#99004d' }}>
                  <span>Learn More</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsPreview;