import { useState } from "react";
import { FaHandsHelping, FaUsers, FaHeart, FaCalendarAlt, FaComments, FaHandHoldingHeart, FaSmile, FaArrowRight, FaPlay, FaVideo } from "react-icons/fa";
import { GiAfrica, GiThreeFriends, GiTalk } from "react-icons/gi";
import { useNavigate } from "react-router-dom";
import { useLanguage } from '../components/useLanguage'; // Import useLanguage hook
import fans from '../assets/fans.jpg';
import fan from '../assets/marioo.jpg';
import marathon from '../assets/marathon.jpg';
import toto from '../assets/toto.mp4';
import billnas from '../assets/billnas.mp4'
import friends from '../assets/friends.mp4'
import toto1 from '../assets/toto.jpg';
import billnas1 from '../assets/billnas.jpg'
import friends1 from '../assets/friends.jpg'

// Define types for our data
interface GalleryItem {
  type: "image" | "video";
  media: string;
  thumbnail?: string;
  title: string;
  desc: string;
}

interface CommunityVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  duration: string;
}

interface CommunityHighlight {
  icon: React.ReactNode;
  title: string;
  description: string;
  buttonText: string;
  onClick: () => void;
  bgColor: string;
  borderColor: string;
  iconBg: string;
  textColor: string;
  buttonColor: string;
}

interface Tab {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export default function Community() {
  const [activeTab, setActiveTab] = useState("events");
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);
  const navigate = useNavigate();
  const { language } = useLanguage();

