import React, { useState, useEffect } from 'react';
import PageTransition from '../components/PageTransition';
import { BookOpen, Utensils, TreePine, Heart, Lightbulb, Users, Calendar, MapPin, TrendingUp, Brain, Globe2, Mic, ChevronDown } from 'lucide-react';
import { useCounter } from '../hooks/useCounter';

// Data constants defined outside component to prevent recreation on render
const filterTabs = [
  'All',
  'Community Service',
  'Professional Service', 
  'International Service',
  'Partners in Service',
  'Public Relations'
];

const flagshipProjects = [
  {
    name: 'Stars of Speech 2.0',
    year: '2025-26',
    summary: '240+ students trained in spoken English over 6 months across 2 schools. 80% moved from beginner to intermediate level.',
    icon: Mic,
    image: 'https://i.postimg.cc/rmx5gh5P/Whats-App-Image-2025-08-09-at-13-49-45-137140d1.jpg',
    committee: 'Professional Service',
    date: 'July 2025 – February 2026',
    venue: 'Flora School & Rotary Bangalore Vidyalaya',
    description: 'Stars of Speech 2.0 was implemented over 6 months through 20 bi-weekly sessions across two schools, engaging 240 students. Sessions focused on practical speaking exercises, voice modulation, and confidence building. A structured evaluation framework categorized students into three proficiency levels with continuous assessments to track progress.',
    impact: ['240+ students engaged', '20 bi-weekly sessions conducted', '15 volunteers, 500+ volunteer hours', '80% of students moved to Grade 2 and above', 'Pre-assessment: 60% Grade 1 | Post-assessment: 10% Grade 1']
  },
  {
    name: 'Build for Bengaluru',
    year: '2025-26',
    summary: '30-hour hackathon at REVA University. 2000+ registrations, 472 teams from 76+ cities. ₹6,60,000 value generated.',
    icon: Lightbulb,
    image: 'https://i.postimg.cc/vHBbFqX3/IMG-20260425-103204.jpg',
    committee: 'Professional Service',
    date: '25th – 26th April 2026',
    venue: 'REVA University, Bengaluru',
    description: 'Build for Bengaluru was a 30-hour hybrid hackathon with online idea submissions followed by an offline final round at REVA University. Organized in partnership with GDG Bangalore and GDG REVA, it challenged participants to build AI-powered solutions for real-world problems.',
    impact: ['2000+ individual registrations', '472 team registrations from 76+ cities', '62 finalist teams shortlisted', '300+ final participants', '10 mentors and 5 judges', '70+ volunteers, 2100+ volunteer hours', '₹6,60,000 overall project value generated']
  },
  {
    name: 'Utpluta',
    year: '2025-26',
    summary: 'Large-scale swimming competition at Basavanagudi Aquatic Centre. 700+ athletes, 1500+ footfall. Inclusive platform for para-swimmers.',
    icon: Users,
    image: 'https://i.postimg.cc/qR5Qt7VK/v-Ra-Zbce-T6Nj6PULj7T8r-M.jpg',
    committee: 'Partners in Service',
    date: '1st November 2025',
    venue: 'Basavanagudi Aquatic Centre, Bangalore',
    description: 'Utpluta is a Sports and Youth Development initiative centered around a large-scale swimming competition designed to create access to structured aquatic sport for children and para-athletes. The competition featured multiple swimming formats including different strokes and relay events. Previous participants have progressed to district, state, and national levels.',
    impact: ['700+ participants engaged', '1500+ overall footfall and audience reach', 'Inclusive platform for para-swimmers', '40+ volunteers, 600+ volunteer hours', 'Previous participants reached district, state and national levels']
  },
  {
    name: 'Krishi Mitra',
    year: '2025-26',
    summary: 'Supporting farmers through sustainability workshops and rural outreach across Bangalore.',
    icon: TreePine,
    image: 'https://i.postimg.cc/j50s6vx2/Sapling.jpg',
    committee: 'Community Service',
    date: 'RY 2025-26',
    venue: 'Rural areas around Bangalore',
    description: 'Krishi Mitra is a community service initiative focused on supporting farmers through sustainability workshops and rural outreach. The project brings Rotaractors closer to agricultural communities, helping them understand sustainable farming practices and providing support where needed.',
    impact: ['Farmer sustainability workshops conducted', 'Rural community outreach across Bangalore', 'Environmental awareness and green initiatives', 'Sapling plantation drives organized']
  },
  {
    name: 'Shubha Soukhya',
    year: '2025-26',
    summary: 'Wellness initiative promoting holistic health including menstrual health awareness and community wellbeing.',
    icon: Heart,
    image: 'https://i.postimg.cc/KYLbYLP2/Menstual.avif',
    committee: 'Community Service',
    date: 'RY 2025-26',
    venue: 'Community venues across Bangalore',
    description: 'Shubha Soukhya is a holistic wellness initiative that addresses physical and mental health in underserved communities. The project focuses on menstrual health awareness, general health education, and community wellbeing through workshops, camps, and outreach activities.',
    impact: ['Menstrual health awareness sessions conducted', 'Community health workshops organized', 'Reached underserved women and communities', 'Health literacy improved across participants']
  },
  {
    name: 'Speaker Series',
    year: '2025-26',
    summary: '9 episodes, 800+ participants, 35+ collaborating clubs. Topics: networking, branding, filmmaking, entrepreneurship, tech, fitness, global trade.',
    icon: Mic,
    image: 'https://i.postimg.cc/qMSVfkNm/IMG-20260502-WA0079.jpg',
    committee: 'Professional Service',
    date: 'July 2025 – Ongoing',
    venue: 'Online – Google Meet',
    description: 'The Speaker Series is a structured monthly initiative featuring industry experts delivering knowledge sessions followed by audience interaction. Each session was conducted with 8–16 collaborating clubs ensuring wider reach. Topics covered networking, brand management, filmmaking, entrepreneurship, technology, fitness, and global trade.',
    impact: ['9 expert-led sessions conducted', '800+ participants engaged', '35+ collaborating clubs across districts and internationally', 'Topics: networking, branding, film, entrepreneurship, tech, fitness, trade', 'Clubs from Nepal, India across multiple districts']
  }
];

