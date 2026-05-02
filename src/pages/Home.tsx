import React from 'react';
import PageTransition from '../components/PageTransition';
import Hero from '../components/Hero';
import StatsSection from '../components/StatsSection';
import ProjectsPreview from '../components/ProjectsPreview';
import EventsTeaser from '../components/EventsTeaser';
import WhyJoinSection from '../components/WhyJoinSection';
import ContactUs from '../components/ContactUs';

const Home: React.FC = () => {
  return (
    <PageTransition>
      <Hero />
      <StatsSection />
      <ProjectsPreview />
      <EventsTeaser />
      <WhyJoinSection />
      <ContactUs />
    </PageTransition>
  );
};

export default Home;