  // Tafsiri za lugha
  const translations = {
    sw: {
      title: "Jamii Yetu",
      description: "Furaha yetu siyo pesa 💚 — ni kushirikiana, kusaidiana, na kufurahi pamoja kama familia moja.",
      communityMembers: "Wanajamii",
      events: "Matukio",
      discussions: "Majadiliano",
      happiness: "Furaha",
      forumDiscussions: "Majadiliano ya Jukwaa",
      forumDescription: "Sehemu ya kuzungumza na kushirikiana mawazo, changamoto, na furaha za maisha.",
      joinNow: "Jiunge Sasa",
      communityEvents: "Matukio ya Kijamii",
      eventsDescription: "Tukio za kijamii zinazotufanya tuungane, kusherehekea maisha na kuwa na furaha pamoja.",
      viewSchedule: "Angalia Ratiba",
      volunteerOpportunities: "Fursa za Kujitolea",
      volunteerDescription: "Kupeana msaada na huduma kwa jamii bila malipo, kutoka moyoni na kwa upendo.",
      volunteerNow: "Jitolee Sasa",
      upcomingEvents: "Matukio Yanayokuja",
      successStories: "Hadithi za Mafanikio",
      volunteerOpps: "Fursa za Kujitolea",
      communityInAction: "Jamii Yetu Kazini",
      communityActionDesc: "Angalia jinsi tunavyojenga na kuinana kama jamii kupitia shughuli mbalimbali",
      joinCommunity: "Jiunge na Jamii Yetu Leo",
      joinCommunityDesc: "Ungana na watu wanaofikiri kama wewe na uanze kujenga uhusiano wa kweli na wenye maana",
      apply: "Jiomba",
      communityVideos: "Video za Jamii",
      // Event details
      event1Date: "12 Januari",
      event1Title: "Sherehe ya Kuzaliwa kwa Jamii",
      event1Desc: "Tukio la kusherehekea mwaka mmoja wa kuwepo kwetu kama jamii",
      event2Date: "25 Januari",
      event2Title: "Semina ya Furaha ya Ndoto",
      event2Desc: "Kujifunza jinsi ya kuishi kwa lengo na kutimiza ndoto zako",
      event3Date: "3 Februari",
      event3Title: "Mafunzo ya Uongozi wa Kijamii",
      event3Desc: "Jifunze uongozi unaowalea na kuinua jamii yako",
      // Success stories
      story1: "Jamii hii imenisaidia kujua thamani yangu na kufurahia maisha bila kujali kipato changu",
      story2: "Kupitia mafunzo ya kujitolea, nimepata ujuzi na furaha isiyoweza kupimwa",
      story3: "Nimeshapata marafiki wa kweli na familia mpya kupitia jamii hii",
      // Volunteer roles
      role1: "Msaidizi wa Mafunzo",
      role1Desc: "Saidia kuandaa na kuendesha mafunzo ya jamii",
      role2: "Mratibu wa Matukio",
      role2Desc: "Saidia kupanga na kuendesha matukio yetu ya kijamii",
      role3: "Mtaalamu wa Digital",
      role3Desc: "Tunatafuta watu wenye ujuzi wa media za kijamii",
      // Gallery items
      gallery1Title: "Sherehe za Jukwaani",
      gallery1Desc: "Wadau wakifurahi msanii wao pendwa",
      gallery2Title: "Sherehe za Pamoja",
      gallery2Desc: "Furaha ya pamoja kupitia matukio ya uwanjani",
      gallery3Title: "Mikono ya Msaada",
      gallery3Desc: "Matembezi ya marathon kwa ajili ya wenye uhitaji",
      // Video details
      video1Title: "Shughuli Zaidi ya Jamii Yetu",
      video1Desc: "Angalia jinsi tunavyofanya kazi pamoja kuleta mabadiliko",
      video2Title: "Maonyesho ya Wanajamii",
      video2Desc: "Mziki, ngoma na furaha kutoka kwa wanajamii wetu",
      video3Title: "Mafunzo ya Ujuzi",
      video3Desc: "Jamii yetu inavyojifunza na kukua pamoja",
      // Tab labels
      eventsTab: "Matukio",
      storiesTab: "Hadithi",
      volunteerTab: "Kujitolea",
      videosTab: "Video"
    },
    en: {
      title: "Our Community",
      description: "Our happiness is not money 💚 — it's sharing, helping each other, and being happy together as one family.",
      communityMembers: "Community Members",
      events: "Events",
      discussions: "Discussions",
      happiness: "Happiness",
      forumDiscussions: "Forum Discussions",
      forumDescription: "A place to talk and share thoughts, challenges, and joys of life.",
      joinNow: "Join Now",
      communityEvents: "Community Events",
      eventsDescription: "Community events that bring us together, celebrate life and have fun together.",
      viewSchedule: "View Schedule",
      volunteerOpportunities: "Volunteer Opportunities",
      volunteerDescription: "Giving help and service to the community without payment, from the heart and with love.",
      volunteerNow: "Volunteer Now",
      upcomingEvents: "Upcoming Events",
      successStories: "Success Stories",
      volunteerOpps: "Volunteer Opportunities",
      communityInAction: "Our Community in Action",
      communityActionDesc: "See how we build and uplift each other as a community through various activities",
      joinCommunity: "Join Our Community Today",
      joinCommunityDesc: "Connect with like-minded people and start building real and meaningful relationships",
      apply: "Apply",
      communityVideos: "Community Videos",
      // Event details
      event1Date: "January 12",
      event1Title: "Community Birthday Celebration",
      event1Desc: "Event to celebrate our one year anniversary as a community",
      event2Date: "January 25",
      event2Title: "Dream Happiness Seminar",
      event2Desc: "Learning how to live with purpose and fulfill your dreams",
      event3Date: "February 3",
      event3Title: "Community Leadership Training",
      event3Desc: "Learn leadership that nurtures and uplifts your community",
      // Success stories
      story1: "This community has helped me know my value and enjoy life regardless of my income",
      story2: "Through volunteer training, I have gained skills and immeasurable happiness",
      story3: "I have found true friends and a new family through this community",
      // Volunteer roles
      role1: "Training Assistant",
      role1Desc: "Help prepare and conduct community training",
      role2: "Event Coordinator",
      role2Desc: "Help plan and run our community events",
      role3: "Digital Specialist",
      role3Desc: "We're looking for people with social media skills",
      // Gallery items
      gallery1Title: "Stage Celebrations",
      gallery1Desc: "Fans enjoying their favorite artist",
      gallery2Title: "Together Celebrations",
      gallery2Desc: "Shared joy through field events",
      gallery3Title: "Helping Hands",
      gallery3Desc: "Marathon walk for those in need",
      // Video details
      video1Title: "More Activities of Our Community",
      video1Desc: "See how we work together to bring about change",
      video2Title: "Community Member Performances",
      video2Desc: "Music, dance and joy from our community members",
      video3Title: "Skills Training",
      video3Desc: "How our community learns and grows together",
      // Tab labels
      eventsTab: "Events",
      storiesTab: "Stories",
      volunteerTab: "Volunteer",
      videosTab: "Videos"
    }
  };