const newInitiatives = [
  {
    title: 'Kreeda Habba',
    description: 'Sports day at Honda Stadium Malur. 800+ children from 15 government schools competed across multiple sports.',
    status: 'Completed',
    committee: 'Partners in Service'
  },
  {
    title: 'Global-Quest',
    description: 'Cross-cultural exchange series with clubs from Nepal, Sri Lanka, Ethiopia, Haiti, and Dubai across 4 episodes.',
    status: 'Completed',
    committee: 'International Service'
  },
  {
    title: 'Mahadaan 11.0',
    description: 'Massive blood donation drive supported by 20+ institutions to save lives and support government hospitals.',
    status: 'Active',
    committee: 'Community Service'
  },
  {
    title: 'Runway for Hope',
    description: 'Fundraising event empowering underprivileged talents through fashion and art.',
    status: 'Completed',
    committee: 'Community Service'
  },
  {
    title: 'RCB Unwrapped',
    description: 'Behind-the-scenes series spotlighting members, projects, and impact stories.',
    status: 'Active',
    committee: 'Public Relations'
  },
  {
    title: 'Bond Beyond Borders',
    description: 'Cultural exchange with Rotaract Club of Pune Pristine Paradise during Ganesh Chaturthi. 3 members traveled to Pune.',
    status: 'Completed',
    committee: 'International Service'
  }
];

const impactStats = [
  { 
    number: '21+', 
    label: 'Club Service', 
    description: 'Projects Completed',
    icon: TrendingUp 
  },
  { 
    number: '11+', 
    label: 'Community Service', 
    description: 'Projects Completed',
    icon: Heart 
  },
  { 
    number: '9+', 
    label: 'Professional Service', 
    description: 'Projects Completed',
    icon: Lightbulb 
  },
  { 
    number: '11+', 
    label: 'International Service', 
    description: 'Projects Completed',
    icon: Globe2 
  },
  { 
    number: '5+', 
    label: 'Public Relations', 
    description: 'Projects Completed',
    icon: TrendingUp 
  }
];

const allProjectsByAvenue = [
  {
    avenue: 'CLUB SERVICE',
    directors: 'Rtr. Nandini Vikram | Rtr. Nishitha Bhandary',
    count: 21,
    projects: [
      { name: 'Multiverse – Think Fast', description: 'Ice-breaker session for all members' },
      { name: 'Charter Day Celebrations', description: '57th Charter Day quiz and cake cutting' },
      { name: 'Genesis – Installation Ceremony', description: '180+ attendees, 26 new members inducted' },
      { name: 'Bet You Can', description: 'Snooker team bonding at Lulu Mall' },
      { name: 'Halloween Night', description: 'Costume party, potluck and games' },
      { name: 'Special Christmas with Special Kids 7.0', description: 'Flagship — Vathsalyam HAL School' },
      { name: 'Jingle Mingle', description: 'Joint meet with RaC Nava Chaitanya and RaC Mandya' },
      { name: 'Valentine\'s Day Celebrations', description: 'Anonymous letters activity' },
      { name: 'Game Night – World Rotaract Week', description: 'Pictionary and games' },
      { name: 'Luminos', description: 'Club fellowship and bonding event' },
      { name: 'Tribal Connect', description: 'Cultural connect with tribal communities' },
      { name: 'Sankranthi Celebrations', description: 'Festive celebration for members' },
      { name: 'Safari – K Gudi', description: 'Club outing to K Gudi wildlife sanctuary' },
      { name: 'Payana – Club Outing', description: 'Group outing and bonding activity' },
      { name: 'RCB Socials', description: 'Club social events and member engagement' },
      { name: 'Leadership Decoded', description: 'Leadership mentorship program' },
      { name: 'Her Lens, Her Truth', description: 'Women\'s storytelling and photography' },
      { name: 'Diwali Fundraiser', description: 'Festive fundraising event' },
      { name: 'Arcade Day Out', description: 'Fun gaming outing for members' },
      { name: 'World Cup Screening', description: 'Community cricket screening event' },
      { name: 'VIRAANG', description: 'Social causes and community impact project' }
    ]
  },
  {
    avenue: 'COMMUNITY SERVICE',
    directors: 'Rtr. Sasritha Reddy | Rtr. Varshini M | Rtr. Sri Lakshmi R',
    count: 11,
    projects: [
      { name: 'Krishi Mitra', description: 'Farmer sustainability workshops and rural outreach' },
      { name: 'Shubha Soukhya', description: 'Holistic health and menstrual health awareness' },
      { name: 'Arogya Health Camp', description: 'Community healthcare and health awareness' },
      { name: 'Dental Camp', description: 'Free dental checkup camp for underserved communities' },
      { name: 'Mahadaan 11.0', description: 'Blood donation drive supported by 20+ institutions' },
      { name: 'Mithai ka Dabba', description: 'Sweet distribution initiative for communities' },
      { name: 'Saree Donation Drive', description: 'Saree donation for underprivileged women' },
      { name: 'Fist of Hope', description: 'Community support and empowerment initiative' },
      { name: 'Good Touch Bad Touch', description: 'Child safety awareness program' },
      { name: 'Sitara', description: 'Community outreach and support project' },
      { name: 'Orbit and Art', description: 'Creative and artistic community engagement' }
    ]
  },
  {
    avenue: 'PROFESSIONAL SERVICE',
    directors: 'Rtr. Aarna Rajesh Gupta | Rtr. Anusha DM',
    count: 9,
    projects: [
      { name: 'Stars of Speech 2.0', description: '240 students, 2 schools, 500+ volunteer hours' },
      { name: 'Speaker Series', description: '9 episodes, 800+ participants, 35+ collaborating clubs' },
      { name: 'Build for Bengaluru Hackathon', description: '2000+ registrations from 76+ cities across India' },
      { name: 'RotoQuiz 66th edition', description: '200+ colleges, 400+ students' },
      { name: 'Model United Nations', description: '450+ participants, 5 committees' },
      { name: 'INTACH National Heritage Quiz', description: '130+ students, winner to National Finals New Delhi' },
      { name: 'RYLA – B.R. Hills', description: '35+ tribal students, 3-day leadership program' },
      { name: 'L.E.A.D 1.0', description: 'Full-day BOD leadership training' },
      { name: 'L.E.A.D 2.0', description: 'Avenue-specific virtual training, 22 participants' }
    ]
  },
  {
    avenue: 'INTERNATIONAL SERVICE',
    directors: 'Rtr. Sahana Padmanabha | Rtr. Sam Angelo | Rtr. Roopashree',
    count: 11,
    projects: [
      { name: 'Global-Quest Ep. 1', description: 'Sri Lanka, Nepal, India — 23 participants' },
      { name: 'Global-Quest Ep. 2', description: 'Ethiopia, Odisha, Coimbatore — 21 participants' },
      { name: 'Global-Quest Ep. 3', description: 'Haiti, Gwalior, Pune — 22 participants' },
      { name: 'Global-Quest Ep. 4', description: 'Delhi, Bicholim — 11 participants' },
      { name: 'Twinship Agreement – Dillibazar Kathmandu', description: 'Formal sister club Nepal' },
      { name: 'Flag Exchange – Dubai Cosmopolitan', description: 'International cultural exchange' },
      { name: 'Joint Meeting – Acropolis', description: 'Inter-club virtual collaboration' },
      { name: 'Joint Meet with RaC Pune', description: 'Inter-club collaboration and fellowship' },
      { name: 'ICYE – Bond Beyond Borders', description: 'Ganesh Chaturthi cultural exchange in Pune' },
      { name: 'Anubandha 2.0 – Food Donation', description: '150+ people fed across India and Sri Lanka' },
      { name: 'Mic Drop 4.0', description: 'Live social media creative showcase' }
    ]
  },
  {
    avenue: 'INTERACT',
    directors: 'Rotaract Club of Bangalore',
    count: 10,
    projects: [
      { name: 'RBV Mentorship and Training', description: 'Mentorship program for Interact club' },
      { name: 'RBV Board Orientation', description: 'Orientation for Interact board members' },
      { name: 'Orientation of Flora', description: 'Orientation session for Flora Interact club' },
      { name: 'Krishna Janmashtami', description: 'Festive celebration with Interact members' },
      { name: 'Joint Project with Interact', description: 'Collaborative service project' },
      { name: 'Installation of Flora', description: 'Installation ceremony for Flora Interact' },
      { name: 'Initiated Collaboration', description: 'New inter-club collaboration initiated' },
      { name: 'Induction of Christine', description: 'New member induction ceremony' },
      { name: 'Independence Day at RBV', description: 'Independence Day celebration at RBV' },
      { name: 'Charter Installation', description: 'Charter installation ceremony' }
    ]
  },
  {
    avenue: 'DISTRICT',
    directors: 'RI District 3190 / 3191 / 3192',
    count: 25,
    projects: [
      { name: 'Zonal Trek', description: 'District zonal trekking activity' },
      { name: 'Zonal Meet', description: 'District zonal meeting' },
      { name: 'Online Zonal Meet', description: 'Virtual district zonal meeting' },
      { name: 'Offline Zonal Meet', description: 'In-person district zonal meeting' },
      { name: 'Youth Service Day', description: 'District-level youth service initiative' },
      { name: 'Siriganada Sambrama', description: 'District cultural event' },
      { name: 'Satkaar Summit', description: 'District recognition summit' },
      { name: 'Samachara with Sanjay', description: 'District interaction session' },
      { name: 'Rotacamp', description: 'District Rotaract camping event' },
      { name: 'Ride to RI District 3000', description: 'Inter-district ride participation' },
      { name: 'RIDE by RI District 3150', description: 'District ride event' },
      { name: 'Reporting Session', description: 'District reporting and review session' },
      { name: 'President Secretary Meet', description: 'District PS meeting' },
      { name: 'Padho Bharath', description: 'District literacy initiative' },
      { name: 'Leapsat', description: 'District leadership program' },
      { name: 'Installation', description: 'District installation ceremony' },
      { name: 'ICGF', description: 'Inter-city Gathering and Fellowship' },
      { name: 'Hosted Sanchara', description: 'Hosted district travel event' },
      { name: 'Hosted President Secretary Meeting', description: 'Hosted district PS meet' },
      { name: 'Hosted 4th Zonal Meet', description: 'Hosted district zonal meeting' },
      { name: 'End Polio Walkathon', description: 'District polio awareness walkathon' },
      { name: 'Conference RI District', description: 'District conference participation' },
      { name: 'COLS', description: 'District conference of leaders and secretaries' },
      { name: 'Christmas Celebrations', description: 'District Christmas celebration' },
      { name: '3141 Ride Participation', description: 'Participated in RI District 3141 ride' }
    ]
  },
  {
    avenue: 'ECOPACT',
    directors: 'Sustainability Initiative',
    count: 1,
    projects: [
      { name: 'Zero Waste BR Hills', description: 'Zero waste initiative at B.R. Hills' }
    ]
  },
  {
    avenue: 'GLOBAL',
    directors: 'International Outreach',
    count: 7,
    projects: [
      { name: 'Unite For Good – Summit', description: 'Global youth summit participation' },
      { name: 'Searic Summit', description: 'International Rotaract summit' },
      { name: 'Rotasia', description: 'Pan-Asia Rotaract conference' },
      { name: 'Global Peace Summit', description: 'International peace-focused summit' },
      { name: 'Installations Attended', description: 'Attended international installations' },
      { name: 'LEAD', description: 'Global leadership program participation' },
      { name: 'BODs and GBMs', description: 'Attended international BOD and GBM meetings' }
    ]
  },
  {
    avenue: 'COLLABORATIONS',
    directors: 'Partners in Impact',
    count: 23,
    projects: [
      { name: 'Work Life Balance', description: 'Collaborative wellness session' },
      { name: 'Speak Easy', description: 'Public speaking collaboration' },
      { name: 'Shero', description: 'Female empowerment collaboration' },
      { name: 'Sanskriti', description: 'Cultural exchange collaboration' },
      { name: 'Rotaract Stories', description: 'Storytelling initiative with partner clubs' },
      { name: 'Rotaract District 3030', description: 'Collaboration with District 3030' },
      { name: 'RedforRespect', description: 'Anti-violence awareness collaboration' },
      { name: 'Rac Surana College', description: 'Joint project with Surana College' },
      { name: 'Project Warmth for All', description: 'Blanket donation collaboration' },
      { name: 'Pink Pulse', description: 'Breast cancer awareness collaboration' },
      { name: 'Pehraav 2.0', description: 'Cultural fashion show collaboration' },
      { name: 'MOM V7.0', description: 'Mega event collaboration' },
      { name: 'Know Your Rights 2.0', description: 'Legal awareness collaboration' },
      { name: 'Jivaniya', description: 'Mental health awareness collaboration' },
      { name: 'GenAI Unboxed', description: 'AI awareness session collaboration' },
      { name: 'Ganesthothsava 4.0', description: 'Ganesh festival collaboration' },
      { name: 'Festival of Lights – Joint', description: 'Diwali joint celebration' },
      { name: 'Falcon Friday 2.0', description: 'Joint fellowship event' },
      { name: 'Eunoia', description: 'Mental wellness creative collaboration' },
      { name: 'DEI Decoded', description: 'Diversity equity inclusion awareness' },
      { name: 'Cyber Safe', description: 'Cybersecurity awareness collaboration' },
      { name: 'Cervical Cancer Awareness', description: 'Health literacy collaboration' },
      { name: 'Aqua Alert', description: 'Water conservation awareness collaboration' }
    ]
  },
  {
    avenue: 'PUBLIC RELATIONS',
    directors: 'Rtr. Nakshatra Suroshi | Rtr. Akshaya R | Rtr. Venkatesh S K',
    count: 5,
    projects: [
      { name: 'When Wildlife Thrives', description: 'Wildlife awareness content series' },
      { name: 'Walking Wonders 2.0', description: 'Nature walk documentation series' },
      { name: 'Siblings Day', description: 'Siblings Day celebration content' },
      { name: 'Offline Membership Drive', description: 'On-ground membership campaign' },
      { name: 'Navarathri Tales', description: 'Navarathri cultural content series' }
    ]
  }
];

const avenueColors: Record<string, string> = {
  'CLUB SERVICE': '#99004d',        'Club Service': '#99004d',
  'COMMUNITY SERVICE': '#059669',   'Community Service': '#059669',
  'PROFESSIONAL SERVICE': '#4c1d95','Professional Service': '#4c1d95',
  'INTERNATIONAL SERVICE': '#dc2626','International Service': '#dc2626',
  'INTERACT': '#d97706',            'Interact': '#d97706',
  'DISTRICT': '#0369a1',            'District': '#0369a1',
  'ECOPACT': '#166534',             'Ecopact': '#166534',
  'GLOBAL': '#7c3aed',              'Global': '#7c3aed',
  'COLLABORATIONS': '#be185d',      'Collaborations': '#be185d',
  'PUBLIC RELATIONS': '#0f766e',    'Public Relations': '#0f766e',
  'All': '#99004d',
};

const archiveFilterTabs = [
  'All','Club Service','Community Service','Professional Service',
  'International Service','Interact','District','Ecopact','Global',
  'Collaborations','Public Relations',
];

const avenueKeyMap: Record<string, string> = {
  'Club Service': 'CLUB SERVICE',
  'Community Service': 'COMMUNITY SERVICE',
  'Professional Service': 'PROFESSIONAL SERVICE',
  'International Service': 'INTERNATIONAL SERVICE',
  'Interact': 'INTERACT',
  'District': 'DISTRICT',
  'Ecopact': 'ECOPACT',
  'Global': 'GLOBAL',
  'Collaborations': 'COLLABORATIONS',
  'Public Relations': 'PUBLIC RELATIONS',
};

