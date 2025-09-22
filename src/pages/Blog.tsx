import { useState, useEffect } from 'react';
import { FaShoppingCart, FaHeart, FaStar, FaSearch, FaFilter, FaArrowRight, FaTimes, FaCheck, FaPlus, FaMinus, FaUser, FaCalendarAlt, FaClock } from 'react-icons/fa';
import { useLanguage } from '../components/useLanguage'; // Import useLanguage hook
import cart1 from '../assets/cart1.png';
import cart2 from '../assets/cart2.png';
import cart3 from '../assets/cart3.png';
import cart4 from '../assets/cart4.jpg';
import cart5 from '../assets/cart5.png';
import cart6 from '../assets/cart6.png';

// Define the Product type
interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  category: string;
  rating: number;
  description: string;
  sizes: string[];
  colors: string[];
}

// Define the BlogPost type
interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  readTime: string;
}

export default function Blogu() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [cartItems, setCartItems] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedBlogPost, setSelectedBlogPost] = useState<BlogPost | null>(null);
  const [showCartNotification, setShowCartNotification] = useState(false);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const { language } = useLanguage();

  // Tafsiri za lugha
  const translations = {
    sw: {
      title: "Blogu na Bidhaa Zetu",
      description: "Karibu kwenye duka letu la kipekee la bidhaa zenye kauli ya 'Furaha Yetu Sio Pesa' na usome makala zetu za kubadilisha maisha.",
      productsTitle: "Bidhaa Zetu",
      searchPlaceholder: "Tafuta bidhaa...",
      categories: [
        { id: 'all', name: 'Bidhaa Zote' },
        { id: 'tshirts', name: 'T-Shirt' },
        { id: 'sweaters', name: 'Sweater' },
        { id: 'kofia', name: 'Kofia' },
        { id: 'new', name: 'Mpya Kabisa' }
      ],
      blogTitle: "Makala za Blogu",
      viewAll: "Tazama zote",
      readMore: "Soma zaidi",
      by: "Na",
      readTime: "usome",
      ctaTitle: "Jiunge na Jamii Yetu",
      ctaDescription: "Ununue bidhaa zetu na uweze kusema na kudai kuwa 'Furaha Yetu Sio Pesa' popote uendapo",
      viewAllProducts: "Angalia Bidhaa Zote",
      readMoreBlogs: "Soma Zaidi Blogu",
      addToCart: "Weka kwenye Cart",
      chooseOptions: "Chagua Chaguo",
      selectSize: "Chagua Saizi:",
      selectColor: "Chagua Rangi:",
      quantity: "Idadi:",
      cartSuccess: "Bidhaa imeongezwa kwenye cart yako!",
      close: "Funga",
      // Product details
      combo1: 'Combo1 "Furaha Yetu Sio Pesa"',
      combo1Desc: 'Combo1 yenye tshirt, sweta, kofia, pullover, kikombe na "Furaha Yetu Sio Pesa" kwa front na back.',
      combo2: 'Combo2 "Furaha Yetu Sio Pesa"',
      combo2Desc: 'Combo2 yenye tshirt, sweta, kofia, pullover, kikombe na kauli ya "Furaha Yetu Sio Pesa" kwa kifua.',
      combo3: 'Combo3 "Furaha Yetu Sio Pesa"',
      combo3Desc: 'Combo3 yenye tshirt, sweta, kofia, pullover, kikombe na kauli ya "Furaha Yetu Sio Pesa" kwa upande wa mbele.',
      tshirt: 'T-Shirt',
      tshirtDesc: 'T-Shirt yenye ubora wa hali ya juu na maandishi ya "Furaha Yetu Sio Pesa" kwa front na back.',
      kofia: 'Kofia',
      kofiaDesc: 'Kofia yenye staili na kauli ya "Furaha Yetu Sio Pesa" kwa upande wa mbele.',
      sweater: 'Sweater',
      sweaterDesc: 'Sweti laini na ya kupendeza lenye kauli ya "Furaha Yetu Sio Pesa" kwa kifua.',
      // Blog content
      blog1Title: 'Maana Nyuma ya Kauli "Furaha Yetu Sio Pesa"',
      blog1Excerpt: 'Kwa nini tunaiita "Furaha Yetu Sio Pesa"? Somo historia na maana ya kina nyuma ya kauli hii maalum.',
      blog2Title: 'Jinsi ya Kuishi Maisha Yenye Furaha Ya Kweli',
      blog2Excerpt: 'Utafiti na ushauri wa vitendo kuhusu jinsi ya kupata furaha ya kweli isiyotegemea kipato.',
      blog3Title: 'Njia 10 za Kujenga Ujamii Mwema',
      blog3Excerpt: 'Jifunze njia rahisi na zenye nguvu za kujenga ujamii wenye nguvu na wa kusaidiana.'
    },
    en: {
      title: "Our Blog and Products",
      description: "Welcome to our unique store featuring products with the 'Our Happiness Not Money' slogan and read our life-changing articles.",
      productsTitle: "Our Products",
      searchPlaceholder: "Search products...",
      categories: [
        { id: 'all', name: 'All Products' },
        { id: 'tshirts', name: 'T-Shirt' },
        { id: 'sweaters', name: 'Sweater' },
        { id: 'kofia', name: 'Cap' },
        { id: 'new', name: 'New Arrivals' }
      ],
      blogTitle: "Blog Articles",
      viewAll: "View All",
      readMore: "Read More",
      by: "By",
      readTime: "read",
      ctaTitle: "Join Our Community",
      ctaDescription: "Buy our products and be able to say and claim that 'Our Happiness Not Money' anywhere you go",
      viewAllProducts: "View All Products",
      readMoreBlogs: "Read More Blogs",
      addToCart: "Add to Cart",
      chooseOptions: "Choose Options",
      selectSize: "Select Size:",
      selectColor: "Select Color:",
      quantity: "Quantity:",
      cartSuccess: "Product has been added to your cart!",
      close: "Close",
      // Product details
      combo1: 'Combo1 "Our Happiness Not Money"',
      combo1Desc: 'Combo1 with tshirt, sweater, cap, pullover, mug and "Our Happiness Not Money" on front and back.',
      combo2: 'Combo2 "Our Happiness Not Money"',
      combo2Desc: 'Combo2 with tshirt, sweater, cap, pullover, mug and the statement "Our Happiness Not Money" on the chest.',
      combo3: 'Combo3 "Our Happiness Not Money"',
      combo3Desc: 'Combo3 with tshirt, sweater, cap, pullover, mug and the statement "Our Happiness Not Money" on the front side.',
      tshirt: 'T-Shirt',
      tshirtDesc: 'High quality T-Shirt with "Our Happiness Not Money" text on front and back.',
      kofia: 'Cap',
      kofiaDesc: 'Stylish cap with "Our Happiness Not Money" statement on the front.',
      sweater: 'Sweater',
      sweaterDesc: 'Soft and attractive sweater with "Our Happiness Not Money" statement on the chest.',
      // Blog content
      blog1Title: 'The Meaning Behind the Phrase "Our Happiness Not Money"',
      blog1Excerpt: 'Why do we call it "Our Happiness Not Money"? Learn the history and deep meaning behind this special phrase.',
      blog2Title: 'How to Live a Truly Happy Life',
      blog2Excerpt: 'Research and practical advice on how to find true happiness that doesn\'t depend on income.',
      blog3Title: '10 Ways to Build a Good Community',
      blog3Excerpt: 'Learn simple and powerful ways to build a strong and supportive community.'
    }
  };

  const t = translations[language as keyof typeof translations];

  // Aina za bidhaa
  const categories = t.categories;

  // Bidhaa zetu
  const products: Product[] = [
    {
      id: 1,
      name: t.combo1,
      price: 60000,
      oldPrice: 75000,
      image: cart1,
      category: 'Combo1',
      rating: 4.8,
      description: t.combo1Desc,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Buluu', 'Nyeusi', 'Nyeupe', 'Majani']
    },
    {
      id: 2,
      name: t.combo2,
      price: 60000,
      oldPrice: 75000,
      image: cart2,
      category: 'Combo2',
      rating: 4.9,
      description: t.combo2Desc,
      sizes: ['M', 'L', 'XL', 'XXL'],
      colors: ['Kijivu', 'Marungi', 'Nyeusi']
    },
    {
      id: 3,
      name: t.combo3,
      price: 60000,
      oldPrice: 75000,
      image: cart3,
      category: 'Combo3',
      rating: 4.5,
      description: t.combo3Desc,
      sizes: ['M', 'L'],
      colors: ['Nyeusi', 'Kijivu', 'Buluu']
    },
    {
      id: 4,
      name: t.tshirt,
      price: 20000,
      oldPrice: 25000,
      image: cart4,
      category: 'tshirts',
      rating: 4.8,
      description: t.tshirtDesc,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Buluu', 'Nyeusi', 'Nyeupe', 'Majani']
    },
    {
      id: 5,
      name: t.kofia,
      price: 15000,
      oldPrice: 20000,
      image: cart5,
      category: 'kofia',
      rating: 4.9,
      description: t.kofiaDesc,
      sizes: ['M', 'L', 'XL', 'XXL'],
      colors: ['Kijivu', 'Marungi', 'Nyeusi']
    },
    {
      id: 6,
      name: t.sweater,
      price: 25000,
      oldPrice: 30000,
      image: cart6,
      category: 'sweaters',
      rating: 4.5,
      description: t.sweaterDesc,
      sizes: ['M', 'L'],
      colors: ['Nyeusi', 'Kijivu', 'Buluu']
    }
  ];

  // Makala za blogu
  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: t.blog1Title,
      excerpt: t.blog1Excerpt,
      content: language === 'sw' ? `
        <h2 class="text-2xl font-bold mb-4">Historia ya Kauli Yetu</h2>
        <p class="mb-4">Kauli ya "Furaha Yetu Sio Pesa" ilizaliwa mwaka 2018 wakati wa mkutano wa jamii wetu wa kwanza. Tulikuwa tukijadili changamoto za maisha na jinsi gani tungeweza kuwa na furaha ya kweli katika ulimwengu uliojaa matamanio ya kifedha.</p>
        
        <h2 class="text-2xl font-bold mb-4">Maana ya Kiundani</h2>
        <p class="mb-4">Kauli hii ina maana kubwa zaidi ya maneno machache. Inahusu:</p>
        <ul class="list-disc list-inside mb-4">
          <li class="mb-2">Kutafuta furaha katika mambo ya kiuhalisia na kiudongozi</li>
          <li class="mb-2">Kujenga uhusiano wa dhati na watu wengine</li>
          <li class="mb-2">Kutambua thamani ya kuwasaidia wengine</li>
          <li class="mb-2">Kufurahia mambo madogo ya maisha</li>
          <li class="mb-2">Kujenga jamii yenye nguvu na ya kusaidiana</li>
        </ul>
        
        <h2 class="text-2xl font-bold mb-4">Jinsi ya Kuishi Kauli Hii</h2>
        <p class="mb-4">Kuishi kwa kauli hii kunahitaji:</p>
        <ol class="list-decimal list-inside mb-4">
          <li class="mb-2">Kubadilisha mtazamo wako wa maisha</li>
          <li class="mb-2">Kujitolea kwa ajili ya jamii</li>
          <li class="mb-2">Kufurahia wakati ulio nao na watu unawapenda</li>
          <li class="mb-2">Kutafuta rada katika mambo yasiyo na thamani ya kifedha</li>
        </ol>
        
        <p class="mb-4">Tunakuhamasisha ujiunge nasi na uanze safari ya kupata furaha ya kweli isiyotegemea kipato au mali.</p>
      ` : `
        <h2 class="text-2xl font-bold mb-4">History of Our Phrase</h2>
        <p class="mb-4">The phrase "Our Happiness Not Money" was born in 2018 during our community's first meeting. We were discussing life challenges and how we could find true happiness in a world full of financial desires.</p>
        
        <h2 class="text-2xl font-bold mb-4">Deep Meaning</h2>
        <p class="mb-4">This phrase has a much deeper meaning than just a few words. It's about:</p>
        <ul class="list-disc list-inside mb-4">
          <li class="mb-2">Finding happiness in spiritual and meaningful things</li>
          <li class="mb-2">Building genuine relationships with others</li>
          <li class="mb-2">Recognizing the value of helping others</li>
          <li class="mb-2">Enjoying the small things in life</li>
          <li class="mb-2">Building a strong and supportive community</li>
        </ul>
        
        <h2 class="text-2xl font-bold mb-4">How to Live This Phrase</h2>
        <p class="mb-4">Living by this phrase requires:</p>
        <ol class="list-decimal list-inside mb-4">
          <li class="mb-2">Changing your perspective on life</li>
          <li class="mb-2">Dedicating yourself to the community</li>
          <li class="mb-2">Enjoying time with people you love</li>
          <li class="mb-2">Finding joy in things without financial value</li>
        </ol>
        
        <p class="mb-4">We encourage you to join us and start the journey to find true happiness that doesn't depend on income or wealth.</p>
      `,
      image: 'https://images.unsplash.com/photo-1542435503-956c469947f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      date: language === 'sw' ? 'Januari 12, 2024' : 'January 12, 2024',
      author: 'Rajab Mohamed',
      readTime: language === 'sw' ? '5 min' : '5 min'
    },
    {
      id: 2,
      title: t.blog2Title,
      excerpt: t.blog2Excerpt,
      content: language === 'sw' ? `
        <h2 class="text-2xl font-bold mb-4">Furaha ya Kweli vs Furaha ya Kifedha</h2>
        <p class="mb-4">Kuna tofauti kubwa kati ya furaha ya kweli na ile inayotokana na mali au kipato. Furaha ya kweli:</p>
        <ul class="list-disc list-inside mb-4">
          <li class="mb-2">Haikosi haraka kama furaha ya kifedha</li>
          <li class="mb-2">Haiathiriwi na mabadiliko ya kiuchumi</li>
          <li class="mb-2">Inaendelea kukua na kuongezeka</li>
          <li class="mb-2">Inaathiri vyema afya yako ya akili na mwili</li>
        </ul>
        
        <h2 class="text-2xl font-bold mb-4">Hatua za Kupata Furaha ya Kweli</h2>
        <p class="mb-4">Baadhi ya hatua unaweza kuchukua ili kupata furaha ya kweli:</p>
        <ol class="list-decimal list-inside mb-4">
          <li class="mb-2"><strong>Jenga uhusiano wa kina</strong> - Wekeza wakati na nishati kujenga uhusiano na watu wanaoikusudia maisha yako</li>
          <li class="mb-2"><strong>Fanya kazi zenye maana</strong> - Tambua thamani ya mchango wako kwa jamii</li>
          <li class="mb-2"><strong>Jitolee kuwasaidia wengine</strong> - Hakuna kinachokuletea furaha zaidi ya kuwasaidia wale walio na mahitaji</li>
          <li class="mb-2"><strong>Shukuru</strong> - Zingatia mambo mazuri uliyonayo badala ya kukosa</li>
          <li class="mb-2"><strong>ishi sasa</strong> - Usiwie na majonzi ya jana au wasiwasi wa kesho</li>
        </ol>
        
        <h2 class="text-2xl font-bold mb-4">Mfumo wa Furaha ya Kweli</h2>
        <p class="mb-4">Furaha ya kweli inafuata mfumo rahisi:</p>
        <p class="mb-4 bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
          <strong>Ukaribu + Kusaidia + Kushukuru = Furaha ya Kweli</strong>
        </p>
        
        <p class="mb-4">Anza leo kwa kubadilisha mtazamo wako na kujikita katika mambo yanayokuleta furaha ya kweli na ya kudumu.</p>
      ` : `
        <h2 class="text-2xl font-bold mb-4">True Happiness vs Financial Happiness</h2>
        <p class="mb-4">There's a big difference between true happiness and that which comes from wealth or income. True happiness:</p>
        <ul class="list-disc list-inside mb-4">
          <li class="mb-2">Doesn't fade quickly like financial happiness</li>
          <li class="mb-2">Isn't affected by economic changes</li>
          <li class="mb-2">Continues to grow and increase</li>
          <li class="mb-2">Positively affects your mental and physical health</li>
        </ul>
        
        <h2 class="text-2xl font-bold mb-4">Steps to Find True Happiness</h2>
        <p class="mb-4">Some steps you can take to find true happiness:</p>
        <ol class="list-decimal list-inside mb-4">
          <li class="mb-2"><strong>Build deep relationships</strong> - Invest time and energy in building relationships with people who care about your life</li>
          <li class="mb-2"><strong>Do meaningful work</strong> - Recognize the value of your contribution to the community</li>
          <li class="mb-2"><strong>Volunteer to help others</strong> - Nothing brings you more happiness than helping those in need</li>
          <li class="mb-2"><strong>Be grateful</strong> - Focus on the good things you have rather than what you lack</li>
          <li class="mb-2"><strong>Live in the present</strong> - Don't dwell on past sorrows or future worries</li>
        </ol>
        
        <h2 class="text-2xl font-bold mb-4">Formula for True Happiness</h2>
        <p class="mb-4">True happiness follows a simple formula:</p>
        <p class="mb-4 bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
          <strong>Connection + Helping + Gratitude = True Happiness</strong>
        </p>
        
        <p class="mb-4">Start today by changing your perspective and focusing on things that bring you true and lasting happiness.</p>
      `,
      image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      date: language === 'sw' ? 'Januari 5, 2024' : 'January 5, 2024',
      author: 'Amina Juma',
      readTime: language === 'sw' ? '7 min' : '7 min'
    },
    {
      id: 3,
      title: t.blog3Title,
      excerpt: t.blog3Excerpt,
      content: language === 'sw' ? `
        <h2 class="text-2xl font-bold mb-4">Kwa Nini Ujamii Unafaa?</h2>
        <p class="mb-4">Ujamii mwema ni msingi wa maisha bora. Unatupa:</p>
        <ul class="list-disc list-inside mb-4">
          <li class="mb-2">Mfumo wa msaada wa kihemko na kiuchumi</li>
          <li class="mb-2">Fursa ya kushiriki mawazo na mitazamo</li>
          <li class="mb-2">Ushirikiano katika kutatua matatizo</li>
          <li class="mb-2">Furaha ya pamoja na sherehe</li>
        </ul>
        
        <h2 class="text-2xl font-bold mb-4">Njia 10 za Kujenga Ujamii Mwema</h2>
        
        <h3 class="text-xl font-semibold mt-6 mb-2">1. Anza na Mawasiliano Mazuri</h3>
        <p class="mb-4">Zungumza na watu kwa heshima na active listening. Sikiliza kwa makini na uwe na ufahamu wa jamil.</p>
        
        <h3 class="text-xl font-semibold mt-6 mb-2">2. Unda Mikusanyiko ya Kijamii</h3>
        <p class="mb-4">Panga matukio ya kukutania na kujana. Hii inaweza kuwa sherehe, mazoezi, au mikusanyiko ya kujifunza.</p>
        
        <h3 class="text-xl font-semibold mt-6 mb-2">3. Toa Msaada Unapoweza</h3>
        <p class="mb-4">Wasaidie wengine walipo na changamoto. Msaada wowote—wa kifedha, kihemko, au wa vitendo—unachangia ujenzi wa jamii.</p>
        
        <h3 class="text-xl font-semibold mt-6 mb-2">4. Shiriki Stori Zako</h3>
        <p class="mb-4">Watu hujenga ukaribu kwa kushirika stori za maisha. Toa nafasi kwa wengine kufanya hivyo pia.</p>
        
        <h3 class="text-xl font-semibold mt-6 mb-2">5. Jenga Uaminifu</h3>
        <p class="mb-4">Kuwa waaminifu na wa kweli. Uaminifu ndio msingi wa uhusiano wowote wa kina.</p>
        
        <h3 class="text-xl font-semibold mt-6 mb-2">6. Sherehekea Mafanikio ya Wengine</h3>
        <p class="mb-4">Waonyeshe watu kwamba unajali mafanikio yao. Hii inaimarisha hisia za pamoja.</p>
        
        <h3 class="text-xl font-semibold mt-6 mb-2">7. Unda Miradi ya Pamoja</h3>
        <p class="mb-4">Fanya kazi pamoja kwenye miradi mbalimbali. Hii inaweza kuwa kujenga kitu, kuanzisha shughuli, au kutatua tatizo la kijamii.</p>
        
        <h3 class="text-xl font-semibold mt-6 mb-2">8. Weka Mipaka ya Uwiano</h3>
        <p class="mb-4">Hakikisha uhusiano wako na watu haukukiukii haki zao au zako. Heshima ya pande zote ni muhimu.</p>
        
        <h3 class="text-xl font-semibold mt-6 mb-2">9. Endesha Mazungumzo Mazuri</h3>
        <p class="mb-4">Zua mazungumzo yenye maana na yanayohimiza watu kujifunza na kukua pamoja.</p>
        
        <h3 class="text-xl font-semibold mt-6 mb-2">10. Kuwa Mfano Mazuri</h3>
        <p class="mb-4">Onyesha njia kwa mfano wako mwenyewe. Watu hujifunza zaidi kwa kuona matendo kuliko maneno.</p>
        
        <h2 class="text-2xl font-bold mb-4">Hitimisho</h2>
        <p class="mb-4">Kujenga jamii mwema siyo kazi ya siku moja, lakini ni moja ya uwekezaji muhimu zaidi unaoweza kufanya kwa furaha yako na ya wengine. Anza leo kwa hatua ndogo, na utaona jamii yako ikikua na kukua.</p>
      ` : `
        <h2 class="text-2xl font-bold mb-4">Why Community Matters</h2>
        <p class="mb-4">A good community is the foundation of a better life. It gives us:</p>
        <ul class="list-disc list-inside mb-4">
          <li class="mb-2">A system of emotional and economic support</li>
          <li class="mb-2">Opportunity to share thoughts and perspectives</li>
          <li class="mb-2">Collaboration in solving problems</li>
          <li class="mb-2">Shared joy and celebration</li>
        </ul>
        
        <h2 class="text-2xl font-bold mb-4">10 Ways to Build a Good Community</h2>
        
        <h3 class="text-xl font-semibold mt-6 mb-2">1. Start with Good Communication</h3>
        <p class="mb-4">Speak to people with respect and active listening. Listen carefully and be aware of the community.</p>
        
        <h3 class="text-xl font-semibold mt-6 mb-2">2. Create Social Gatherings</h3>
        <p class="mb-4">Plan events to meet and get to know each other. This can be celebrations, exercises, or learning gatherings.</p>
        
        <h3 class="text-xl font-semibold mt-6 mb-2">3. Offer Help When You Can</h3>
        <p class="mb-4">Help others when they face challenges. Any help—financial, emotional, or practical—contributes to community building.</p>
        
        <h3 class="text-xl font-semibold mt-6 mb-2">4. Share Your Stories</h3>
        <p class="mb-4">People build closeness by sharing life stories. Give others the opportunity to do so too.</p>
        
        <h3 class="text-xl font-semibold mt-6 mb-2">5. Build Trust</h3>
        <p class="mb-4">Be honest and genuine. Trust is the foundation of any deep relationship.</p>
        
        <h3 class="text-xl font-semibold mt-6 mb-2">6. Celebrate Others' Successes</h3>
        <p class="mb-4">Show people that you care about their achievements. This strengthens feelings of togetherness.</p>
        
        <h3 class="text-xl font-semibold mt-6 mb-2">7. Create Joint Projects</h3>
        <p class="mb-4">Work together on various projects. This can be building something, starting activities, or solving a community problem.</p>
        
        <h3 class="text-xl font-semibold mt-6 mb-2">8. Set Balanced Boundaries</h3>
        <p class="mb-4">Ensure your relationships with people don't violate their rights or yours. Mutual respect is important.</p>
        
        <h3 class="text-xl font-semibold mt-6 mb-2">9. Facilitate Good Conversations</h3>
        <p class="mb-4">Initiate meaningful conversations that encourage people to learn and grow together.</p>
        
        <h3 class="text-xl font-semibold mt-6 mb-2">10. Be a Good Example</h3>
        <p class="mb-4">Lead by your own example. People learn more by seeing actions than words.</p>
        
        <h2 class="text-2xl font-bold mb-4">Conclusion</h2>
        <p class="mb-4">Building a good community is not a one-day job, but it's one of the most important investments you can make for your happiness and that of others. Start today with small steps, and you'll see your community grow and flourish.</p>
      `,
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      date: language === 'sw' ? 'Desemba 28, 2023' : 'December 28, 2023',
      author: 'Juma Athumani',
      readTime: language === 'sw' ? '6 min' : '6 min'
    }
  ];

  // Kusanya bidhaa zilizochaguliwa
  const filteredProducts = products.filter(product => {
    return activeCategory === 'all' || product.category === activeCategory;
  });

  // Ongeza kwenye cart
  const addToCart = () => {
    if (selectedProduct) {
      setCartItems(cartItems + quantity);
      setShowCartNotification(true);
      setSelectedProduct(null);
      
      // Futa notification baada ya sekunde 3
      setTimeout(() => {
        setShowCartNotification(false);
      }, 3000);
    }
  };

  // Fungua modal ya bidhaa
  const openProductModal = (product: Product) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes[0]);
    setSelectedColor(product.colors[0]);
    setQuantity(1);
  };

  // Fungua modal ya blogu
  const openBlogModal = (post: BlogPost) => {
    setSelectedBlogPost(post);
  };

  // Funga modal zote
  const closeAllModals = () => {
    setSelectedProduct(null);
    setSelectedBlogPost(null);
  };

  // Ongeza idadi ya bidhaa
  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  // Punguza idadi ya bidhaa
  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  // Kazi za mishale na vitufe
  const handleViewAllProducts = () => {
    setActiveCategory('all');
    // Scroll to products section
    document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleViewAllBlogs = () => {
    // Navigate to all blogs page
    setSelectedBlogPost(null);
    // Scroll to products section
    document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    alert(language === 'sw' ? 'Inatafuta bidhaa...' : 'Searching products...');
  };

  // Weka event listener kwa kubonyeza nje ya modal
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const modalContent = document.querySelector('.modal-content');
      if (modalContent && !modalContent.contains(e.target as Node)) {
        closeAllModals();
      }
    };

    if (selectedProduct || selectedBlogPost) {
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'auto';
    };
  }, [selectedProduct, selectedBlogPost]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Notification ya kuongeza kwenye cart */}
      {showCartNotification && (
        <div className="fixed top-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center">
          <FaCheck className="mr-2" />
          {t.cartSuccess}
        </div>
      )}

      {/* Modal ya bidhaa */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto modal-content">
            <div className="flex justify-between items-center p-6 border-b">
              <h3 className="text-xl font-bold">{selectedProduct.name}</h3>
              <button 
                onClick={closeAllModals}
                className="text-gray-500 hover:text-gray-700"
              >
                <FaTimes className="text-xl" />
              </button>
            </div>
            
            <div className="p-6 flex flex-col md:flex-row gap-6">
              <div className="md:w-1/2">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name}
                  className="w-full h-72 object-cover rounded-lg"
                />
              </div>
              
              <div className="md:w-1/2">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className={i < Math.floor(selectedProduct.rating) ? "fill-current" : "text-gray-300"} />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 ml-2">({selectedProduct.rating})</span>
                </div>
                
                <p className="text-gray-600 mb-4">{selectedProduct.description}</p>
                
                <div className="mb-4">
                  <span className="font-bold text-green-700 text-xl">Tsh {selectedProduct.price.toLocaleString()}</span>
                  {selectedProduct.oldPrice && (
                    <span className="text-gray-400 line-through text-sm ml-2">Tsh {selectedProduct.oldPrice.toLocaleString()}</span>
                  )}
                </div>
                
                <div className="mb-4">
                  <h4 className="font-semibold mb-2">{t.selectSize}</h4>
                  <div className="flex gap-2">
                    {selectedProduct.sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-3 py-2 rounded border ${
                          selectedSize === size 
                            ? 'bg-green-600 text-white border-green-600' 
                            : 'bg-gray-100 border-gray-300 hover:bg-gray-200'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="mb-4">
                  <h4 className="font-semibold mb-2">{t.selectColor}</h4>
                  <div className="flex gap-2">
                    {selectedProduct.colors.map(color => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-3 py-2 rounded border ${
                          selectedColor === color 
                            ? 'bg-green-600 text-white border-green-600' 
                            : 'bg-gray-100 border-gray-300 hover:bg-gray-200'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-semibold mb-2">{t.quantity}</h4>
                  <div className="flex items-center">
                    <button 
                      onClick={decreaseQuantity}
                      className="bg-gray-200 px-3 py-2 rounded-l"
                    >
                      <FaMinus />
                    </button>
                    <span className="bg-gray-100 px-4 py-2">{quantity}</span>
                    <button 
                      onClick={increaseQuantity}
                      className="bg-gray-200 px-3 py-2 rounded-r"
                    >
                      <FaPlus />
                    </button>
                  </div>
                </div>
                
                <button 
                  onClick={addToCart}
                  className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition flex items-center justify-center"
                >
                  <FaShoppingCart className="mr-2" /> {t.addToCart} - Tsh {(selectedProduct.price * quantity).toLocaleString()}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal ya blogu */}
      {selectedBlogPost && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto modal-content">
            <div className="flex justify-between items-center p-6 border-b">
              <h3 className="text-xl font-bold">{selectedBlogPost.title}</h3>
              <button 
                onClick={closeAllModals}
                className="text-gray-500 hover:text-gray-700"
              >
                <FaTimes className="text-xl" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex items-center mb-6 text-sm text-gray-500">
                <div className="flex items-center mr-4">
                  <FaUser className="mr-2" />
                  <span>{selectedBlogPost.author}</span>
                </div>
                <div className="flex items-center mr-4">
                  <FaCalendarAlt className="mr-2" />
                  <span>{selectedBlogPost.date}</span>
                </div>
                <div className="flex items-center">
                  <FaClock className="mr-2" />
                  <span>{selectedBlogPost.readTime} {t.readTime}</span>
                </div>
              </div>
              
              <img 
                src={selectedBlogPost.image} 
                alt={selectedBlogPost.title}
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
              
              <div 
                className="prose max-w-none"
                dangerouslySetInnerHTML={{ __html: selectedBlogPost.content }}
              />
              
              <div className="mt-8 pt-6 border-t border-gray-200">
                <button 
                  onClick={closeAllModals}
                  className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
                >
                  {t.close}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Kichwa cha Blogu na Bidhaa */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-green-700 mb-4">{t.title}</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          {t.description}
        </p>
      </div>

      {/* Sehemu ya Bidhaa */}
      <div id="products-section" className="mb-20">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-4 md:mb-0">{t.productsTitle}</h2>
          
          <div className="flex flex-wrap gap-4">
            <form onSubmit={handleSearch} className="relative">
              <input 
                type="text" 
                placeholder={t.searchPlaceholder} 
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <FaSearch className="absolute left-3 top-3 text-gray-400" />
            </form>
            
            <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg">
              <FaFilter className="text-gray-600" />
              <select 
                value={activeCategory}
                onChange={(e) => setActiveCategory(e.target.value)}
                className="bg-transparent focus:outline-none"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Orodha ya Bidhaa */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1">
              <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-64 object-cover cursor-pointer"
                  onClick={() => openProductModal(product)}
                />
                <button className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md hover:bg-red-500 hover:text-white transition z-10">
                  <FaHeart className="text-gray-600 hover:text-white" />
                </button>
                {product.oldPrice && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-2 py-1 rounded text-sm z-10">
                    {Math.round((1 - product.price / product.oldPrice) * 100)}% OFF
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <div className="flex items-center mb-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className={i < Math.floor(product.rating) ? "fill-current" : "text-gray-300"} />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 ml-2">({product.rating})</span>
                </div>
                
                <h3 className="font-semibold text-lg mb-2 cursor-pointer" onClick={() => openProductModal(product)}>
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="font-bold text-green-700 text-lg">Tsh {product.price.toLocaleString()}</span>
                    {product.oldPrice && (
                      <span className="text-gray-400 line-through text-sm ml-2">Tsh {product.oldPrice.toLocaleString()}</span>
                    )}
                  </div>
                </div>
                
                <button 
                  onClick={() => openProductModal(product)}
                  className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition flex items-center justify-center"
                >
                  <FaShoppingCart className="mr-2" /> {t.chooseOptions}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sehemu ya Blogu */}
      <div className="mb-16">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800">{t.blogTitle}</h2>
          <button 
            onClick={handleViewAllBlogs}
            className="text-green-600 font-semibold flex items-center hover:text-green-700 transition"
          >
            {t.viewAll} <FaArrowRight className="ml-2" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map(post => (
            <div key={post.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1">
              <img 
                src={post.image} 
                alt={post.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <span>{post.date}</span>
                  <span className="mx-2">•</span>
                  <span>{post.readTime} {t.readTime}</span>
                </div>
                <h3 className="font-semibold text-xl mb-3">{post.title}</h3>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <div className="flex justify-between items-center">
                  <span className="text-green-600 font-semibold">{t.by} {post.author}</span>
                  <button 
                    onClick={() => openBlogModal(post)}
                    className="text-green-600 font-semibold flex items-center hover:text-green-700 transition"
                  >
                    {t.readMore} <FaArrowRight className="ml-2" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Wito wa Hatua */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-10 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">{t.ctaTitle}</h2>
        <p className="text-xl mb-6 max-w-2xl mx-auto">
          {t.ctaDescription}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={handleViewAllProducts}
            className="bg-white text-green-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition transform hover:scale-105"
          >
            {t.viewAllProducts}
          </button>
          <button 
            onClick={handleViewAllBlogs}
            className="border border-white text-white px-6 py-3 rounded-lg hover:bg-white hover:text-green-600 transition"
          >
            {t.readMoreBlogs}
          </button>
        </div>
      </div>
    </div>
  );
}