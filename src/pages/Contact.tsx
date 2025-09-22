import { useState } from 'react';
import { FaQuoteLeft, FaQuoteRight, FaHeart, FaUsers, FaLightbulb, FaArrowLeft, FaArrowRight, FaTimes } from 'react-icons/fa';
import { GiAfrica } from 'react-icons/gi';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../components/useLanguage'; // Import useLanguage hook
import woman3 from '../assets/woman 3.jpg';
import woman1 from '../assets/woman1.jpg';
import man1 from '../assets/man1.jpg';

export default function Inspiration() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const [isStoryModalOpen, setIsStoryModalOpen] = useState(false);
  const navigate = useNavigate();
  const { language } = useLanguage();

  // Tafsiri za lugha
  const translations = {
    sw: {
      title: "Uhamasisho na Nguvu",
      description: "Karibu kwenye ukurasa wa uhamasisho, ambapo tunakushirikisha neno la moyo, hadithi za mafanikio, na ushuhuda wa watu walioshinda changamoto.",
      loveTitle: "Neno la Upendo",
      loveDescription: "Pata maneno ya upendo na moyo kutoka kwa wanajamii wetu waliojifunza thamani ya kuwapenda wengine.",
      unityTitle: "Umoja na Mshikamano",
      unityDescription: "Jione kama sehemu ya jamii inayojenga na kusaidiana katika safari ya kupata furaha ya kweli.",
      cultureTitle: "Asili na Utamaduni",
      cultureDescription: "Tunasisitiza umuhimu wa kutumia utamaduni wetu na asili kujenga jamii yenye nguvu.",
      dailyQuoteTitle: "Neno la Moyo la Leo",
      inspirationTitle: "Vipande vya Uhamasisho",
      inspirationDescription: "Chunguza maneno ya hekima na uhamasisho kutoka kwa watu mbalimbali waliojifunza furaha ya kweli",
      all: "Yote",
      wisdom: "Hekima",
      emotional: "Kisaikolojia",
      motivation: "Motivation",
      storiesTitle: "Hadithi za Mafanikio",
      storiesDescription: "Somo hadithi za watu walioshinda changamoto kubwa za maisha na kujikuta na furaha ya kweli",
      readFullStory: "Soma Hadithi Nzima",
      previousStory: "Hadithi Iliyopita",
      nextStory: "Hadithi Inayofuata",
      testimonialsTitle: "Ushuhuda wa Wanajamii",
      testimonialsDescription: "Usikilize moja kwa moja kutoka kwa wanajamii wetu waliojikuta na mabadiliko chanya maishani mwao",
      ctaTitle: "Anza Safari Yako ya Uhamasisho",
      ctaDescription: "Jiunge na jamii yetu leo na uanze kupata uhamasisho na nguvu unayohitaji katika safari yako ya maisha",
      joinCommunity: "Jiunge na Jamii Yetu",
      moreResources: "Pata Rasilimali Zaidi",
      // Daily quote
      dailyQuote: "Furaha ya kweli haitoki kwenye kile unachokitwaa, bali kwenye kile unachotoa kwa wengine.",
      dailyQuoteAuthor: "Bwana Rajab Mohamed",
      // Inspiration pieces
      quote1: "Ukiona umaarufu wa pesa, kumbuka urafiki wa moyo.",
      quote1Author: "Mwalimu Hassan",
      quote2: "Machozi yanayotokana na furaha ya kweli ni dalili ya uzima uliojaa maana.",
      quote2Author: "Dada Zainab",
      quote3: "Kila siku ni fursa mpya ya kujenga na kukua, siyo kukimbia kile ulichokosa.",
      quote3Author: "Coach Jamal",
      quote4: "Ushirikiano wa jamii ni ulezi wa furaha ya kweli na ya kudumu.",
      quote4Author: "Bwana Amir",
      quote5: "Furaha haikosi, inakuja kwa wale wanaojitolea kuwafurahisha wengine.",
      quote5Author: "Mama Rehema",
      quote6: "Kila hatua ya kusaidia mwingine ni hatua ya kujikomboa mwenyewe.",
      quote6Author: "Mzee Kombo",
      // Success stories
      story1Title: "Kutoka Kwenye Umasikini wa Moyo Hata Kufurahia Maisha",
      story1Author: "Trice Laurent",
      story1Excerpt: "Nilikuwa ninaishi kwenye nyumba kubwa, lakini moyo wangu ulikuwa umekufa. Kwa kujua thamani ya kuwasaidia wengine, nimepata furaha kubwa zaidi kuliko pesa yoyote.",
      story1Full: "Maisha yangu yalikuwa yamejaa kitu chochote isipokuwa furaha. Nilikuwa na kila kitu kinachotazamiwa kimwili, lakini nilihisi upweke mkubwa na utupu ndani ya nafsi yangu. Ilipokuwa ni mwaka 2020, nilijiunga na jumuiya ya Furaha Yetu Sio Pesa. Kupitia mafunzo na ushirikiano na wengine, nilianza kuona maana mpya ya maisha. Sasa, napata furaha kubwa zaidi katika kusaidia watoto wenye uhitaji kuliko nilivyowahi kupata kwenye kununua mali yoyote.",
      story2Title: "Kupona Baada ya Majonzi - Njia Yangu ya Kupata Furaha Tena",
      story2Author: "Jalidu Athumani",
      story2Excerpt: "Baada ya kupoteza mke wangu, nilihisi maisha yameisha. Kupitia usaidizi wa jamii, nimejikaza na kuanza kuona furaha tena.",
      story2Full: "Mwaka 2019 nilipoteza mke wangu wa miaka 15 kwa ugonjwa wa saratani. Ulikuwa ni ule mguso mzito zaidi niliowahi ukumba. Sikuweza hata kufanya kazi kwa miezi kadhaa. Niliingia kwenye unyogovu na kukata tamaa. Ndugu yangu alinishauri kujiunga na kikundi cha usaidizi cha Furaha Yetu Sio Pesa. Hapo ndipo nilipoanza kuona mwanga mwisho wa tuneli. Kupitia kuwasaidia wengine waliokuwa wamepoteza ndugu zao, nikaanza kupona. Sasa ninaongoza vikundi vya usaidizi na kuwapa matumaini wale walio kwenye majonzi.",
      story3Title: "Kutengeneza Furaha Yangu Mwenyewe Baada ya Kupoteza Kazi",
      story3Author: "Neema Charles",
      story3Excerpt: "Nilipopoteza kazi yangu ya miaka 10, nilidhani maisha yameisha. Ilibidi nijifunze upya jinsi ya kufurahia maisha bila kujali kipato.",
      story3Full: "Nilikuwa na kazi nzuri katika kampuni ya benki kwa miaka 10. Ghafla, kampuni ilifungwa na nikapoteza kazi yote. Nilikuwa na madeni na hali ilikuwa ngumu. Lakini hii ndiyo ilikuwa ni mwanzo wa safari yangu ya kupata furaha ya kweli. Nilianza kushiriki katika shughuli za kujitolea na kukutana na watu ambao walikuwa na maana kubwa zaidi ya maisha kuliko kazi yangu ya zamani. Nikaanza kuona thamani ya urafiki, wa kuwasaidia wengine, na wa kufurahia mambo madogo ya maisha. Sasa ninaishi maisha rahisi lakini nina furaha kubwa kuliko nilivyowahi kuwa na kazi yangu ya benki.",
      // Testimonials
      testimonial1: "Kujiunga na Furaha Yetu Sio Pesa kulibadilisha maisha yangu kabisa. Sijui ningekuwa wapi leo bila usaidizi wa jamii hii.",
      testimonial1Author: "Fatuma Rajab",
      testimonial1Role: "Mwanachama tangu 2020",
      testimonial2: "Kupitia mafunzo na ushirikiano, nimejifunza kuwa furaha ni chaguo, na sasa nachagua kufurahi kila siku.",
      testimonial2Author: "Mohamed Kipanga",
      testimonial2Role: "Mwanachama tangu 2021",
      testimonial3: "Jamii hii imenisaidia kupata marafiki wa kweli na lengo la maisha. Sijutii siku moja kujiunga nao.",
      testimonial3Author: "Asha Salum",
      testimonial3Role: "Mwanachama tangu 2019"
    },
    en: {
      title: "Inspiration and Strength",
      description: "Welcome to the inspiration page, where we share words of heart, success stories, and testimonials from people who have overcome challenges.",
      loveTitle: "Word of Love",
      loveDescription: "Get words of love and heart from our community members who have learned the value of loving others.",
      unityTitle: "Unity and Togetherness",
      unityDescription: "See yourself as part of a community that builds and supports each other on the journey to finding true happiness.",
      cultureTitle: "Origin and Culture",
      cultureDescription: "We emphasize the importance of using our culture and nature to build a strong community.",
      dailyQuoteTitle: "Word of the Day",
      inspirationTitle: "Inspiration Pieces",
      inspirationDescription: "Explore words of wisdom and inspiration from various people who have learned true happiness",
      all: "All",
      wisdom: "Wisdom",
      emotional: "Emotional",
      motivation: "Motivation",
      storiesTitle: "Success Stories",
      storiesDescription: "Read stories of people who have overcome major life challenges and found true happiness",
      readFullStory: "Read Full Story",
      previousStory: "Previous Story",
      nextStory: "Next Story",
      testimonialsTitle: "Community Testimonials",
      testimonialsDescription: "Hear directly from our community members who have experienced positive changes in their lives",
      ctaTitle: "Start Your Inspiration Journey",
      ctaDescription: "Join our community today and start getting the inspiration and strength you need in your life journey",
      joinCommunity: "Join Our Community",
      moreResources: "Get More Resources",
      // Daily quote
      dailyQuote: "True happiness does not come from what you take, but from what you give to others.",
      dailyQuoteAuthor: "Mr. Rajab Mohamed",
      // Inspiration pieces
      quote1: "When you see the fame of money, remember the friendship of the heart.",
      quote1Author: "Teacher Hassan",
      quote2: "Tears that come from true happiness are a sign of a life full of meaning.",
      quote2Author: "Sister Zainab",
      quote3: "Every day is a new opportunity to build and grow, not to run away from what you missed.",
      quote3Author: "Coach Jamal",
      quote4: "Community collaboration is the foundation of true and lasting happiness.",
      quote4Author: "Mr. Amir",
      quote5: "Happiness is not lacking, it comes to those who dedicate themselves to making others happy.",
      quote5Author: "Mama Rehema",
      quote6: "Every step of helping another is a step of redeeming yourself.",
      quote6Author: "Mzee Kombo",
      // Success stories
      story1Title: "From Poverty of Heart to Enjoying Life",
      story1Author: "Trice Laurent",
      story1Excerpt: "I was living in a big house, but my heart was dead. By knowing the value of helping others, I have gained greater happiness than any money.",
      story1Full: "My life was full of everything but happiness. I had everything that is physically desirable, but I felt a great loneliness and emptiness within myself. It was in 2020 that I joined the Happiness Is Not Money community. Through training and collaboration with others, I began to see a new meaning in life. Now, I get greater happiness in helping needy children than I ever got from buying any property.",
      story2Title: "Recovering After Grief - My Way of Finding Happiness Again",
      story2Author: "Jalidu Athumani",
      story2Excerpt: "After losing my wife, I felt life was over. Through community support, I persevered and began to see happiness again.",
      story2Full: "In 2019 I lost my wife of 15 years to cancer. It was the heaviest blow I had ever experienced. I couldn't even work for several months. I fell into depression and despair. My brother advised me to join the support group of Happiness Is Not Money. That's when I started to see the light at the end of the tunnel. Through helping others who had lost their loved ones, I began to recover. Now I lead support groups and give hope to those in grief.",
      story3Title: "Creating My Own Happiness After Losing My Job",
      story3Author: "Neema Charles",
      story3Excerpt: "When I lost my job of 10 years, I thought life was over. I had to relearn how to enjoy life regardless of income.",
      story3Full: "I had a good job at a bank company for 10 years. Suddenly, the company closed and I lost my job altogether. I had debts and the situation was difficult. But this was the beginning of my journey to find true happiness. I started participating in volunteer activities and meeting people who had greater meaning in life than my previous job. I began to see the value of friendship, of helping others, and of enjoying the small things in life. Now I live a simple life but I have greater happiness than I ever had with my banking job.",
      // Testimonials
      testimonial1: "Joining Happiness Is Not Money completely changed my life. I don't know where I would be today without the support of this community.",
      testimonial1Author: "Fatuma Rajab",
      testimonial1Role: "Member since 2020",
      testimonial2: "Through training and collaboration, I learned that happiness is a choice, and now I choose to be happy every day.",
      testimonial2Author: "Mohamed Kipanga",
      testimonial2Role: "Member since 2021",
      testimonial3: "This community has helped me find true friends and purpose in life. I don't regret a single day joining them.",
      testimonial3Author: "Asha Salum",
      testimonial3Role: "Member since 2019"
    }
  };

  const t = translations[language as keyof typeof translations];

  // Function za kushughulikia ufikiaji wa vitufe
  const handleJoinCommunity = (): void => {
    navigate('/community');
  };
  
  const handleJoinResources = (): void => {
    navigate('/videos');
  };

  // Neno la Moyo
  const dailyQuote = {
    quote: t.dailyQuote,
    author: t.dailyQuoteAuthor,
    date: language === 'sw' ? "Januari 15, 2024" : "January 15, 2024"
  };

  // Vipande vya Uhamasisho
  const inspirationPieces = [
    {
      id: 1,
      type: "quote",
      content: t.quote1,
      author: t.quote1Author,
      category: "wisdom"
    },
    {
      id: 2,
      type: "quote", 
      content: t.quote2,
      author: t.quote2Author,
      category: "emotional"
    },
    {
      id: 3,
      type: "quote",
      content: t.quote3,
      author: t.quote3Author,
      category: "motivation"
    },
    {
      id: 4,
      type: "quote",
      content: t.quote4,
      author: t.quote4Author,
      category: "wisdom"
    },
    {
      id: 5,
      type: "quote",
      content: t.quote5,
      author: t.quote5Author,
      category: "emotional"
    },
    {
      id: 6,
      type: "quote",
      content: t.quote6,
      author: t.quote6Author,
      category: "motivation"
    }
  ];

  // Hadithi za Mafanikio
  const successStories = [
    {
      id: 1,
      title: t.story1Title,
      author: t.story1Author,
      excerpt: t.story1Excerpt,
      fullStory: t.story1Full,
      image: woman1
    },
    {
      id: 2,
      title: t.story2Title,
      author: t.story2Author,
      excerpt: t.story2Excerpt,
      fullStory: t.story2Full,
      image: man1
    },
    {
      id: 3,
      title: t.story3Title,
      author: t.story3Author,
      excerpt: t.story3Excerpt,
      fullStory: t.story3Full,
      image: woman3
    }
  ];

  // Ushuhuda wa Wanajamii
  const testimonials = [
    {
      id: 1,
      text: t.testimonial1,
      author: t.testimonial1Author,
      role: t.testimonial1Role
    },
    {
      id: 2,
      text: t.testimonial2,
      author: t.testimonial2Author,
      role: t.testimonial2Role
    },
    {
      id: 3,
      text: t.testimonial3,
      author: t.testimonial3Author,
      role: t.testimonial3Role
    }
  ];

  // Makundi ya Maudhui
  const categories = [
    { id: 'all', name: t.all },
    { id: 'wisdom', name: t.wisdom },
    { id: 'emotional', name: t.emotional },
    { id: 'motivation', name: t.motivation }
  ];

  // Kusanya vipande vilivyochaguliwa
  const filteredInspiration = inspirationPieces.filter(piece => {
    return activeCategory === 'all' || piece.category === activeCategory;
  });

  // Badilisha hadithi inayoonyeshwa
  const nextStory = () => {
    setCurrentStoryIndex((prevIndex) => 
      prevIndex === successStories.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevStory = () => {
    setCurrentStoryIndex((prevIndex) => 
      prevIndex === 0 ? successStories.length - 1 : prevIndex - 1
    );
  };

  // Fungua modal ya kusoma hadithi nzima
  const openStoryModal = () => {
    setIsStoryModalOpen(true);
  };

  // Funga modal ya kusoma hadithi nzima
  const closeStoryModal = () => {
    setIsStoryModalOpen(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Kichwa */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 rounded-full mb-6">
          <FaLightbulb className="text-yellow-600 text-2xl" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-green-700 mb-4">{t.title}</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          {t.description}
        </p>
      </div>
      
      {/* Sehemu tatu za kichwa zilizoongezwa */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="text-center p-6 bg-gradient-to-br from-green-50 to-yellow-50 rounded-2xl shadow-md hover:shadow-lg transition">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 rounded-full mb-6">
            <FaHeart className="text-yellow-600 text-2xl" />
          </div>
          <h2 className="text-2xl font-bold text-green-700 mb-4">{t.loveTitle}</h2>
          <p className="text-gray-600">
            {t.loveDescription}
          </p>
        </div>
        
        <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl shadow-md hover:shadow-lg transition">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
            <FaUsers className="text-blue-600 text-2xl" />
          </div>
          <h2 className="text-2xl font-bold text-green-700 mb-4">{t.unityTitle}</h2>
          <p className="text-gray-600">
            {t.unityDescription}
          </p>
        </div>
        
        <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-md hover:shadow-lg transition">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-6">
            <GiAfrica className="text-purple-600 text-2xl" />
          </div>
          <h2 className="text-2xl font-bold text-green-700 mb-4">{t.cultureTitle}</h2>
          <p className="text-gray-600">
            {t.cultureDescription}
          </p>
        </div>
      </div>

      {/* Neno la Moyo la Kilo Siku */}
      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-8 mb-16 text-center border border-yellow-200">
        <h2 className="text-2xl font-bold text-yellow-800 mb-6">{t.dailyQuoteTitle}</h2>
        <div className="max-w-2xl mx-auto">
          <FaQuoteLeft className="text-yellow-400 text-2xl mb-4 mx-auto" />
          <p className="text-xl italic text-gray-800 mb-6">
            "{dailyQuote.quote}"
          </p>
          <FaQuoteRight className="text-yellow-400 text-2xl mt-4 mx-auto" />
          <p className="text-lg font-semibold text-yellow-700 mt-4">- {dailyQuote.author}</p>
          <p className="text-sm text-yellow-600">{dailyQuote.date}</p>
        </div>
      </div>

      {/* Vipande vya Uhamasisho */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">{t.inspirationTitle}</h2>
        <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
          {t.inspirationDescription}
        </p>

        {/* Chaguo za Makundi */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-4 py-2 rounded-full transition ${
                activeCategory === category.id
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Orodha ya Vipande */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInspiration.map(piece => (
            <div key={piece.id} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1">
              <div className="text-green-500 text-2xl mb-4">""</div>
              <p className="text-gray-700 italic mb-4">"{piece.content}"</p>
              <div className="border-t border-gray-100 pt-3">
                <p className="font-semibold text-green-700">- {piece.author}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hadithi za Mafanikio */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8 mb-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">{t.storiesTitle}</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          {t.storiesDescription}
        </p>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden max-w-4xl mx-auto">
          <div className="relative">
            <img 
              src={successStories[currentStoryIndex].image} 
              alt={successStories[currentStoryIndex].title}
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-20"></div>
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <h3 className="text-xl font-bold mb-2">{successStories[currentStoryIndex].title}</h3>
              <p className="text-sm">{language === 'sw' ? 'na' : 'by'} {successStories[currentStoryIndex].author}</p>
            </div>
          </div>
          
          <div className="p-6">
            <p className="text-gray-700 mb-6">{successStories[currentStoryIndex].excerpt}</p>
            <button 
              onClick={openStoryModal}
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition mb-4"
            >
              {t.readFullStory}
            </button>
            <div className="flex items-center justify-between">
              <button 
                onClick={prevStory}
                className="flex items-center text-green-600 hover:text-green-700 font-medium"
              >
                <FaArrowLeft className="mr-2" /> {t.previousStory}
              </button>
              <span className="text-sm text-gray-500">
                {currentStoryIndex + 1} / {successStories.length}
              </span>
              <button 
                onClick={nextStory}
                className="flex items-center text-green-600 hover:text-green-700 font-medium"
              >
                {t.nextStory} <FaArrowRight className="ml-2" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal ya Kusoma Hadithi Nzima */}
      {isStoryModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white p-4 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-xl font-bold text-green-700">{successStories[currentStoryIndex].title}</h3>
              <button 
                onClick={closeStoryModal}
                className="text-gray-500 hover:text-gray-700"
              >
                <FaTimes className="text-xl" />
              </button>
            </div>
            <div className="p-6">
              <div className="relative mb-6">
                <img 
                  src={successStories[currentStoryIndex].image} 
                  alt={successStories[currentStoryIndex].title}
                  className="w-full h-48 object-cover rounded-lg"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20 rounded-lg"></div>
              </div>
              <p className="text-gray-700 mb-4 whitespace-pre-line">
                {successStories[currentStoryIndex].fullStory}
              </p>
              <p className="text-sm text-gray-500 italic">- {successStories[currentStoryIndex].author}</p>
            </div>
            <div className="sticky bottom-0 bg-white p-4 border-t border-gray-200 flex justify-between">
              <button 
                onClick={prevStory}
                className="flex items-center text-green-600 hover:text-green-700 font-medium"
              >
                <FaArrowLeft className="mr-2" /> {t.previousStory}
              </button>
              <span className="text-sm text-gray-500 self-center">
                {currentStoryIndex + 1} / {successStories.length}
              </span>
              <button 
                onClick={nextStory}
                className="flex items-center text-green-600 hover:text-green-700 font-medium"
              >
                {t.nextStory} <FaArrowRight className="ml-2" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Ushuhuda wa Wanajamii */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">{t.testimonialsTitle}</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          {t.testimonialsDescription}
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map(testimonial => (
            <div key={testimonial.id} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1">
              <div className="text-green-400 text-2xl mb-4">""</div>
              <p className="text-gray-700 italic mb-4">"{testimonial.text}"</p>
              <div className="border-t border-gray-100 pt-3">
                <p className="font-semibold text-green-700">{testimonial.author}</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Wito wa Hatua */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-10 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">{t.ctaTitle}</h2>
        <p className="text-xl mb-6 max-w-2xl mx-auto">
          {t.ctaDescription}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={handleJoinCommunity}
            className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition transform hover:scale-105"
          >
            {t.joinCommunity}
          </button>
          <button onClick={handleJoinResources} className="border border-white text-white px-6 py-3 rounded-lg hover:bg-white hover:text-purple-600 transition">
            {t.moreResources}
          </button>
        </div>
      </div>
    </div>
  );
}