const AnimatedImpactStat: React.FC<{ 
  number: string; 
  label: string; 
  description: string;
  icon: React.ElementType; 
  index: number;
}> = ({ number, label, description, icon: Icon, index }) => {
  // Parse different number formats
  let numericValue = 0;
  let suffix = '';
  
  if (number.includes('L+')) {
    numericValue = parseInt(number.replace(/[^\d]/g, '')) * 100000; // Convert lakhs
    suffix = 'L+';
  } else if (number.includes('+')) {
    numericValue = parseInt(number.replace(/[^\d]/g, ''));
    suffix = '+';
  } else {
    numericValue = parseInt(number.replace(/[^\d]/g, ''));
    suffix = number.replace(/[\d]/g, '');
  }
  
  const { count, elementRef } = useCounter({ 
    end: numericValue,
    duration: 2500 + (index * 300) // Stagger animations
  });

  // Format the display value
  const formatCount = (value: number) => {
    if (suffix === 'L+') {
      return `₹${(value / 100000).toFixed(0)}L+`;
    }
    return `${value.toLocaleString()}${suffix}`;
  };

  return (
    <div 
      ref={elementRef}
      className="card text-center group"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="relative mb-6">
        <div className="w-20 h-20 mx-auto bg-gradient-to-br from-magenta-500/20 to-purple-600/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
             style={{ background: 'linear-gradient(135deg, rgba(153, 0, 77, 0.2) 0%, rgba(76, 29, 149, 0.2) 100%)' }}>
          <Icon className="w-10 h-10" style={{ color: '#99004d' }} />
        </div>
      </div>
      <h3 className="text-4xl font-bold mb-2" style={{ color: '#ffffff', fontWeight: '700' }}>
        {formatCount(count)}
      </h3>
      <p className="font-medium mb-1" style={{ color: '#cccccc' }}>
        {label}
      </p>
      <p className="text-sm" style={{ color: '#888888' }}>
        {description}
      </p>
    </div>
  );
};

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [isTransitioning, setIsTransitioning] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [archiveFilter, setArchiveFilter] = useState('All');

  // Load filter from localStorage on component mount
  useEffect(() => {
    const savedFilter = localStorage.getItem('projectsFilter');
    if (savedFilter && filterTabs.includes(savedFilter)) {
      setActiveFilter(savedFilter);
    }
  }, []);

  // Handle filter change with transition effect
  const handleFilterChange = (newFilter: string) => {
    if (newFilter === activeFilter) return;
    
    setIsTransitioning(true);
    
    setTimeout(() => {
      setActiveFilter(newFilter);
      localStorage.setItem('projectsFilter', newFilter);
      setIsTransitioning(false);
    }, 150);
  };

  const getCommitteeColor = (committee: string) => {
    switch (committee) {
      case 'Community Service':
        return '#99004d';
      case 'Professional Service':
        return '#4c1d95';
      case 'International Service':
        return '#dc2626';
      case 'Public Relations':
        return '#059669';
      case 'Partners in Service':
        return '#7c3aed';
      default:
        return '#99004d';
    }
  };

  const filteredFlagshipProjects = activeFilter === 'All' 
    ? flagshipProjects 
    : flagshipProjects.filter(project => project.committee === activeFilter);

  const filteredNewInitiatives = activeFilter === 'All'
    ? newInitiatives
    : newInitiatives.filter(initiative => initiative.committee === activeFilter);

  return (
    <PageTransition>
      <div className="pt-20">
        {/* Header */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-16">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl mb-6 px-4" 
                style={{ 
                  color: '#ffffff', 
                  fontWeight: '700', 
                  textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' 
                }}>
              Our <span style={{ color: '#99004d' }}>Projects</span>
            </h1>
            <p className="text-base sm:text-xl max-w-4xl mx-auto px-4" style={{ color: '#cccccc' }}>
              Transforming communities through innovative service projects and sustainable impact initiatives
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="pb-8">
        <div className="container">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4 max-w-4xl mx-auto px-4">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => handleFilterChange(tab)}
                className={`px-3 sm:px-6 py-2 sm:py-3 rounded-full font-medium transition-all duration-300 filter-tab text-xs sm:text-sm ${
                  activeFilter === tab 
                    ? 'active' 
                    : ''
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Projects */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl mb-6 px-4" 
                style={{ 
                  color: '#ffffff', 
                  fontWeight: '700', 
                  textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' 
                }}>
              Flagship <span style={{ color: '#99004d' }}>Projects</span>
            </h2>
          </div>

          <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto transition-all duration-300 ${
            isTransitioning ? 'opacity-50 scale-95' : 'opacity-100 scale-100'
          } px-4`}>
            {filteredFlagshipProjects.map((project, index) => (
              <div 
                key={index}
                className="card group relative transform transition-all duration-500 hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden rounded-xl mb-6">
                  <img 
                    src={project.image} 
                    alt={project.name}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <project.icon className="w-8 h-8" style={{ color: '#99004d' }} />
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-magenta-500 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold"
                          style={{ backgroundColor: '#99004d' }}>
                      {project.year}
                    </span>
                  </div>
                </div>
                
                <h3 className="text-xl sm:text-2xl mb-4" style={{ color: '#ffffff', fontWeight: '700' }}>
                  {project.name}
                </h3>
                <p className="leading-relaxed mb-4 text-sm sm:text-base" style={{ color: '#cccccc' }}>
                  {project.summary}
                </p>
                
                {/* Committee Tag */}
                <div className="absolute bottom-4 right-4">
                  <span 
                    className="text-xs px-2 py-1 rounded-full text-white font-medium hidden sm:inline"
                    style={{ backgroundColor: getCommitteeColor(project.committee) }}
                  >
                    {project.committee}
                  </span>
                </div>
                
                <div className="mt-6">
                  <button 
                     onClick={() => setSelectedProject(project)}
                     className="text-magenta-400 hover:text-magenta-300 font-semibold flex items-center space-x-2 transition-colors duration-300 no-underline text-sm sm:text-base bg-transparent border-none p-0 cursor-pointer"
                     style={{ color: '#99004d' }}>
                    <span>Learn More</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Initiatives */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl mb-6 px-4" 
                style={{ 
                  color: '#ffffff', 
                  fontWeight: '700', 
                  textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' 
                }}>
              New <span style={{ color: '#99004d' }}>Initiatives</span>
            </h2>
          </div>

          <div className={`grid md:grid-cols-2 gap-10 max-w-6xl mx-auto transition-all duration-300 ${
            isTransitioning ? 'opacity-50 scale-95' : 'opacity-100 scale-100'
          } px-4`}>
            {filteredNewInitiatives.map((initiative, index) => (
              <div 
                key={index}
                className="card relative transform transition-all duration-500 hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl sm:text-2xl" style={{ color: '#ffffff', fontWeight: '700' }}>
                    {initiative.title}
                  </h3>
                  <span className="bg-green-500/20 text-green-400 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold">
                    {initiative.status}
                  </span>
                </div>
                <p className="leading-relaxed mb-4 text-sm sm:text-base" style={{ color: '#cccccc' }}>
                  {initiative.description}
                </p>
                
                {/* Committee Tag */}
                <div className="absolute bottom-4 right-4">
                  <span 
                    className="text-xs px-2 py-1 rounded-full text-white font-medium hidden sm:inline"
                    style={{ backgroundColor: getCommitteeColor(initiative.committee) }}
                  >
                    {initiative.committee}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl mb-6 px-4" 
                style={{ 
                  color: '#ffffff', 
                  fontWeight: '700', 
                  textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' 
                }}>
              Our <span style={{ color: '#99004d' }}>Impact</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-10 max-w-7xl mx-auto px-4">
            {impactStats.map((stat, index) => (
              <AnimatedImpactStat
                key={index}
                number={stat.number}
                label={stat.label}
                description={stat.description}
                icon={stat.icon}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Project Archive — Avenue Explorer */}
      <section id="all-projects" className="section-padding border-t border-white/10">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-5xl font-bold mb-4" style={{ color: '#ffffff' }}>
              Project Archive — <span style={{ color: '#99004d' }}>RY 2025-26</span>
            </h2>
            <p className="text-xl" style={{ color: '#888888' }}>115+ projects across 10 avenues this year</p>
          </div>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto mb-10 px-4">
            <div className="relative">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: '#666' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search any project..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-10 py-4 rounded-2xl text-white placeholder-gray-500 outline-none transition-all duration-300"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', fontSize: '1rem' }}
                onFocus={e => { e.currentTarget.style.borderColor = '#99004d'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(153,0,77,0.15)'; }}
                onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.boxShadow = 'none'; }}
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors text-lg leading-none bg-transparent border-none cursor-pointer">✕</button>
              )}
            </div>
          </div>

          {/* Archive Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12 px-4">
            {archiveFilterTabs.map(tab => {
              const tabColor = avenueColors[tab] || '#99004d';
              const isActive = archiveFilter === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setArchiveFilter(tab)}
                  className="px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300"
                  style={{
                    background: isActive ? tabColor : 'transparent',
                    border: `1px solid ${tabColor}`,
                    color: isActive ? '#fff' : tabColor,
                    boxShadow: isActive ? `0 0 14px ${tabColor}66` : 'none',
                  }}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Avenue Blocks */}
          <div className="max-w-6xl mx-auto px-4 space-y-8">
            {allProjectsByAvenue
              .filter(avenue => archiveFilter === 'All' || avenue.avenue === avenueKeyMap[archiveFilter])
              .map(avenue => {
                const color = avenueColors[avenue.avenue] || '#99004d';
                const q = searchQuery.toLowerCase();
                const hasMatch = !q || avenue.projects.some(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
                if (!hasMatch) return null;
                return (
                  <div key={avenue.avenue} className="rounded-2xl overflow-hidden" style={{ border: `1px solid ${color}28`, background: 'rgba(255,255,255,0.02)' }}>
                    {/* Avenue Header */}
                    <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: `1px solid ${color}22`, background: `${color}0f` }}>
                      <div>
                        <h3 className="text-base font-bold tracking-widest uppercase" style={{ color }}>{avenue.avenue}</h3>
                        {avenue.directors && <p className="text-xs mt-0.5 uppercase tracking-wider" style={{ color: '#555' }}>{avenue.directors}</p>}
                      </div>
                      <span className="text-xs font-bold px-3 py-1 rounded-full" style={{ background: `${color}22`, color, border: `1px solid ${color}44` }}>
                        {avenue.count} projects
                      </span>
                    </div>
                    {/* Pills */}
                    <div className="px-6 py-6 flex flex-wrap gap-3">
                      {avenue.projects.map((project, pIdx) => {
                        const isMatch = !q || project.name.toLowerCase().includes(q) || project.description.toLowerCase().includes(q);
                        return (
                          <div key={pIdx} className="relative group">
                            <span
                              className="inline-block px-4 py-2 rounded-full text-sm font-medium cursor-default select-none"
                              style={{
                                background: isMatch ? `${color}1a` : 'rgba(255,255,255,0.02)',
                                border: `1px solid ${isMatch ? color + '50' : 'rgba(255,255,255,0.05)'}`,
                                color: isMatch ? '#e5e5e5' : '#333',
                                transition: 'all 0.25s ease',
                              }}
                              onMouseEnter={e => {
                                if (!isMatch) return;
                                (e.currentTarget as HTMLElement).style.background = `${color}33`;
                                (e.currentTarget as HTMLElement).style.borderColor = color;
                                (e.currentTarget as HTMLElement).style.boxShadow = `0 0 18px ${color}55`;
                                (e.currentTarget as HTMLElement).style.color = '#fff';
                              }}
                              onMouseLeave={e => {
                                (e.currentTarget as HTMLElement).style.background = isMatch ? `${color}1a` : 'rgba(255,255,255,0.02)';
                                (e.currentTarget as HTMLElement).style.borderColor = isMatch ? `${color}50` : 'rgba(255,255,255,0.05)';
                                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                                (e.currentTarget as HTMLElement).style.color = isMatch ? '#e5e5e5' : '#333';
                              }}
                            >
                              {project.name}
                            </span>
                            {/* Tooltip */}
                            {project.description && (
                              <div
                                className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 rounded-xl text-xs text-center pointer-events-none z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                                style={{ background: 'rgba(10,0,14,0.97)', border: `1px solid ${color}44`, boxShadow: `0 6px 24px rgba(0,0,0,0.7)`, color: '#ccc', whiteSpace: 'normal', minWidth: '160px', maxWidth: '220px' }}
                              >
                                {project.description}
                                <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0" style={{ borderLeft: '5px solid transparent', borderRight: '5px solid transparent', borderTop: `5px solid ${color}44` }} />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            {/* Empty state */}
            {searchQuery && !allProjectsByAvenue.some(a => a.projects.some(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase()))) && (
              <div className="text-center py-16" style={{ color: '#555' }}>
                <p className="text-2xl mb-2">🔍</p>
                <p>No projects match &ldquo;{searchQuery}&rdquo;</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {selectedProject && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.85)' }}
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="relative max-w-2xl w-full rounded-2xl overflow-hidden shadow-2xl"
            style={{ background: '#0d0010', border: '1px solid rgba(153,0,77,0.3)', maxHeight: '90vh', overflowY: 'auto' }}
            onClick={e => e.stopPropagation()}
          >
            <img 
              src={selectedProject.image} 
              alt={selectedProject.name}
              style={{ width: '100%', height: '250px', objectFit: 'cover' }}
            />
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors"
              style={{ background: 'rgba(0,0,0,0.7)', border: 'none', color: 'white', width: '36px', height: '36px', fontSize: '24px', cursor: 'pointer', zIndex: 10 }}
            >
              &times;
            </button>
            <div style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }} className="flex-col sm:flex-row gap-2">
                <h2 style={{ color: '#ffffff', fontSize: '1.8rem', fontWeight: '700', margin: 0 }}>
                  {selectedProject.name}
                </h2>
                <span style={{ background: '#99004d', color: 'white', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', whiteSpace: 'nowrap' }}>
                  {selectedProject.committee}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                <span style={{ color: '#cccccc', fontSize: '0.9rem' }}>📅 {selectedProject.date}</span>
                <span style={{ color: '#cccccc', fontSize: '0.9rem' }}>📍 {selectedProject.venue}</span>
              </div>
              <p style={{ color: '#cccccc', lineHeight: '1.7', marginBottom: '1.5rem' }}>
                {selectedProject.description}
              </p>
              <div style={{ background: 'rgba(153,0,77,0.1)', border: '1px solid rgba(153,0,77,0.2)', borderRadius: '12px', padding: '1.5rem' }}>
                <h4 style={{ color: '#99004d', fontWeight: '700', marginBottom: '1rem', fontSize: '1rem' }}>
                  Impact
                </h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {selectedProject.impact.map((item: string, i: number) => (
                    <li key={i} style={{ color: '#ffffff', padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.95rem' }}>
                      ✦ {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
      </div>
    </PageTransition>
  );
};

export default Projects;