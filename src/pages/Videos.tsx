import React, { useState } from 'react';
import { FaBook, FaVideo, FaPodcast, FaSearch, FaFilter, FaArrowRight, FaEnvelope, FaPlay } from 'react-icons/fa';
import { GiBookshelf } from 'react-icons/gi';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../components/useLanguage';
import workout from '../assets/workout.mp4';
import billnas from '../assets/oscar.mp4';
import meditation from '../assets/yoga.mp4';
import friends from '../assets/fr.mp4';
import toto from '../assets/usia.mp4';
import football from '../assets/football.mp4';

// Define types for our resources
interface Resource {
  id: number;
  title: string;
  titleEn: string;
  type: string;
  category: string;
  description: string;
  descriptionEn: string;
  author: string;
  authorEn: string;
  link: string;
  media: string;
  isVideo?: boolean;
}

interface Category {
  id: string;
  name: string;
  nameEn: string;
  icon?: React.ReactNode;
}

export default function Resources() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeContentCategory, setActiveContentCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isFilterOpen, setIsFilterOpen] = useState<boolean>(false);
  const [playingVideo, setPlayingVideo] = useState<number | null>(null);
  const navigate = useNavigate();
  const { language } = useLanguage();

  // Tafsiri za lugha
  const translations = {
    sw: {
      title: "Rasilimali Za Furaha",
      description: "Chunguza vitabu, video, podcast na nyenzo zingine zenye nguvu za kukuongoza kwenye safari yako ya kupata furaha ya kweli.",
      searchPlaceholder: "Tafuta rasilimali...",
      filterButton: "Chagua",
      allResources: "Rasilimali Zote",
      books: "Vitabu",
      videos: "Video",
      podcasts: "Podcast",
      allContent: "Yote",
      psychology: "Saikolojia ya Furaha",
      wellness: "Ustawi wa Jumla",
      inspiration: "Inspiration",
      personalGrowth: "Ukuaji wa Kibinafsi",
      resourcesFound: "Rasilimali Zilizopatikana",
      showAll: "Onesha zote →",
      noResources: "Hakuna rasilimali zilizopatikana",
      noResourcesDesc: "Badilisha chaguo zako au tafuta kitu tofauti",
      readMore: "Soma zaidi",
      by: "na",
      requestTitle: "Haukipati unachotafuta?",
      requestDesc: "Waambie timu yetu unachotafuta na tutakusaidia kupata rasilimali inayokufaa.",
      requestButton: "Omba Rasilimali",
      book: "Kitabu",
      video: "Video",
      podcast: "Podcast"
    },
    en: {
      title: "Happiness Resources",
      description: "Explore books, videos, podcasts and other powerful resources to guide you on your journey to find true happiness.",
      searchPlaceholder: "Search resources...",
      filterButton: "Filter",
      allResources: "All Resources",
      books: "Books",
      videos: "Videos",
      podcasts: "Podcasts",
      allContent: "All",
      psychology: "Psychology of Happiness",
      wellness: "Overall Wellness",
      inspiration: "Inspiration",
      personalGrowth: "Personal Growth",
      resourcesFound: "Resources Found",
      showAll: "Show all →",
      noResources: "No resources found",
      noResourcesDesc: "Change your filters or search for something different",
      readMore: "Read more",
      by: "by",
      requestTitle: "Not finding what you're looking for?",
      requestDesc: "Tell our team what you're looking for and we'll help you find the right resources.",
      requestButton: "Request Resource",
      book: "Book",
      video: "Video",
      podcast: "Podcast"
    }
  };

  const t = translations[language as keyof typeof translations];

  // Rasilimali mbalimbali
  const resources: Resource[] = [
    {
      id: 1,
      title: "Furaha ya Kweli: Mwongozo wa Kufurahia Maisha",
      titleEn: "True Happiness: A Guide to Enjoying Life",
      type: "book",
      category: "psychology",
      description: "Kitabu kinachochunguza asili ya furaha ya kweli na jinsi ya kuipata katika maisha ya kila siku.",
      descriptionEn: "A book that explores the nature of true happiness and how to find it in everyday life.",
      author: "Dr. Amina Said",
      authorEn: "Dr. Amina Said",
      link: "/book/furaha-ya-kweli",
      media: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      isVideo: false
    },
    {
      id: 2,
      title: "Ustawi wa Akili na Mwili",
      titleEn: "Mental and Physical Wellness",
      type: "video",
      category: "wellness",
      description: "Mfululizo wa video zinazoelezea uhusiano kati ya afya ya akili na mwili na jinsi ya kudumisha ustawi.",
      descriptionEn: "A series of videos explaining the relationship between mental and physical health and how to maintain wellness.",
      author: "Prof. Juma Mwamba",
      authorEn: "Prof. Juma Mwamba",
      link: "/video/ustawi-wa-akili",
      media: toto,
      isVideo: true
    },
    {
      id: 3,
      title: "Podcast: Furaha Bila Kikomo",
      titleEn: "Podcast: Unlimited Happiness",
      type: "podcast",
      category: "inspiration",
      description: "Kipindi cha kila juma kinachozungumzia njia mbalimbali za kupata na kudumisha furaha maishani.",
      descriptionEn: "A weekly program discussing various ways to find and maintain happiness in life.",
      author: "Neema na Rajab",
      authorEn: "Neema and Rajab",
      link: "/podcast/furaha-bila-mwisho",
      media: billnas,
      isVideo: true
    },
    {
      id: 4,
      title: "Ujasiri wa Kuishi kwa Lengo",
      titleEn: "The Courage to Live with Purpose",
      type: "book",
      category: "personal-growth",
      description: "Kitabu kinachokupa njia za kutafuta na kuishi kwa lengo maishani bila kujali changamoto.",
      descriptionEn: "A book that gives you ways to find and live with purpose in life despite challenges.",
      author: "Bwana Harusi",
      authorEn: "Mr. Harusi",
      link: "/book/ujasiri-wa-kuishi",
      media: "https://images.unsplash.com/photo-1532012197267-da84d127e765?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      isVideo: false
    },
    {
      id: 5,
      title: "Meditation ya Kila Siku",
      titleEn: "Daily Meditation",
      type: "video",
      category: "wellness",
      description: "Mafunzo ya meditation yanayokusaidia kupata utulivu wa akili na furaha ya ndani.",
      descriptionEn: "Meditation training that helps you find mental peace and inner happiness.",
      author: "Shk. Fatma Abdullah",
      authorEn: "Shk. Fatma Abdullah",
      link: "/video/meditation-ya-kila-siku",
      media: meditation,
      isVideo: true
    },
    {
      id: 6,
      title: "Sauti ya Tumaini",
      titleEn: "Voice of Hope",
      type: "podcast",
      category: "inspiration",
      description: "Majadiliano na wahamiaji wa maisha yanayotoa matumaini na nguvu kwa wale walio kwenye changamoto.",
      descriptionEn: "Discussions with life immigrants that provide hope and strength to those facing challenges.",
      author: "Timu ya Furaha Yetu",
      authorEn: "Our Happiness Team",
      link: "/podcast/sauti-ya-tumaini",
      media: friends,
      isVideo: true
    },
    {
      id: 7,
      title: "Kujua Thamani Yako",
      titleEn: "Knowing Your Worth",
      type: "book",
      category: "personal-growth",
      description: "Kitabu kinachowasaidia watu kutambua thamani yao ya ndani na kuijali zaidi.",
      descriptionEn: "A book that helps people recognize their inner worth and care for themselves more.",
      author: "Dada Zainab",
      authorEn: "Sister Zainab",
      link: "/book/kujua-thamani-yako",
      media: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      isVideo: false
    },
    {
      id: 8,
      title: "Mazoezi ya Furaha",
      titleEn: "Happiness Exercises",
      type: "video",
      category: "wellness",
      description: "Mazoezi ya kimwili yanayochangia kuwepo kwa furaha na afya bora ya akili.",
      descriptionEn: "Physical exercises that contribute to happiness and better mental health.",
      author: "Coach Jamal",
      authorEn: "Coach Jamal",
      link: "/video/mazoezi-ya-furaha",
      media: workout,
      isVideo: true
    },
     {
      id: 9,
      title: "Michezo na Burudani",
      titleEn: "Sports and Entertainment",
      type: "video",
      category: "wellness",
      description: "Furaha ya kimwili inayochangiwa na burudani ya soka.",
      descriptionEn: " happiness and better mental health.",
      author: "Coach Jamal",
      authorEn: "Coach Jamal",
      link: "/video/mazoezi-ya-furaha",
      media: football,
      isVideo: true
    }
  ];

  // Aina za rasilimali
  const categories: Category[] = [
    { id: 'all', name: 'Rasilimali Zote', nameEn: 'All Resources' },
    { id: 'book', name: 'Vitabu', nameEn: 'Books', icon: <FaBook className="mr-2" /> },
    { id: 'video', name: 'Video', nameEn: 'Videos', icon: <FaVideo className="mr-2" /> },
    { id: 'podcast', name: 'Podcast', nameEn: 'Podcasts', icon: <FaPodcast className="mr-2" /> }
  ];

  // Makundi ya maudhui
  const contentCategories: Category[] = [
    { id: 'all', name: 'Yote', nameEn: 'All' },
    { id: 'psychology', name: 'Saikolojia ya Furaha', nameEn: 'Psychology of Happiness' },
    { id: 'wellness', name: 'Ustawi wa Jumla', nameEn: 'Overall Wellness' },
    { id: 'inspiration', name: 'Inspiration', nameEn: 'Inspiration' },
    { id: 'personal-growth', name: 'Ukuaji wa Kibinafsi', nameEn: 'Personal Growth' }
  ];

  // Kusanya rasilimali zilizochaguliwa
  const filteredResources = resources.filter(resource => {
    const matchesType = activeCategory === 'all' || resource.type === activeCategory;
    const matchesContent = activeContentCategory === 'all' || resource.category === activeContentCategory;
    const matchesSearch = searchQuery === '' || 
      resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.descriptionEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.authorEn.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesContent && matchesSearch;
  });

  // Pata icon kulingana na aina ya rasilimali
  const getTypeIcon = (type: string): React.ReactNode => {
    switch(type) {
      case 'book': return <FaBook className="text-blue-500" />;
      case 'video': return <FaVideo className="text-red-500" />;
      case 'podcast': return <FaPodcast className="text-purple-500" />;
      default: return <FaBook className="text-blue-500" />;
    }
  };

  const getTypeLabel = (type: string): string => {
    switch(type) {
      case 'book': return language === 'sw' ? 'Kitabu' : 'Book';
      case 'video': return language === 'sw' ? 'Video' : 'Video';
      case 'podcast': return language === 'sw' ? 'Podcast' : 'Podcast';
      default: return '';
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setSearchQuery(e.target.value);
  };

  const handleResourceClick = (link: string): void => {
    alert(language === 'sw' 
      ? `Inaelekeza kwenye rasilimali: ${link}` 
      : `Redirecting to resource: ${link}`);
  };

  const handleVideoPlay = (id: number, e: React.MouseEvent): void => {
    e.stopPropagation();
    setPlayingVideo(playingVideo === id ? null : id);
  };

  const handleRequestResource = (): void => {
    navigate('/contact', { state: { message: language === 'sw' 
      ? "Ninaomba rasilimali kuhusu..." 
      : "I'm requesting a resource about..." } });
  };

  const handleFilterToggle = (): void => {
    setIsFilterOpen(!isFilterOpen);
  };

  const handleContentCategoryClick = (categoryId: string): void => {
    setActiveContentCategory(categoryId);
  };

  // Component ya kuonyesha media (picha au video)
  const MediaDisplay = ({ resource }: { resource: Resource }) => {
    if (resource.isVideo) {
      return (
        <div className="relative w-full h-48 bg-black">
          {playingVideo === resource.id ? (
            <video 
              src={resource.media} 
              controls 
              autoPlay 
              className="w-full h-full object-cover"
            />
          ) : (
            <>
              <video 
                src={resource.media} 
                className="w-full h-full object-cover opacity-60"
                muted
              />
              <button 
                onClick={(e) => handleVideoPlay(resource.id, e)}
                className="absolute inset-0 flex items-center justify-center w-full h-full"
              >
                <div className="bg-white bg-opacity-80 rounded-full p-4">
                  <FaPlay className="text-green-600 text-2xl" />
                </div>
              </button>
            </>
          )}
        </div>
      );
    } else {
      return (
        <img 
          src={resource.media} 
          alt={language === 'sw' ? resource.title : resource.titleEn}
          className="w-full h-48 object-cover"
        />
      );
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Kichwa */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
          <GiBookshelf className="text-green-600 text-2xl" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-green-700 mb-4">{t.title}</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          {t.description}
        </p>
      </div>

      {/* Utafutaji na Chaguo */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-12">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={handleSearchChange}
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />
          </div>
          <div className="flex-shrink-0">
            <button 
              onClick={handleFilterToggle}
              className="flex items-center px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              <FaFilter className="mr-2" />
              {t.filterButton}
            </button>
          </div>
        </div>

        {/* Aina za Rasilimali (always visible) */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((category: Category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center px-4 py-2 rounded-full transition ${
                activeCategory === category.id
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.icon || null}
              {language === 'sw' ? category.name : category.nameEn}
            </button>
          ))}
        </div>

        {/* Makundi ya Maudhui (show when filter is open) */}
        {isFilterOpen && (
          <div className="flex flex-wrap gap-2 mb-4">
            {contentCategories.map((cat: Category) => (
              <button
                key={cat.id}
                onClick={() => handleContentCategoryClick(cat.id)}
                className={`px-3 py-1 rounded-full text-sm transition ${
                  activeContentCategory === cat.id
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {language === 'sw' ? cat.name : cat.nameEn}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Matokeo ya Utafutaji */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          {filteredResources.length} {t.resourcesFound}
        </h2>
        {(activeCategory !== 'all' || activeContentCategory !== 'all' || searchQuery) && (
          <button 
            onClick={() => {
              setActiveCategory('all');
              setActiveContentCategory('all');
              setSearchQuery('');
            }}
            className="text-green-600 hover:text-green-700 text-sm font-medium"
          >
            {t.showAll}
          </button>
        )}
      </div>

      {/* Orodha ya Rasilimali */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredResources.map((resource: Resource) => (
          <div 
            key={resource.id} 
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition cursor-pointer"
            onClick={() => handleResourceClick(resource.link)}
          >
            <div className="relative">
              <MediaDisplay resource={resource} />
              <div className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md">
                {getTypeIcon(resource.type)}
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center mb-2">
                <span className="inline-block px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                  {getTypeLabel(resource.type)}
                </span>
              </div>
              <h3 className="font-bold text-xl mb-2 text-gray-800">
                {language === 'sw' ? resource.title : resource.titleEn}
              </h3>
              <p className="text-gray-600 mb-4">
                {language === 'sw' ? resource.description : resource.descriptionEn}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  {t.by} {language === 'sw' ? resource.author : resource.authorEn}
                </span>
                <div className="flex items-center text-green-600 hover:text-green-700 font-medium">
                  {t.readMore} <FaArrowRight className="ml-1" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredResources.length === 0 && (
        <div className="text-center py-12">
          <GiBookshelf className="text-gray-300 text-5xl mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">{t.noResources}</h3>
          <p className="text-gray-500">{t.noResourcesDesc}</p>
        </div>
      )}

      {/* Ushauri wa Ziada */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8 mt-16 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">{t.requestTitle}</h2>
        <p className="text-gray-600 mb-6">
          {t.requestDesc}
        </p>
        <button 
          onClick={handleRequestResource}
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition font-medium flex items-center justify-center mx-auto"
        >
          <FaEnvelope className="mr-2" />
          {t.requestButton}
        </button>
      </div>
    </div>
  );
}