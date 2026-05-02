import React from 'react';
import { Calendar, MapPin, Clock } from 'lucide-react';

const EventsTeaser: React.FC = () => {
  /*const events = [
    {
      date: 'Mar 15',
      title: 'Leadership Summit 2024',
      location: 'Bangalore Convention Center',
      time: '10:00 AM - 6:00 PM',
      description: 'Annual leadership development conference featuring renowned speakers and networking opportunities.',
      image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      date: 'Mar 22',
      title: 'Community Clean Drive',
      location: 'Cubbon Park',  
      time: '7:00 AM - 12:00 PM',
      description: 'Join us in making Bangalore cleaner and greener through our monthly community service initiative.',
      image: 'https://images.pexels.com/photos/2547565/pexels-photo-2547565.jpeg?auto=compress&cs=tinysrgb&w=500'
    }
  ];
  */

  return (
    <section className="section-padding" id="events">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl mb-6 px-4" style={{ color: '#ffffff', fontWeight: '700', textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' }}>
            Event <span style={{ color: '#99004d', fontWeight: '700', textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' }}>Highlights</span>
          </h2>
          <p className="text-base sm:text-xl max-w-3xl mx-auto px-4" style={{ color: '#cccccc' }}>
            Be part of dynamic experiences that build leaders and create lasting impact
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-12 max-w-6xl mx-auto px-4">
          <div 
            className="card group"
            style={{ animationDelay: '0s' }}
          >
            <div className="relative overflow-hidden rounded-xl mb-6">
              <img 
                src="https://images.pexels.com/photos/3768131/pexels-photo-3768131.jpeg?auto=compress&cs=tinysrgb&w=500"
                alt="Genesis – Installation Ceremony"
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute top-4 left-4">
                <div className="bg-magenta-500 text-white px-3 py-1 rounded-full text-sm font-semibold"
                     style={{ backgroundColor: '#99004d' }}>
                  August 2025
                </div>
              </div>
            </div>
            
            <h3 className="text-xl sm:text-2xl mb-4" style={{ color: '#eae0f1', fontWeight: '700', textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' }}>Genesis – Installation Ceremony</h3>
            <p className="leading-relaxed mb-6 text-sm sm:text-base" style={{ color: '#cccccc' }}>Official installation of Board of Directors for RY 2025-26. 180+ attendees, 26 new members inducted. Chief Guest: DG Dr. Elizabeth Cherian Paramesh.</p>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm sm:text-base" style={{ color: '#ffffff' }}>
                <MapPin className="w-4 h-4 text-magenta-400" style={{ color: '#99004d' }} />
                <span>Rotary House of Friendship</span>
              </div>
              <div className="flex items-center space-x-3 text-sm sm:text-base" style={{ color: '#ffffff' }}>
                <Clock className="w-4 h-4 text-magenta-400" style={{ color: '#99004d' }} />
                <span>9th August 2025</span>
              </div>
            </div>
            
            <div className="mt-6">
              <a href="/events" 
                 className="btn-secondary w-full no-underline hover:scale-105 transition-all duration-300 hover:shadow-lg text-center block py-3 rounded-lg">
                View All Events
              </a>
            </div>
          </div>

          <div 
            className="card group"
            style={{ animationDelay: '0.2s' }}
          >
            <div className="relative overflow-hidden rounded-xl mb-6">
              <img 
                src="https://i.postimg.cc/CxWVTwQx/Screenshot-20260501-040650-Photos.jpg"
                alt="Special Christmas with Special Kids 7.0"
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute top-4 left-4">
                <div className="bg-magenta-500 text-white px-3 py-1 rounded-full text-sm font-semibold"
                     style={{ backgroundColor: '#99004d' }}>
                  December 2025
                </div>
              </div>
            </div>
            
            <h3 className="text-xl sm:text-2xl mb-4" style={{ color: '#eae0f1', fontWeight: '700', textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' }}>Special Christmas with Special Kids 7.0</h3>
            <p className="leading-relaxed mb-6 text-sm sm:text-base" style={{ color: '#cccccc' }}>Festive celebration with children at Vathsalyam HAL School for Special Education. Carol singing, games, and cake cutting.</p>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm sm:text-base" style={{ color: '#ffffff' }}>
                <MapPin className="w-4 h-4 text-magenta-400" style={{ color: '#99004d' }} />
                <span>Vathsalyam HAL School</span>
              </div>
              <div className="flex items-center space-x-3 text-sm sm:text-base" style={{ color: '#ffffff' }}>
                <Clock className="w-4 h-4 text-magenta-400" style={{ color: '#99004d' }} />
                <span>24th December 2025</span>
              </div>
            </div>
            
            <div className="mt-6">
              <a href="/events" 
                 className="btn-secondary w-full no-underline hover:scale-105 transition-all duration-300 hover:shadow-lg text-center block py-3 rounded-lg">
                View All Events
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsTeaser;