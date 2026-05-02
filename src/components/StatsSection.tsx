import React from 'react';
import { Users, Heart, Award, Globe, Clock } from 'lucide-react';
import { useCounter } from '../hooks/useCounter';

const AnimatedStat: React.FC<{ 
  icon: React.ElementType; 
  value: string; 
  label: string; 
  index: number;
}> = ({ icon: Icon, value, label, index }) => {
  // Extract number from value string (e.g., "500+" -> 500)
  const numericValue = parseInt(value.replace(/[^\d]/g, ''));
  const suffix = value.replace(/[\d]/g, ''); // Get the suffix like "+" or "L+"
  
  const { count, elementRef } = useCounter({ 
    end: numericValue,
    duration: 2000 + (index * 200) // Stagger animations
  });

  return (
    <div 
      ref={elementRef}
      className="text-center group"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="relative mb-4">
        <div className="w-16 h-16 mx-auto bg-gradient-to-br from-magenta-500/20 to-purple-600/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
             style={{ background: 'linear-gradient(135deg, rgba(153, 0, 77, 0.2) 0%, rgba(76, 29, 149, 0.2) 100%)' }}>
          <Icon className="w-8 h-8 text-magenta-400" style={{ color: '#99004d' }} />
        </div>
      </div>
      <h3 className="text-3xl font-bold mb-2" style={{ color: '#ffffff', fontWeight: '700', textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' }}>
        {count.toLocaleString()}{suffix}
      </h3>
      <p className="font-medium" style={{ color: '#ffffff' }}>{label}</p>
    </div>
  );
};

const StatsSection: React.FC = () => {
  const stats = [
    { icon: Clock, value: '3000+', label: 'Volunteer Hours' },
    { icon: Heart, value: '5000+', label: 'Lives Impacted' },
    { icon: Globe, value: '50+', label: 'Collaborations' },
    { icon: Users, value: '60+', label: 'Active Members' },
    { icon: Award, value: '25+', label: 'Projects Completed' }
  ];

  return (
    <section className="section-padding">
      <div className="container">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-8 lg:gap-10 max-w-7xl mx-auto">
          {stats.map((stat, index) => (
            <AnimatedStat
              key={index}
              icon={stat.icon}
              value={stat.value}
              label={stat.label}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;