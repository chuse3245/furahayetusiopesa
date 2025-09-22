import { useState } from "react";
import type { FormEvent, ChangeEvent } from "react";
import { FaSmile, FaUsers, FaHeart, FaHandsHelping, FaArrowRight, FaQuoteLeft } from "react-icons/fa";
import { IoIosPeople, IoMdHappy } from "react-icons/io";
import { GiAfrica, GiThreeFriends } from "react-icons/gi";
import { useNavigate } from "react-router-dom";
import { useLanguage } from '../components/useLanguage';
import marathon from '../assets/kushirikiana.jpg';
import ceremony from '../assets/community3.jpg';
import support from '../assets/support.jpg';

export default function Home() {
  const [email, setEmail] = useState<string>("");
  const navigate = useNavigate();
  const { language } = useLanguage();

  // Tafsiri za lugha
  const translations = {
    sw: {
      heroTitle: "Furaha Yetu",
      heroTitleColored: "Sio Pesa",
      heroDescription: "Tunathamini mshikamano, upendo, na kusaidiana — kwa pamoja tunaweza kuishi maisha yenye maana na furaha zaidi.",
      startJourney: "Anza Safari Yako",
      learnMore: "Jifunze Zaidi",
      statsTitle: "Takwimu Za Jamii Yetu",
      communityMembers: "Wanajamii",
      regions: "Mikoa",
      events: "Matukio",
      happiness: "Furaha",
      foundationsTitle: "Misingi Yetu",
      foundationsDescription: "Msingi wa jumuiya yetu unatokana na maadili haya yaliyokusudiwa kuleta mabadiliko chanya",
      happinessFirst: "Furaha Kwanza",
      happinessDesc: "Kuweka furaha mbele kuliko mali na kufurahia maana halisi ya maisha.",
      unity: "Umoja",
      unityDesc: "Kujenga nguvu kwa pamoja na kushirikiana katika kutatua changamoto.",
      compassion: "Huruma",
      compassionDesc: "Kuwaelewa na kuwajali wengine kwa undani na upendo.",
      giving: "Utoaji",
      givingDesc: "Kutoa msaada wa hiari bila kutarajia malipo yoyote.",
      galleryTitle: "Jamii Yetu kwa Vitendo",
      galleryDescription: "Tunaonyesha imani yetu kwa vitendo katika maisha ya kila siku na shughuli za kijamii",
      collaboration: "Kushirikiana",
      collaborationDesc: "Wadau wakishirikiana kwenye miradi ya kijamii.",
      celebration: "Sherehe",
      celebrationDesc: "Furaha ya pamoja kupitia matukio ya utamaduni wa kijamii.",
      helpingHands: "Mikono ya Msaada",
      helpingHandsDesc: "Wajitoleaji wakisaidia wenye uhitaji.",
      testimonialsTitle: "Wanajamii Wetu Wanasema Nini?",
      testimonialsDescription: "Usikilize moja kwa moja kutoka kwa wanajamii weto waliojionea mabadiliko chanya",
      testimonial1: "“Kujiunga na Furaha Yetu Sio Pesa kunanifanya nijue furaha haiji kwa pesa pekee.”",
      testimonial2: "“Jamii hii imenisaidia kujifunza mshikamano wa kweli na thamani ya kuwasaidia wengine.”",
      testimonial3: "“Hapa nimepata marafiki wa kweli na msaada wa moyo katika wakati mgumu wa maisha yangu.”",
      memberSince: "Mwanachama tangu",
      ctaTitle: "Ungana Nasi Leo",
      ctaDescription: "Jiunge na jumuiya yetu ili kupata taarifa za matukio, hadithi za kuhamasisha, na nafasi za kujitolea.",
      emailPlaceholder: "Weka barua pepe yako",
      joinNow: "Jiunge Sasa",
      privacyNote: "Tunaahidi kutunza taarifa zako na kukuhusu tu mambo muhimu",
      newsletterSuccess: "Asante kwa kujiandikisha na barua pepe: {email}"
    },
    en: {
      heroTitle: "Our Happiness",
      heroTitleColored: "Not Money",
      heroDescription: "We value togetherness, love, and helping each other - together we can live more meaningful and happier lives.",
      startJourney: "Start Your Journey",
      learnMore: "Learn More",
      statsTitle: "Our Community Statistics",
      communityMembers: "Community Members",
      regions: "Regions",
      events: "Events",
      happiness: "Happiness",
      foundationsTitle: "Our Foundations",
      foundationsDescription: "The foundation of our community is based on these values intended to bring positive change",
      happinessFirst: "Happiness First",
      happinessDesc: "Putting happiness before wealth and enjoying the true meaning of life.",
      unity: "Unity",
      unityDesc: "Building strength together and collaborating in solving challenges.",
      compassion: "Compassion",
      compassionDesc: "Understanding and caring for others in detail and with love.",
      giving: "Giving",
      givingDesc: "Giving voluntary help without expecting any payment.",
      galleryTitle: "Our Community in Action",
      galleryDescription: "We demonstrate our faith through actions in daily life and community activities",
      collaboration: "Collaboration",
      collaborationDesc: "Stakeholders collaborating on community projects.",
      celebration: "Celebration",
      celebrationDesc: "Shared joy through community cultural events.",
      helpingHands: "Helping Hands",
      helpingHandsDesc: "Volunteers helping those in need.",
      testimonialsTitle: "What Do Our Community Members Say?",
      testimonialsDescription: "Hear directly from our community members who have experienced positive changes",
      testimonial1: "“Joining Our Happiness Not Money made me realize that happiness doesn't come from money alone.”",
      testimonial2: "“This community has helped me learn true solidarity and the value of helping others.”",
      testimonial3: "“Here I found true friends and emotional support during the difficult time of my life.”",
      memberSince: "Member since",
      ctaTitle: "Join Us Today",
      ctaDescription: "Join our community to get event information, inspiring stories, and volunteer opportunities.",
      emailPlaceholder: "Enter your email",
      joinNow: "Join Now",
      privacyNote: "We promise to protect your information and only notify you of important matters",
      newsletterSuccess: "Thank you for subscribing with email: {email}"
    }
  };

  const t = translations[language as keyof typeof translations];

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const successMessage = t.newsletterSuccess.replace('{email}', email);
    alert(successMessage);
    setEmail("");
  };

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setEmail(e.target.value);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="space-y-28">

      {/* Hero Section */}
      <section className="relative h-screen bg-cover bg-center flex items-center justify-center text-white"
        style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')" }}>
        <div className="text-center px-6 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            {t.heroTitle} <span className="text-green-400">{t.heroTitleColored}</span> 💚
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            {t.heroDescription}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => scrollToSection("gallery")}
              className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-full font-semibold shadow-lg transition transform hover:scale-105 flex items-center justify-center"
            >
              {t.startJourney} <FaArrowRight className="ml-2" />
            </button>
            <button 
              onClick={() => navigate("/about")}
              className="bg-transparent border-2 border-white hover:bg-white hover:text-green-700 px-8 py-3 rounded-full font-semibold transition"
            >
              {t.learnMore}
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-green-700 mb-8">{t.statsTitle}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { number: "5,000+", label: t.communityMembers, icon: <IoIosPeople className="text-3xl text-green-600" /> },
            { number: "12", label: t.regions, icon: <GiAfrica className="text-3xl text-green-600" /> },
            { number: "200+", label: t.events, icon: <IoMdHappy className="text-3xl text-green-600" /> },
            { number: "98%", label: t.happiness, icon: <FaSmile className="text-3xl text-green-600" /> },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-lg text-center hover:shadow-xl transition transform hover:-translate-y-1">
              <div className="flex justify-center mb-3">{stat.icon}</div>
              <h3 className="text-3xl font-bold text-green-700 mb-1">{stat.number}</h3>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features / Highlights */}
      <section className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-green-700 mb-4">{t.foundationsTitle}</h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
          {t.foundationsDescription}
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: FaSmile, title: t.happinessFirst, desc: t.happinessDesc },
            { icon: FaUsers, title: t.unity, desc: t.unityDesc },
            { icon: FaHeart, title: t.compassion, desc: t.compassionDesc },
            { icon: FaHandsHelping, title: t.giving, desc: t.givingDesc },
          ].map((feature, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-lg text-center hover:shadow-2xl transition transform hover:-translate-y-2">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="text-green-600 text-3xl" />
              </div>
              <h3 className="font-bold text-xl mb-3 text-green-800">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>
          {/* Community Gallery */}
      <section id="gallery" className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-center text-green-700 mb-4">{t.galleryTitle}</h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
          {t.galleryDescription}
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { img: marathon, title: t.collaboration, desc: t.collaborationDesc },
            { img: ceremony, title: t.celebration, desc: t.celebrationDesc },
            { img: support, title: t.helpingHands, desc: t.helpingHandsDesc },
          ].map((item, i) => (
            <div key={i} className="relative group rounded-xl overflow-hidden shadow-lg">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
              />
              <div className="absolute bottom-0 left-0 right-0">
                <div className="bg-green-600 p-4">
                  <h4 className="text-xl font-semibold text-white mb-1">{item.title}</h4>
                  <p className="text-white/95 text-sm">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials & Newsletter */}
      <section className="bg-green-50 py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-green-700 mb-4">{t.testimonialsTitle}</h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
            {t.testimonialsDescription}
          </p>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { text: t.testimonial1, author: "Amina K.", role: `${t.memberSince} 2020` },
              { text: t.testimonial2, author: "Daniel M.", role: `${t.memberSince} 2021` },
              { text: t.testimonial3, author: "Fatima S.", role: `${t.memberSince} 2019` },
            ].map((t, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
                <FaQuoteLeft className="text-green-300 text-2xl mb-4" />
                <p className="text-gray-700 italic mb-4">{t.text}</p>
                <div className="border-t border-gray-100 pt-3">
                  <span className="font-semibold text-green-600 block">{t.author}</span>
                  <span className="text-sm text-gray-500">{t.role}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action / Newsletter */}
          <section className="bg-green-600 py-16 text-white text-center rounded-2xl">
            <div className="max-w-3xl mx-auto px-6">
              <GiThreeFriends className="text-5xl mx-auto mb-6 text-green-300" />
              <h2 className="text-3xl font-bold mb-4">{t.ctaTitle}</h2>
              <p className="mb-8 max-w-xl mx-auto">
                {t.ctaDescription}
              </p>
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row justify-center items-center gap-2 max-w-md mx-auto">
                <input 
                  type="email" 
                  placeholder={t.emailPlaceholder} 
                  value={email}
                  onChange={handleEmailChange}
                  className="p-3 rounded-lg w-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-400"
                  required
                />
                <button type="submit" className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-100 transition whitespace-nowrap">
                  {t.joinNow}
                </button>
              </form>
              <p className="text-green-200 text-sm mt-4">{t.privacyNote}</p>
            </div>
          </section>

        </div>
      </section>

    </div>
  );
}