  const t = translations[language as keyof typeof translations];

  // Function za kushughulikia ufikiaji wa vitufe
  const handleJoinForum = (): void => {
    navigate('/forum');
  };

  const handleViewSchedule = (): void => {
    navigate('/events');
  };

  const handleVolunteerNow = (): void => {
    navigate('/volunteer');
  };

  const handleJoinCommunity = (): void => {
    navigate('/register');
  };

  const handleApplyOpportunity = (opportunityId: string): void => {
    navigate('/apply', { state: { opportunityId } });
  };

  const handleViewEventDetails = (eventId: string): void => {
    navigate(`/events/${eventId}`);
  };

  const handlePlayVideo = (videoId: string): void => {
    setPlayingVideo(playingVideo === videoId ? null : videoId);
  };

  // Community Stats
  const communityStats = [
    { number: "5,000+", label: t.communityMembers, icon: <FaUsers className="text-2xl text-green-600" /> },
    { number: "120+", label: t.events, icon: <FaCalendarAlt className="text-2xl text-blue-600" /> },
    { number: "2,500+", label: t.discussions, icon: <FaComments className="text-2xl text-purple-600" /> },
    { number: "98%", label: t.happiness, icon: <FaSmile className="text-2xl text-yellow-600" /> },
  ];

  // Community Highlights
  const communityHighlights: CommunityHighlight[] = [
    {
      icon: <GiTalk className="text-white text-2xl" />,
      title: t.forumDiscussions,
      description: t.forumDescription,
      buttonText: t.joinNow,
      onClick: handleJoinForum,
      bgColor: "from-green-50 to-blue-50",
      borderColor: "border-green-100",
      iconBg: "bg-green-600",
      textColor: "text-green-800",
      buttonColor: "text-green-600"
    },
    {
      icon: <FaHeart className="text-white text-2xl" />,
      title: t.communityEvents,
      description: t.eventsDescription,
      buttonText: t.viewSchedule,
      onClick: handleViewSchedule,
      bgColor: "from-red-50 to-pink-50",
      borderColor: "border-red-100",
      iconBg: "bg-red-500",
      textColor: "text-red-800",
      buttonColor: "text-red-600"
    },
    {
      icon: <FaHandsHelping className="text-white text-2xl" />,
      title: t.volunteerOpportunities,
      description: t.volunteerDescription,
      buttonText: t.volunteerNow,
      onClick: handleVolunteerNow,
      bgColor: "from-yellow-50 to-amber-50",
      borderColor: "border-yellow-100",
      iconBg: "bg-yellow-500",
      textColor: "text-yellow-800",
      buttonColor: "text-yellow-600"
    }
  ];

  // Matukio yanayokuja
  const upcomingEvents = [
    { id: "1", date: t.event1Date, title: t.event1Title, desc: t.event1Desc },
    { id: "2", date: t.event2Date, title: t.event2Title, desc: t.event2Desc },
    { id: "3", date: t.event3Date, title: t.event3Title, desc: t.event3Desc },
  ];

  // Hadithi za mafanikio
  const successStories = [
    { id: "1", author: "Amina K.", story: t.story1 },
    { id: "2", author: "Juma M.", story: t.story2 },
    { id: "3", author: "Neema S.", story: t.story3 },
  ];

  // Fursa za kujitolea
  const volunteerOpportunities = [
    { id: "1", role: t.role1, desc: t.role1Desc },
    { id: "2", role: t.role2, desc: t.role2Desc },
    { id: "3", role: t.role3, desc: t.role3Desc },
  ];

