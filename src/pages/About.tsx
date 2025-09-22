import React, { useState } from 'react';
import { FaHeart, FaUsers, FaHandsHelping, FaSmile, FaArrowDown, FaEnvelope, FaArrowRight } from 'react-icons/fa';
import { GiAfrica, GiGrowth, GiTreeBranch } from 'react-icons/gi';
// import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../components/useLanguage'; // REKEBISHA IMPORT HAPA
import chuse from '../assets/chuse.jpg';
import mina from '../assets/jamad.jpg';
import beka from '../assets/beka.jpg';

export default function About() {
  const [showNext, setShowNext] = useState(false);
  const [email, setEmail] = useState('');
  // const navigate = useNavigate();
  const { language } = useLanguage();

  // Tafsiri za lugha
  const translations = {
    sw: {
      title: "Kuhusu Sisi",
      description: "Furaha Yetu Sio Pesa ni jukwaa linalolenga kuinua na kuhamasisha watu kupata furaha na utimilifu maishani zaidi ya utajiri wa kimwili.",
      missionTitle: "Dhamira Yetu",
      mission: "Kuwawezesha watu binafsi kuweka kipaumbele furaha, ukuaji wa kibinafsi, na miunganisho yenye maana kuliko mali ya kimwili.",
      visionTitle: "Maono Yetu",
      vision: "Dunia ambayo furaha, huruma na madhumuni huongoza maisha yetu ya kila siku, badala ya harakati za pesa na utajiri wa kimwili.",
      valuesTitle: "Thamani Zetu",
      compassion: "Huruma na Uwema",
      compassionDesc: "Tunaamini katika nguvu ya uwema na kuwajali wengine.",
      community: "Jamii na Ushirikiano",
      communityDesc: "Tunajenga nguvu kwa pamoja na kushirikiana katika kila kitu.",
      growth: "Ukuaji wa Kibinafsi",
      growthDesc: "Tunahimiza kila mtu kukua na kujikamilisha kila siku.",
      happiness: "Furaha Zaidi ya Mali",
      happinessDesc: "Tunaonesha kuwa furaha halisi haitoki kwenye mali tu.",
      teamTitle: "Timu Yetu",
      teamDescription: "Watakaoshirikiana kwa karibu nawe katika safari yako ya kupata furaha ya kweli",
      founder: "Mwanzilishi & Mwongozi",
      founderDesc: "Anaamini kikweli kuwa furaha ya kweli haitoki kwenye pesa tu.",
      contentCreator: "Mtunga Maudhui",
      contentCreatorDesc: "Hubeba ujumbe wetu kupitia hadithi zenye nguvu na za kusisimua.",
      communityManager: "Meneja wa Jamii",
      communityManagerDesc: "Anahakikisha kila mwanachama anajisikia kukiwa na nyumba.",
      testimonialsTitle: "Wanasema Nini Kutoka Jamii Yetu",
      testimonialsDescription: "Usikilize moja kwa moja kutoka kwa wanajamii wetu waliojikuta na mabadiliko chanya maishani mwao",
      testimonial1: "Kujiunga na Furaha Yetu Sio Pesa kulibadilisha kabisa mtazamo wangu kuhusu furaha. Sasa ninaona thamani ya uhusiano na michango.",
      testimonial2: "Mwishowe nimeelewa kwamba pesa sio kila kitu, na nahisi kutosheka zaidi. Nimepata marafiki wapya na lengo la maisha.",
      testimonial3: "Jamii hapa ni ya kushangaza na inaunga mkono. Nimejifunza ujuzi mpya na kushiriki katika miradi ya kujenga.",
      memberSince: "Mwanachama tangu",
      ctaTitle: "Jiunge na Jamii Yetu Leo",
      ctaDescription: "Ungana na watu wanaofikiri kama wewe na uanze kulenga kile kinachoumaanisha kwa kweli.",
      startJourney: "Anza Safari Yako",
      nextStepsTitle: "Hatua Zinazofuata",
      nextStepsDescription: "Asante kwa kujiunga! Chunguza makala yetu ya hivi karibuni, video, na mijadala ya jamii ili kujifunza zaidi kuhusu kupata furaha zaidi ya pesa.",
      exploreTitle: "Anza Kwa Kuchunguza",
      exploreItems: ["Soma makala za kuhamasisha", "Tazama video zenye nguvu", "Jiunge na mijadala ya jamii yetu", "Shiriki katika warsha na matukio"],
      benefitsTitle: "Faidia Unazopata",
      benefitsItems: ["Ushirikiano na watu wanaofanana nawe", "Msaada wa kibinafsi na wa kijamii", "Mafunzo ya ukuaji wa kibinafsi", "Fursa za kujitolea na kutoa msaada"],
      newsletterTitle: "Jiandikishe Kwa Jarida Letu",
      newsletterDescription: "Pata vidokeza, matukio, na habari za kusisimua moja kwa moja kwenye barua pepe yako",
      emailPlaceholder: "Weka barua pepe yako",
      subscribe: "Jiandikisha",
      newsletterSuccess: "Asante kwa kujiandikisha! Tutawasiliana nako kupitia: {email}"
    },
    en: {
      title: "About Us",
      description: "Our Happiness Not Money is a platform that aims to uplift and inspire people to find happiness and fulfillment in life beyond physical wealth.",
      missionTitle: "Our Mission",
      mission: "To empower individuals to prioritize happiness, personal growth, and meaningful connections over material possessions.",
      visionTitle: "Our Vision",
      vision: "A world where happiness, compassion and purpose guide our daily lives, rather than the pursuit of money and material wealth.",
      valuesTitle: "Our Values",
      compassion: "Compassion and Kindness",
      compassionDesc: "We believe in the power of kindness and caring for others.",
      community: "Community and Collaboration",
      communityDesc: "We build strength together and collaborate in everything.",
      growth: "Personal Growth",
      growthDesc: "We encourage everyone to grow and improve themselves every day.",
      happiness: "Happiness Beyond Wealth",
      happinessDesc: "We show that true happiness doesn't come from material possessions alone.",
      teamTitle: "Our Team",
      teamDescription: "Those who will work closely with you on your journey to find true happiness",
      founder: "Founder & Leader",
      founderDesc: "Truly believes that true happiness does not come from money alone.",
      contentCreator: "Content Creator",
      contentCreatorDesc: "Carries our message through powerful and inspiring stories.",
      communityManager: "Community Manager",
      communityManagerDesc: "Ensures every member feels at home.",
      testimonialsTitle: "What They Say From Our Community",
      testimonialsDescription: "Hear directly from our community members who have experienced positive changes in their lives",
      testimonial1: "Joining Our Happiness Not Money completely changed my perspective on happiness. I now see the value of relationships and contributions.",
      testimonial2: "I finally understood that money is not everything, and I feel more satisfied. I have made new friends and found purpose in life.",
      testimonial3: "The community here is amazing and supportive. I have learned new skills and participated in building projects.",
      memberSince: "Member since",
      ctaTitle: "Join Our Community Today",
      ctaDescription: "Connect with like-minded people and start focusing on what really matters.",
      startJourney: "Start Your Journey",
      nextStepsTitle: "Next Steps",
      nextStepsDescription: "Thank you for joining! Explore our latest articles, videos, and community discussions to learn more about finding happiness beyond money.",
      exploreTitle: "Start by Exploring",
      exploreItems: ["Read inspiring articles", "Watch powerful videos", "Join our community discussions", "Participate in workshops and events"],
      benefitsTitle: "Benefits You Get",
      benefitsItems: ["Connection with like-minded people", "Personal and community support", "Personal growth training", "Volunteer and support opportunities"],
      newsletterTitle: "Subscribe to Our Newsletter",
      newsletterDescription: "Get tips, events, and exciting news directly in your email",
      emailPlaceholder: "Enter your email",
      subscribe: "Subscribe",
      newsletterSuccess: "Thank you for subscribing! We will contact you through: {email}"
    }
  };

  const t = translations[language as keyof typeof translations];

  const handleGetStarted = () => {
    setShowNext(true);
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  }

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const successMessage = t.newsletterSuccess.replace('{email}', email);
    alert(successMessage);
    setEmail('');
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">

      {/* Header Section */}
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-green-700 mb-4">{t.title}</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          {t.description}
        </p>
      </div>

      {/* Mission & Vision Cards */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Mission */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl shadow-lg border border-blue-200">
          <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
            <GiGrowth className="text-white text-2xl" />
          </div>
          <h3 className="text-2xl font-semibold mb-4 text-blue-800">{t.missionTitle}</h3>
          <p className="text-gray-700 leading-relaxed">
            {t.mission}
          </p>
        </div>

        {/* Vision */}
        <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl shadow-lg border border-green-200">
          <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
            <GiAfrica className="text-white text-2xl" />
          </div>
          <h3 className="text-2xl font-semibold mb-4 text-green-800">{t.visionTitle}</h3>
          <p className="text-gray-700 leading-relaxed">
            {t.vision}
          </p>
        </div>
      </div>

      {/* Values Section */}
      <section className="bg-gradient-to-r from-yellow-50 to-orange-50 p-8 rounded-2xl shadow-lg border border-yellow-200">
        <h3 className="text-3xl font-bold text-center mb-12 text-amber-800">{t.valuesTitle}</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: FaHeart, title: t.compassion, desc: t.compassionDesc },
            { icon: FaUsers, title: t.community, desc: t.communityDesc },
            { icon: GiTreeBranch, title: t.growth, desc: t.growthDesc },
            { icon: FaSmile, title: t.happiness, desc: t.happinessDesc },
            { icon: FaHandsHelping, title: t.compassion, desc: t.compassionDesc },
          ].map((value, i) => (
            <div key={i} className="text-center bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <value.icon className="text-amber-600 text-2xl" />
              </div>
              <h4 className="font-semibold text-lg mb-2 text-amber-800">{value.title}</h4>
              <p className="text-gray-600 text-sm">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section>
        <h3 className="text-3xl font-bold text-center mb-4 text-gray-800">{t.teamTitle}</h3>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          {t.teamDescription}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            { 
              img: chuse, 
              name: 'Hussein Kilonzo', 
              role: t.founder,
              desc: t.founderDesc
            },
            { 
              img: mina, 
              name: 'Amina Rajab', 
              role: t.contentCreator,
              desc: t.contentCreatorDesc
            },
            { 
              img: beka, 
              name: 'Baraka Shafi', 
              role: t.communityManager,
              desc: t.communityManagerDesc
            },
          ].map((member, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition text-center group">
              <div className="relative mx-auto w-32 h-32 mb-6">
                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-500 rounded-full opacity-0 group-hover:opacity-20 transition-opacity"></div>
                <img 
                  src={member.img} 
                  alt={member.name} 
                  className="w-full h-full object-cover rounded-full border-4 border-white shadow-md"
                />
              </div>
              <h4 className="text-xl font-semibold mb-1 text-gray-800">{member.name}</h4>
              <p className="text-green-600 font-medium mb-3">{member.role}</p>
              <p className="text-gray-600 text-sm">{member.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gradient-to-r from-purple-50 to-indigo-50 p-8 rounded-2xl shadow-lg border border-purple-200">
        <h3 className="text-3xl font-bold text-center mb-4 text-purple-800">{t.testimonialsTitle}</h3>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          {t.testimonialsDescription}
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { 
              text: t.testimonial1, 
              author: "Amina K.", 
              role: `${t.memberSince} 2020` 
            },
            { 
              text: t.testimonial2, 
              author: "Daniel M.", 
              role: `${t.memberSince} 2021` 
            },
            { 
              text: t.testimonial3, 
              author: "Fatima S.", 
              role: `${t.memberSince} 2019` 
            },
          ].map((testimonial, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
              <div className="text-purple-400 text-2xl mb-4">""</div>
              <p className="text-gray-700 italic mb-4">{testimonial.text}</p>
              <div className="border-t border-gray-100 pt-3">
                <span className="font-semibold text-purple-700 block">{testimonial.author}</span>
                <span className="text-sm text-gray-500">{testimonial.role}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center bg-gradient-to-r from-pink-500 to-red-500 p-10 rounded-2xl shadow-lg text-white">
        <h3 className="text-3xl font-bold mb-4">{t.ctaTitle}</h3>
        <p className="text-xl mb-6 max-w-2xl mx-auto">
          {t.ctaDescription}
        </p>
        <button 
          onClick={handleGetStarted} 
          className="bg-white text-pink-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition flex items-center justify-center mx-auto"
        >
          {t.startJourney} <FaArrowRight className="ml-2" />
        </button>
        <div className="mt-6 animate-bounce">
          <FaArrowDown />
        </div>
      </section>

      {/* Next Steps (Fade-in animation) */}
      {showNext && (
        <section className="bg-gradient-to-r from-amber-50 to-yellow-50 p-8 rounded-2xl shadow-lg border border-amber-200 animate-fadeIn">
          <h3 className="text-2xl font-semibold mb-4 text-amber-800">{t.nextStepsTitle}</h3>
          <p className="text-gray-700 mb-6">
            {t.nextStepsDescription}
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div>
              <h4 className="text-lg font-semibold mb-3 text-amber-700">{t.exploreTitle}</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                {t.exploreItems.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-3 text-amber-700">{t.benefitsTitle}</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                {t.benefitsItems.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h4 className="text-xl font-semibold mb-4 text-center text-gray-800">{t.newsletterTitle}</h4>
            <p className="text-gray-600 text-center mb-4">{t.newsletterDescription}</p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder={t.emailPlaceholder} 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-grow p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
                required
              />
              <button 
                type="submit" 
                className="bg-amber-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-amber-700 transition whitespace-nowrap"
              >
                {t.subscribe} <FaEnvelope className="inline ml-2" />
              </button>
            </form>
          </div>
        </section>
      )}

    </div>
  )
}