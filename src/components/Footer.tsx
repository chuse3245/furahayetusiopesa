import React, { useState } from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaPhone, FaEnvelope, FaMapMarkerAlt, FaHeart } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from './useLanguage';

export default function Footer() {
  const [email, setEmail] = useState<string>('');
  const navigate = useNavigate();
  const { language } = useLanguage();

  // Tafsiri za lugha
  const translations = {
    sw: {
      brandDescription: "Kuishi maisha yenye furaha, kushirikiana, na kusaidiana bila kushika pesa kama kipaumbele.",
      quickLinks: "Viungo vya Haraka",
      home: "Nyumbani",
      about: "Kuhusu Sisi",
      strategies: "Mikakati yetu",
      events: "Matukio",
      blog: "Blogu",
      ourServices: "Huduma Zetu",
      happinessTraining: "Mafunzo ya Furaha",
      communityLoans: "Mikopo ya Jamii",
      volunteerWork: "Kazi za Kujitolea",
      consultation: "Mashauriano",
      socialSupport: "Usaidizi wa Kijamii",
      contactUs: "Wasiliana Nasi",
      location: "Kigamboni, Dar es Salaam, Tanzania",
      phone: "+255 745 619 297",
      email: "info@furahayetu.org",
      newsletterTitle: "Jiandikishe kwa Taarifa Zetu",
      newsletterDescription: "Pata taarifa mpya na matukio yetu kwenye barua pepe yako.",
      emailPlaceholder: "Weka barua pepe yako",
      subscribe: "Jiandikisha",
      copyright: "© {year} Furaha Yetu Sio Pesa. Haki zote zimehifadhiwa.",
      madeWith: "Imetengenezwa kwa",
      byCommunity: "na jamii yetu",
      newsletterSuccess: "Asante kwa kujiandikisha kwa taarifa zetu! Tutakutumia barua pepe kwenye: {email}"
    },
    en: {
      brandDescription: "Living happy lives, collaborating, and helping each other without holding money as a priority.",
      quickLinks: "Quick Links",
      home: "Home",
      about: "About Us",
      strategies: "Our Strategies",
      events: "Events",
      blog: "Blog",
      ourServices: "Our Services",
      happinessTraining: "Happiness Training",
      communityLoans: "Community Loans",
      volunteerWork: "Volunteer Work",
      consultation: "Consultation",
      socialSupport: "Social Support",
      contactUs: "Contact Us",
      location: "Kigamboni, Dar es Salaam, Tanzania",
      phone: "+255 745 619 297",
      email: "info@furahayetu.org",
      newsletterTitle: "Subscribe to Our Newsletter",
      newsletterDescription: "Get the latest news and events in your email.",
      emailPlaceholder: "Enter your email",
      subscribe: "Subscribe",
      copyright: "© {year} Our Happiness Not Money. All rights reserved.",
      madeWith: "Made with",
      byCommunity: "by our community",
      newsletterSuccess: "Thank you for subscribing to our newsletter! We will send updates to: {email}"
    }
  };

  const t = translations[language as keyof typeof translations];

  const handleNewsletterSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    const successMessage = t.newsletterSuccess.replace('{email}', email);
    alert(successMessage);
    setEmail('');
  };

  const handleSocialMediaClick = (platform: string): void => {
    const socialLinks: Record<string, string> = {
      facebook: 'https://facebook.com/furahayetuciopesa',
      twitter: 'https://twitter.com/furahayetuciopesa',
      instagram: 'https://instagram.com/chuse_09',
      youtube: 'https://youtube.com/furahayetuciopesa'
    };
    
    window.open(socialLinks[platform], '_blank');
  };

  const handleQuickLinkClick = (path: string): void => {
    navigate(path);
  };

  const handlePhoneClick = (): void => {
    window.location.href = 'tel:+255745619297';
  };

  const handleEmailClick = (): void => {
    window.location.href = 'mailto:info@furahayetu.org';
  };

  const handleMapClick = (): void => {
    window.open('https://maps.google.com/?q=Kigamboni,Dar+es+Salaam,Tanzania', '_blank');
  };

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-green-500">
                {language === 'sw' ? 'Furaha Yetu' : 'Our Happiness'}
              </span> 
              <span className="text-blue-400">
                {language === 'sw' ? ' Sio Pesa' : ' Not Money'}
              </span>
            </h3>
            <p className="text-gray-400 mb-4">
              {t.brandDescription}
            </p>
            <div className="flex space-x-4">
              <button 
                onClick={() => handleSocialMediaClick('facebook')}
                className="text-gray-400 hover:text-green-500 transition-colors p-2 rounded-full hover:bg-gray-800"
                aria-label="Facebook"
              >
                <FaFacebookF size={18} />
              </button>
              <button 
                onClick={() => handleSocialMediaClick('twitter')}
                className="text-gray-400 hover:text-blue-400 transition-colors p-2 rounded-full hover:bg-gray-800"
                aria-label="Twitter"
              >
                <FaTwitter size={18} />
              </button>
              <button 
                onClick={() => handleSocialMediaClick('instagram')}
                className="text-gray-400 hover:text-pink-500 transition-colors p-2 rounded-full hover:bg-gray-800"
                aria-label="Instagram"
              >
                <FaInstagram size={18} />
              </button>
              <button 
                onClick={() => handleSocialMediaClick('youtube')}
                className="text-gray-400 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-gray-800"
                aria-label="YouTube"
              >
                <FaYoutube size={18} />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">{t.quickLinks}</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => handleQuickLinkClick('/')}
                  className="text-gray-400 hover:text-white transition-colors text-left"
                >
                  {t.home}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleQuickLinkClick('/about')}
                  className="text-gray-400 hover:text-white transition-colors text-left"
                >
                  {t.about}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleQuickLinkClick('/articles')}
                  className="text-gray-400 hover:text-white transition-colors text-left"
                >
                  {t.strategies}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleQuickLinkClick('/community')}
                  className="text-gray-400 hover:text-white transition-colors text-left"
                >
                  {t.events}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleQuickLinkClick('/blog')}
                  className="text-gray-400 hover:text-white transition-colors text-left"
                >
                  {t.blog}
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">{t.ourServices}</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => handleQuickLinkClick('/resources')}
                  className="text-gray-400 hover:text-white transition-colors text-left"
                >
                  {t.happinessTraining}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleQuickLinkClick('/donate')}
                  className="text-gray-400 hover:text-white transition-colors text-left"
                >
                  {t.communityLoans}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleQuickLinkClick('/volunteer')}
                  className="text-gray-400 hover:text-white transition-colors text-left"
                >
                  {t.volunteerWork}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleQuickLinkClick('/consultation')}
                  className="text-gray-400 hover:text-white transition-colors text-left"
                >
                  {t.consultation}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleQuickLinkClick('/support')}
                  className="text-gray-400 hover:text-white transition-colors text-left"
                >
                  {t.socialSupport}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">{t.contactUs}</h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <button 
                  onClick={handleMapClick}
                  className="flex items-start text-left hover:text-white transition-colors"
                >
                  <FaMapMarkerAlt className="text-green-500 mt-1 mr-3 flex-shrink-0" />
                  <span className="text-gray-400 hover:text-white">{t.location}</span>
                </button>
              </li>
              <li className="flex items-start">
                <button 
                  onClick={handlePhoneClick}
                  className="flex items-start text-left hover:text-white transition-colors"
                >
                  <FaPhone className="text-green-500 mt-1 mr-3 flex-shrink-0" />
                  <span className="text-gray-400 hover:text-white">{t.phone}</span>
                </button>
              </li>
              <li className="flex items-start">
                <button 
                  onClick={handleEmailClick}
                  className="flex items-start text-left hover:text-white transition-colors"
                >
                  <FaEnvelope className="text-green-500 mt-1 mr-3 flex-shrink-0" />
                  <span className="text-gray-400 hover:text-white">{t.email}</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h4 className="text-lg font-semibold mb-2">{t.newsletterTitle}</h4>
              <p className="text-gray-400">{t.newsletterDescription}</p>
            </div>
            <form onSubmit={handleNewsletterSubmit} className="flex w-full md:w-auto">
              <input 
                type="email" 
                placeholder={t.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-4 py-2 bg-gray-800 text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-green-500 w-full"
                required
              />
              <button 
                type="submit"
                className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-r-lg font-medium transition-colors"
              >
                {t.subscribe}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="bg-gray-950 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
              {t.copyright.replace('{year}', new Date().getFullYear().toString())}
            </p>
            <div className="flex items-center mt-2 md:mt-0">
              <span className="text-gray-500 text-sm mr-2">{t.madeWith}</span>
              <FaHeart className="text-red-500" />
              <span className="text-gray-500 text-sm ml-1">{t.byCommunity}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}