  // Gallery ya jamii - sasa ina picha na video
  const communityGallery: GalleryItem[] = [
    { 
      type: "image",
      media: fan, 
      title: t.gallery1Title, 
      desc: t.gallery1Desc 
    },
    { 
      type: "image",
      media: fans,
      title: t.gallery2Title, 
      desc: t.gallery2Desc 
    },
    { 
      type: "image",
      media: marathon, 
      title: t.gallery3Title, 
      desc: t.gallery3Desc
    }
  ];

  // Video za jamii - sasa zinafanya kazi
  const communityVideos: CommunityVideo[] = [
    {
      id: "video1",
      title: t.video1Title,
      description: t.video1Desc,
      thumbnail: toto1,
      videoUrl: toto,
      duration: "2:45"
    },
    {
      id: "video2", 
      title: t.video2Title,
      description: t.video2Desc,
      thumbnail: billnas1,
      videoUrl: billnas,
      duration: "4:20"
    },
    {
      id: "video3",
      title: t.video3Title,
      description: t.video3Desc,
      thumbnail: friends1,
      videoUrl: friends,
      duration: "3:15"
    }
  ];

  // Tabs - ongeza tab ya video
  const tabs: Tab[] = [
    { id: "events", label: t.eventsTab, icon: <FaCalendarAlt className="mr-2" /> },
    { id: "stories", label: t.storiesTab, icon: <GiAfrica className="mr-2" /> },
    { id: "volunteer", label: t.volunteerTab, icon: <FaHandHoldingHeart className="mr-2" /> },
    { id: "videos", label: t.videosTab, icon: <FaVideo className="mr-2" /> },
  ];

  // Component ya kuonyesha video
  const VideoPlayer = ({ video }: { video: CommunityVideo }) => {
    return (
      <div className="relative">
        {playingVideo === video.id ? (
          <video 
            src={video.videoUrl} 
            controls 
            autoPlay 
            className="w-full h-48 object-cover"
          />
        ) : (
          <>
            <img 
              src={video.thumbnail} 
              alt={video.title}
              className="w-full h-48 object-cover opacity-80"
            />
            <button 
              onClick={() => handlePlayVideo(video.id)}
              className="absolute inset-0 flex items-center justify-center w-full h-full"
            >
              <div className="bg-white bg-opacity-80 rounded-full p-3">
                <FaPlay className="text-green-600 text-xl" />
              </div>
            </button>
            <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
              {video.duration}
            </div>
          </>
        )}
      </div>
    );
  };

