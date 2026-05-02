import React from 'react';
import PageTransition from '../components/PageTransition';
import { Calendar, FileText, ExternalLink } from 'lucide-react';

const Newsletter: React.FC = () => {
  const newsletters = [
    {
      monthYear: 'April 2026',
      summary: 'Monthly highlights, project updates, and club milestones for April 2026.',
      pdfLink: '#'
    },
    {
      monthYear: 'March 2026',
      summary: 'Monthly highlights, project updates, and club milestones for March 2026.',
      pdfLink: '#'
    },
    {
      monthYear: 'February 2026',
      summary: 'Monthly highlights, project updates, and club milestones for February 2026.',
      pdfLink: '#'
    },
    {
      monthYear: 'January 2026',
      summary: 'Monthly highlights, project updates, and club milestones for January 2026.',
      pdfLink: '#'
    },
    {
      monthYear: 'December 2025',
      summary: 'Monthly highlights, project updates, and club milestones for December 2025.',
      pdfLink: '#'
    },
    {
      monthYear: 'November 2025',
      summary: 'Monthly highlights, project updates, and club milestones for November 2025.',
      pdfLink: '#'
    },
    {
      monthYear: 'October 2025',
      summary: 'Monthly highlights, project updates, and club milestones for October 2025.',
      pdfLink: '#'
    },
    {
      monthYear: 'September 2025',
      summary: 'Monthly highlights, project updates, and club milestones for September 2025.',
      pdfLink: '#'
    },
    {
      monthYear: 'August 2025',
      summary: 'Monthly highlights, project updates, and club milestones for August 2025.',
      pdfLink: '#'
    },
    {
      monthYear: 'July 2025',
      summary: 'Monthly highlights, project updates, and club milestones for July 2025.',
      pdfLink: '#'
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
              Our <span style={{ color: '#99004d' }}>Newsletters</span>
            </h1>
            <p className="text-xl max-w-4xl mx-auto" style={{ color: '#cccccc' }}>
              Stay updated with our monthly highlights, project milestones, and upcoming events.
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter Cards */}
      <section className="section-padding">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
            {newsletters.map((newsletter, index) => (
              <div 
                key={index}
                className="card group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-magenta-500/20 to-purple-600/20 rounded-xl flex items-center justify-center"
                       style={{ background: 'linear-gradient(135deg, rgba(153, 0, 77, 0.2) 0%, rgba(76, 29, 149, 0.2) 100%)' }}>
                    <Calendar className="w-6 h-6" style={{ color: '#99004d' }} />
                  </div>
                  <h3 className="text-2xl" style={{ color: '#ffffff', fontWeight: '700' }}>
                    {newsletter.monthYear}
                  </h3>
                </div>
                
                <p className="leading-relaxed mb-6" style={{ color: '#cccccc' }}>
                  {newsletter.summary}
                </p>
                
                <a 
                  href={newsletter.pdfLink} 
                  target={newsletter.pdfLink === '#' ? '_self' : '_blank'} 
                  rel="noopener noreferrer"
                  className={`${newsletter.pdfLink === '#' ? 'btn-secondary' : 'btn-primary'} w-full flex items-center justify-center space-x-2 no-underline`}
                >
                  <FileText className="w-5 h-5" />
                  <span>{newsletter.pdfLink === '#' ? 'Coming Soon' : 'Read Now'}</span>
                  {newsletter.pdfLink !== '#' && <ExternalLink className="w-4 h-4" />}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* View All Newsletters Button */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center">
            <a 
              href="https://temp.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center space-x-3 text-lg px-8 py-4 no-underline"
            >
              <span>View All Newsletters</span>
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>
    </div>
    </PageTransition>
  );
};

export default Newsletter;