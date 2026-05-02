import React, { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, Linkedin, Send, Facebook } from 'lucide-react';

// X (Twitter) Icon Component
const XIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const ContactUs: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create email content
    const subject = encodeURIComponent('New Contact Form Submission from Rotaract Bangalore Website');
    const body = encodeURIComponent(`
Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}

---
Sent from Rotaract Club of Bangalore website contact form
    `);
    
    // Open default email client
    window.location.href = `mailto:rcbsecretariat2526@gmail.com?subject=${subject}&body=${body}`;
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      message: ''
    });
  };

  return (
    <section className="section-padding" id="contact">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl mb-6 px-4" 
              style={{ 
                color: '#ffffff', 
                fontWeight: '700', 
                textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' 
              }}>
            Let's Connect With <span style={{ color: '#99004d' }}>Team Uttishtha</span>
          </h2>
          <p className="text-base sm:text-xl max-w-3xl mx-auto px-4" style={{ color: '#cccccc' }}>
            Whether you're curious, a future member, or potential partner — we'd love to hear from you.
          </p>
        </div>

        {/* Contact Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-16 max-w-7xl mx-auto px-4">
          {/* Left Side - Contact Details */}
          <div className="space-y-8">
            <div className="contact-card">
              <h3 className="text-xl sm:text-2xl mb-8" 
                  style={{ 
                    color: '#ffffff', 
                    fontWeight: '700', 
                    textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' 
                  }}>
                Get In Touch
              </h3>
              
              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-gradient-to-br from-magenta-500/20 to-purple-600/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                       style={{ background: 'linear-gradient(135deg, rgba(153, 0, 77, 0.2) 0%, rgba(76, 29, 149, 0.2) 100%)' }}>
                    <Mail className="w-6 h-6" style={{ color: '#99004d' }} />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-medium" style={{ color: '#cccccc' }}>Email</p>
                    <a href="mailto:rcbsecretariat2526@gmail.com" 
                       className="text-sm sm:text-lg font-semibold hover:text-magenta-400 transition-colors duration-300 break-all"
                       style={{ color: '#ffffff' }}
                       onMouseEnter={(e) => e.currentTarget.style.color = '#99004d'}
                       onMouseLeave={(e) => e.currentTarget.style.color = '#ffffff'}>
                      rcbsecretariat2526@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone 1 */}
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-gradient-to-br from-magenta-500/20 to-purple-600/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                       style={{ background: 'linear-gradient(135deg, rgba(153, 0, 77, 0.2) 0%, rgba(76, 29, 149, 0.2) 100%)' }}>
                    <Phone className="w-6 h-6" style={{ color: '#99004d' }} />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-medium" style={{ color: '#cccccc' }}>Phone</p>
                    <a href="tel:+919626364363" 
                       className="text-sm sm:text-lg font-semibold hover:text-magenta-400 transition-colors duration-300"
                       style={{ color: '#ffffff' }}
                       onMouseEnter={(e) => e.currentTarget.style.color = '#99004d'}
                       onMouseLeave={(e) => e.currentTarget.style.color = '#ffffff'}>
                      +91 96263 64363
                    </a>
                  </div>
                </div>

                {/* Phone 2 */}
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-gradient-to-br from-magenta-500/20 to-purple-600/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                       style={{ background: 'linear-gradient(135deg, rgba(153, 0, 77, 0.2) 0%, rgba(76, 29, 149, 0.2) 100%)' }}>
                    <Phone className="w-6 h-6" style={{ color: '#99004d' }} />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-medium" style={{ color: '#cccccc' }}>Phone</p>
                    <a href="tel:+917760090826" 
                       className="text-sm sm:text-lg font-semibold hover:text-magenta-400 transition-colors duration-300"
                       style={{ color: '#ffffff' }}
                       onMouseEnter={(e) => e.currentTarget.style.color = '#99004d'}
                       onMouseLeave={(e) => e.currentTarget.style.color = '#ffffff'}>
                      +91 77600 90826
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-gradient-to-br from-magenta-500/20 to-purple-600/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                       style={{ background: 'linear-gradient(135deg, rgba(153, 0, 77, 0.2) 0%, rgba(76, 29, 149, 0.2) 100%)' }}>
                    <MapPin className="w-6 h-6" style={{ color: '#99004d' }} />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-medium" style={{ color: '#cccccc' }}>Location</p>
                    <p className="text-sm sm:text-lg font-semibold" style={{ color: '#ffffff' }}>
                      Rotary House of Friendship, 20, Lavelle Road, Shanthala Nagar, Ashok Nagar, Bengaluru, Karnataka 560001
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="mt-10 pt-8 border-t border-gray-700">
                <h4 className="text-base sm:text-lg mb-6" 
                    style={{ 
                      color: '#ffffff', 
                      fontWeight: '600', 
                      textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' 
                    }}>
                  Follow Us
                </h4>
                <div className="flex flex-wrap gap-3 sm:space-x-4">
                  <a href="https://www.instagram.com/rotaractclubofbangalore?igsh=aTh4czY4c3lzZTF5" target="_blank" rel="noopener noreferrer" className="social-icon">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="#" target="_blank" rel="noopener noreferrer" className="social-icon" title="Coming Soon">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="#" target="_blank" rel="noopener noreferrer" className="social-icon" title="Coming Soon">
                    <XIcon className="w-5 h-5" />
                  </a>
                  <a href="#" target="_blank" rel="noopener noreferrer" className="social-icon" title="Coming Soon">
                    <Facebook className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="space-y-8">
            <div className="contact-card">
              <h3 className="text-xl sm:text-2xl mb-8" 
                  style={{ 
                    color: '#ffffff', 
                    fontWeight: '700', 
                    textShadow: '0 0 8px rgba(255, 255, 255, 0.1)' 
                  }}>
                Send Us a Message
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-xs sm:text-sm font-medium mb-2" style={{ color: '#cccccc' }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="contact-input"
                    placeholder="Enter your full name"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-xs sm:text-sm font-medium mb-2" style={{ color: '#cccccc' }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="contact-input"
                    placeholder="Enter your email address"
                  />
                </div>

                {/* Message Field */}
                <div>
                  <label htmlFor="message" className="block text-xs sm:text-sm font-medium mb-2" style={{ color: '#cccccc' }}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="contact-input resize-none"
                    placeholder="Tell us about your interest in joining or partnering with us..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="contact-submit-btn w-full"
                >
                  <span>Send Message</span>
                  <Send className="w-5 h-5 ml-2" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;