  // Component ya kuonyesha media (picha au video)
  const MediaDisplay = ({ item }: { item: GalleryItem }) => {
    if (item.type === "video") {
      return (
        <div className="relative w-full h-72 bg-black">
          {playingVideo === item.media ? (
            <video 
              src={item.media} 
              controls 
              autoPlay 
              className="w-full h-full object-cover"
            />
          ) : (
            <>
              <img 
                src={item.thumbnail} 
                alt={item.title}
                className="w-full h-full object-cover opacity-80"
              />
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  handlePlayVideo(item.media);
                }}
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
          src={item.media} 
          alt={item.title}
          className="w-full h-72 object-cover"
        />
      );
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Heading Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-green-700 mb-4">
          {t.title}
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          {t.description}
        </p>
        <div className="w-24 h-1 bg-green-500 mx-auto mt-6"></div>
      </div>

      {/* Community Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        {communityStats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-lg text-center hover:shadow-xl transition transform hover:-translate-y-1">
            <div className="flex justify-center mb-3">{stat.icon}</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-1">{stat.number}</h3>
            <p className="text-gray-600">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Community Highlights */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        {communityHighlights.map((highlight, index) => (
          <div 
            key={index} 
            className={`bg-gradient-to-br ${highlight.bgColor} rounded-2xl shadow-md p-8 text-center hover:shadow-xl transition transform hover:-translate-y-2 border ${highlight.borderColor}`}
          >
            <div className={`${highlight.iconBg} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
              {highlight.icon}
            </div>
            <h3 className={`font-bold text-xl mb-3 ${highlight.textColor}`}>{highlight.title}</h3>
            <p className="text-gray-600 mb-4">{highlight.description}</p>
            <button 
              onClick={highlight.onClick}
              className={`${highlight.buttonColor} font-semibold flex items-center justify-center mx-auto hover:opacity-80 transition`}
            >
              {highlight.buttonText} <FaArrowRight className="ml-2" />
            </button>
          </div>
        ))}
      </div>

      {/* Tabs Section */}
      <div className="mb-16">
        <div className="flex justify-center mb-8">
          <div className="bg-gray-100 rounded-full p-1 flex flex-wrap justify-center">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 md:px-6 md:py-3 rounded-full flex items-center transition ${
                  activeTab === tab.id
                    ? "bg-green-600 text-white"
                    : "text-gray-600 hover:text-green-700"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {activeTab === "events" && (
            <div>
              <h3 className="text-2xl font-bold mb-6 text-green-700">{t.upcomingEvents}</h3>
              <div className="space-y-6">
                {upcomingEvents.map((event, i) => (
                  <div 
                    key={i} 
                    className="flex items-start p-4 border border-gray-100 rounded-lg hover:bg-green-50 transition cursor-pointer"
                    onClick={() => handleViewEventDetails(event.id)}
                  >
                    <div className="bg-green-100 text-green-800 px-4 py-2 rounded-lg mr-4">
                      <span className="font-bold">{event.date}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">{event.title}</h4>
                      <p className="text-gray-600">{event.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {activeTab === "stories" && (
            <div>
              <h3 className="text-2xl font-bold mb-6 text-green-700">{t.successStories}</h3>
              <div className="space-y-6">
                {successStories.map((story, i) => (
                  <div key={i} className="bg-gray-50 p-6 rounded-lg">
                    <p className="text-gray-700 italic mb-4">"{story.story}"</p>
                    <span className="font-semibold text-green-600">— {story.author}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {activeTab === "volunteer" && (
            <div>
              <h3 className="text-2xl font-bold mb-6 text-green-700">{t.volunteerOpps}</h3>
              <div className="space-y-6">
                {volunteerOpportunities.map((opp, i) => (
                  <div key={i} className="flex justify-between items-center p-4 border border-gray-100 rounded-lg hover:bg-green-50 transition">
                    <div>
                      <h4 className="font-semibold text-lg">{opp.role}</h4>
                      <p className="text-gray-600">{opp.desc}</p>
                    </div>
                    <button 
                      onClick={() => handleApplyOpportunity(opp.id)}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                    >
                      {t.apply}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "videos" && (
            <div>
              <h3 className="text-2xl font-bold mb-6 text-green-700">{t.communityVideos}</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {communityVideos.map((video) => (
                  <div 
                    key={video.id} 
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition cursor-pointer"
                    onClick={() => handlePlayVideo(video.id)}
                  >
                    <VideoPlayer video={video} />
                    <div className="p-4">
                      <h4 className="font-semibold text-lg mb-1">{video.title}</h4>
                      <p className="text-gray-600 text-sm">{video.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Community Gallery */}
      <div className="mb-16">
        <h3 className="text-3xl font-bold mb-6 text-center text-green-700">
          {t.communityInAction}
        </h3>
        <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
          {t.communityActionDesc}
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {communityGallery.map((item, i) => (
            <div
              key={i}
              className="relative group rounded-2xl overflow-hidden shadow-lg cursor-pointer"
              onClick={() => navigate('/gallery')}
            >
              <MediaDisplay item={item} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
                <h4 className="font-semibold text-xl text-white">{item.title}</h4>
                <p className="text-gray-200">{item.desc}</p>
                {item.type === "video" && (
                  <div className="absolute top-4 right-4 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
                    Video
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-10 text-center text-white shadow-lg">
        <GiThreeFriends className="text-5xl mx-auto mb-6" />
        <h3 className="text-3xl font-bold mb-4">{t.joinCommunity}</h3>
        <p className="text-xl mb-6 max-w-2xl mx-auto">
          {t.joinCommunityDesc}
        </p>
        <button 
          onClick={handleJoinCommunity}
          className="bg-white text-green-700 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition transform hover:scale-105"
        >
          {t.joinNow} <FaArrowRight className="inline ml-2" />
        </button>
      </div>
    </div>
  );
}