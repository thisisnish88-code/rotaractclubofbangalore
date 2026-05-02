import React from 'react';
import PageTransition from '../components/PageTransition';
import { Calendar, MapPin, Clock, Camera, ExternalLink } from 'lucide-react';

const Events: React.FC = () => {
  const upcomingEvents = [
    {
      title: 'Genesis – Installation Ceremony',
      date: '9th August 2025',
      time: '6:00 PM onwards',
      location: 'Rotary House of Friendship',
      description: 'Official installation of Board of Directors for RY 2025-26. 180+ attendees, 26 new members inducted. Chief Guest: DG Dr. Elizabeth Cherian Paramesh.',
      image: 'https://i.postimg.cc/mhxt6MG2/Whats-App-Image-2025-08-09-at-14-00-40-4aec4815.jpg',
      registrationOpen: false
    },
    {
      title: 'Build for Bengaluru Hackathon',
      date: '25th–26th April 2026',
      time: '30-hour hybrid event',
      location: 'REVA University, Bengaluru',
      description: '2000+ registrations, 472 teams from 76+ cities across India. AI-powered solutions for real-world challenges. Organized with GDG Bangalore and GDG REVA.',
      image: 'https://i.postimg.cc/vHBbFqX3/IMG-20260425-103204.jpg',
      registrationOpen: false
    },
    {
      title: 'Special Christmas with Special Kids 7.0',
      date: '24th December 2025',
      time: '3:00 PM – 6:00 PM',
      location: 'Vathsalyam HAL School for Special Education',
      description: 'Festive celebration with special children featuring carol singing, interactive games, and cake cutting. A cherished flagship project in its 7th year.',
      image: 'https://i.postimg.cc/CxWVTwQx/Screenshot-20260501-040650-Photos.jpg',
      registrationOpen: false
    }
  ];

  const galleryPhotos = [
    // Leadership Summit Photos
    {
      category: 'Leadership Summit',
      photos: [
        'https://i.postimg.cc/mhxt6MG2/Whats-App-Image-2025-08-09-at-14-00-40-4aec4815.jpg',
        'https://i.postimg.cc/yNr9yDWW/IMG-20250809-WA0029.jpg',
        'https://i.postimg.cc/rs5rTgjt/IMG-20250809-WA0033.jpg',
        'https://i.postimg.cc/7LCbDmYY/Whats-App-Image-2025-08-09-at-00-25-21-09036ff9.jpg',
        'https://i.postimg.cc/zvNfCNwV/Whats-App-Image-2025-08-09-at-13-49-40-a4277764.jpg',
        'https://i.postimg.cc/HspxjpsN/Whats-App-Image-2025-08-09-at-13-49-46-b0fd11c0.jpg',
        'https://i.postimg.cc/2St8HhFp/Whats-App-Image-2025-08-09-at-00-25-21-4354fe86.jpg',
        'https://i.postimg.cc/PxsfHHR2/Whats-App-Image-2025-08-09-at-13-53-26-9a786448.jpg'
      ]
    },
    // Community Projects Photos
    {
      category: 'Community Projects',
      photos: [
        'https://i.postimg.cc/zBsg44Cr/IMG-20250809-WA0034.jpg',
        'https://i.postimg.cc/wxNJDTzT/IMG-20250809-WA0035.jpg',
        // 'https://images.pexels.com/photos/2547565/pexels-photo-2547565.jpeg?auto=compress&cs=tinysrgb&w=400',
        // 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=400',
        // 'https://images.pexels.com/photos/1720186/pexels-photo-1720186.jpeg?auto=compress&cs=tinysrgb&w=400',
        // 'https://images.pexels.com/photos/3768131/pexels-photo-3768131.jpeg?auto=compress&cs=tinysrgb&w=400',
        // 'https://images.pexels.com/photos/5935791/pexels-photo-5935791.jpeg?auto=compress&cs=tinysrgb&w=400',
        // 'https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=400',
        // 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400',
        // 'https://images.pexels.com/photos/2422290/pexels-photo-2422290.jpeg?auto=compress&cs=tinysrgb&w=400',
        // 'https://images.pexels.com/photos/6647003/pexels-photo-6647003.jpeg?auto=compress&cs=tinysrgb&w=400',
        // 'https://images.pexels.com/photos/5935794/pexels-photo-5935794.jpeg?auto=compress&cs=tinysrgb&w=400',
        // 'https://images.pexels.com/photos/3183291/pexels-photo-3183291.jpeg?auto=compress&cs=tinysrgb&w=400',
        // 'https://images.pexels.com/photos/1181319/pexels-photo-1181319.jpeg?auto=compress&cs=tinysrgb&w=400',
        // 'https://images.pexels.com/photos/2422278/pexels-photo-2422278.jpeg?auto=compress&cs=tinysrgb&w=400',
        // 'https://images.pexels.com/photos/3768997/pexels-photo-3768997.jpeg?auto=compress&cs=tinysrgb&w=400'
      ]
    }
  ];

  // Flatten all photos for the grid
  const allPhotos = galleryPhotos.flatMap(category => 
    category.photos.map(photo => ({
      url: photo,
      category: category.category
    }))
  ); // Show all 16 images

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
              Our <span style={{ color: '#99004d' }}>Events</span>
            </h1>
            <p className="text-xl max-w-4xl mx-auto" style={{ color: '#cccccc' }}>
              Join us in creating meaningful experiences and lasting impact through our diverse events
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl mb-6" 
                style={{ 
                  color: '#ffffff', 
                  fontWeight: '700', 
                  textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' 
                }}>
              Past <span style={{ color: '#99004d' }}>Highlights</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
            {upcomingEvents.map((event, index) => (
              <div 
                key={index}
                className="card group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden rounded-xl mb-6">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <Calendar className="w-6 h-6" style={{ color: '#99004d' }} />
                  </div>
                </div>
                
                <h3 className="text-2xl mb-4" style={{ color: '#ffffff', fontWeight: '700' }}>
                  {event.title}
                </h3>
                <p className="leading-relaxed mb-6" style={{ color: '#cccccc' }}>
                  {event.description}
                </p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center space-x-3" style={{ color: '#ffffff' }}>
                    <Calendar className="w-4 h-4" style={{ color: '#99004d' }} />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center space-x-3" style={{ color: '#ffffff' }}>
                    <Clock className="w-4 h-4" style={{ color: '#99004d' }} />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center space-x-3" style={{ color: '#ffffff' }}>
                    <MapPin className="w-4 h-4" style={{ color: '#99004d' }} />
                    <span>{event.location}</span>
                  </div>
                </div>
                
                <a href="/events" className="btn-primary w-full no-underline text-white block text-center py-3 rounded-lg">
                  View Gallery
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Gallery */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl mb-6" 
                style={{ 
                  color: '#ffffff', 
                  fontWeight: '700', 
                  textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' 
                }}>
              Event <span style={{ color: '#99004d' }}>Gallery</span>
            </h2>
          </div>

          {/* Gallery Grid */}
          <div className="max-w-7xl mx-auto mb-12">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {allPhotos.map((photo, index) => (
                <div 
                  key={index}
                  className="group cursor-pointer opacity-100 transform translate-y-0"
                >
                  <div className="relative overflow-hidden rounded-xl aspect-square bg-gray-800">
                    <img 
                      src={photo.url} 
                      alt={`${photo.category} ${index + 1}`}
                      className="w-full h-full object-cover transition-all duration-300 group-hover:scale-105"
                      loading="lazy"
                      onError={(e) => {
                        console.error('Image failed to load:', photo.url);
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Camera className="w-6 h-6 text-white" />
                    </div>
                    {/* Category label on hover */}
                    <div className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="bg-black/70 text-white text-xs px-2 py-1 rounded-full">
                        {photo.category}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* View Full Gallery Button */}
          <div className="text-center">
            <a 
              href="https://temp.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center space-x-3 text-lg px-8 py-4 no-underline"
            >
              <span>View Full Gallery</span>
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>
    </div>
    </PageTransition>
  );
};

export default Events;