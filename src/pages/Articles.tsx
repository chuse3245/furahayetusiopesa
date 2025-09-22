import React, { useState } from 'react';
import { FaHandHoldingHeart, FaDonate, FaUsers, FaHeart, FaShieldAlt, FaGift, FaArrowRight, FaCreditCard, FaMobileAlt, FaMoneyBillWave } from 'react-icons/fa';
import { GiReceiveMoney, GiPayMoney, GiAfrica } from 'react-icons/gi';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../components/useLanguage'; // Import useLanguage hook

export default function Donate() {
  const [donationAmount, setDonationAmount] = useState<number>(0);
  const [donationType, setDonationType] = useState<string>('one-time');
  const [paymentMethod, setPaymentMethod] = useState<string>('mobile');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const navigate = useNavigate();
  const { language } = useLanguage();

  // Tafsiri za lugha
  const translations = {
    sw: {
      title: "Toa Mchango Wako",
      description: "Usaidizi wako unasaidia kuleta mabadiliko halisi maishani mwa watu. Pamoja tunaweza kueneza furaha na upendo.",
      financialDonation: "Mchango wa Fedha",
      donationType: "Aina ya Mchango",
      oneTime: "Mara Moja",
      monthly: "Kila Mwezi",
      chooseAmount: "Chagua Kiasi",
      customAmount: "Kiasi Kingine",
      enterAmount: "Weka Kiasi Chungu",
      amountPlaceholder: "Weka kiasi cha TZS",
      paymentMethod: "Njia ya Malipo",
      mobilePayment: "Malipo ya Simu",
      bank: "Benki",
      bankCard: "Kadi ya Benki",
      phoneNumber: "Nambari ya Simu",
      phonePlaceholder: "Weka nambari yako ya simu",
      mobileNetworks: "Tunatumia: M-Pesa, Tigo Pesa, Airtel Money",
      chooseBank: "Chagua Benki",
      selectBank: "Chagua benki yako",
      securityNote: "Malipo yako yanalindwa kwa usalama. Tunatumia mfumo salama wa malipo.",
      proceedPayment: "Endelea na Malipo",
      submitting: "Inatuma...",
      otherWays: "Njia Zingine za Kusaidia",
      materialDonation: "Mchango wa Vifaa",
      materialDescription: "Tunakubali michango ya vifaa kama vitabu, kompyuta, na vifaa vya ofisi.",
      contactUs: "Wasiliana nasi",
      volunteer: "Kujitolea kwa Muda",
      volunteerDescription: "Toa muda wako na ujuzi wako kusaidia katika shughuli mbalimbali za jamii yetu.",
      volunteerNow: "Jitolee sasa",
      programSharing: "Usambazaji wa Programu",
      programDescription: "Saidia kueneza ujumbe wetu kwa kushiriki programu zetu na marafiki na familia.",
      shareNow: "Shiriki sasa",
      paymentSecurity: "Usalama wa Malipo",
      securityTitle: "Usalama wa Malipo",
      securityPoints: [
        "Malipo yanalindwa kwa usalama wa hali ya juu",
        "Hatuhifadhi taarifa zako za kifedha",
        "Ripoti zote za matumizi zinapatikana kwa wachangiaji",
        "Tunashirikiana na benki zilizoidhinishwa na BOT"
      ],
      impactTitle: "Athari ya Mchango Wako",
      impactDescription: "Angalia jinsi mchango wako unavyosaidia kubadilisha maisha na kuleta furaha kwa jamii",
      education: "Elimu ya Furaha kwa Watoto",
      educationDescription: "Mchango wako unasaidia kupeleka mafunzo ya furaha na ustawi kwa watoto 500 katika shule za msingi",
      supportGroups: "Vikundi vya Usaidizi",
      supportDescription: "Tunasaidia kuanzisha vikundi 12 vya usaidizi kwa wanajamii wenye changamoto za kisaikolojia",
      skillsTraining: "Mafunzo ya Ujuzi",
      skillsDescription: "Wanajamii 250 wamepata ujuzi wa kuleta kipato kupitia mafunzo yetu ya ujuzi maishani",
      transparencyTitle: "Uwazi na Uwajibikaji",
      transparencyDescription: "Tunaamini katika uwazi kamili katika matumizi ya rasilimali zetu",
      programPercentage: "Ya michango inakwenda moja kwa moja kwa programu",
      peopleHelped: "Watu waliosaidika kupitia michango yako",
      monthlyReports: "Tunatoa ripoti za matumizi ya fedha kwa wachangiaji",
      contactTitle: "Maswali au Hitaji la Usaidizi?",
      contactDescription: "Tupo hapa kukusikiliza na kukujibu maswali yako yote kuhusu michango na usaidizi.",
      learnMore: "Somo Zaidi",
      successMessage: "Asante sana kwa mchango wako wa {amount} TZS! Malipo yako yamepokewa.",
      banks: ["CRDB Bank", "NMB Bank", "Standard Chartered"]
    },
    en: {
      title: "Make Your Donation",
      description: "Your support helps bring real change to people's lives. Together we can spread happiness and love.",
      financialDonation: "Financial Donation",
      donationType: "Donation Type",
      oneTime: "One Time",
      monthly: "Monthly",
      chooseAmount: "Choose Amount",
      customAmount: "Other Amount",
      enterAmount: "Enter Custom Amount",
      amountPlaceholder: "Enter amount in TZS",
      paymentMethod: "Payment Method",
      mobilePayment: "Mobile Payment",
      bank: "Bank",
      bankCard: "Bank Card",
      phoneNumber: "Phone Number",
      phonePlaceholder: "Enter your phone number",
      mobileNetworks: "We use: M-Pesa, Tigo Pesa, Airtel Money",
      chooseBank: "Choose Bank",
      selectBank: "Select your bank",
      securityNote: "Your payment is securely protected. We use a secure payment system.",
      proceedPayment: "Proceed to Payment",
      submitting: "Submitting...",
      otherWays: "Other Ways to Help",
      materialDonation: "Material Donation",
      materialDescription: "We accept donations of materials such as books, computers, and office equipment.",
      contactUs: "Contact Us",
      volunteer: "Volunteer Time",
      volunteerDescription: "Give your time and skills to help in various community activities.",
      volunteerNow: "Volunteer Now",
      programSharing: "Program Sharing",
      programDescription: "Help spread our message by sharing our programs with friends and family.",
      shareNow: "Share Now",
      paymentSecurity: "Payment Security",
      securityTitle: "Payment Security",
      securityPoints: [
        "Payments are protected with high-level security",
        "We do not store your financial information",
        "All usage reports are available to donors",
        "We partner with BOT-approved banks"
      ],
      impactTitle: "Impact of Your Donation",
      impactDescription: "See how your donation helps change lives and bring joy to the community",
      education: "Happiness Education for Children",
      educationDescription: "Your donation helps deliver happiness and wellness training to 500 children in primary schools",
      supportGroups: "Support Groups",
      supportDescription: "We help establish 12 support groups for community members with psychological challenges",
      skillsTraining: "Skills Training",
      skillsDescription: "250 community members have gained income-generating skills through our life skills training",
      transparencyTitle: "Transparency and Accountability",
      transparencyDescription: "We believe in complete transparency in the use of our resources",
      programPercentage: "Of donations go directly to programs",
      peopleHelped: "People helped through your donations",
      monthlyReports: "We provide financial usage reports to donors",
      contactTitle: "Questions or Need Help?",
      contactDescription: "We're here to listen and answer all your questions about donations and support.",
      learnMore: "Learn More",
      successMessage: "Thank you very much for your donation of {amount} TZS! Your payment has been received.",
      banks: ["CRDB Bank", "NMB Bank", "Standard Chartered"]
    }
  };

  const t = translations[language as keyof typeof translations];

  const handleDonationSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate payment processing
    setTimeout(() => {
      const successMessage = t.successMessage.replace('{amount}', donationAmount.toLocaleString());
      alert(successMessage);
      setDonationAmount(0);
      setPhoneNumber('');
      setIsSubmitting(false);
    }, 2000);
  };

  const handleContactUs = (): void => {
    navigate('/contact');
  };

  const handleLearnMore = (): void => {
    navigate('/about');
  };

  const donationOptions = [
    { amount: 10000, label: `TZS 10,000` },
    { amount: 25000, label: `TZS 25,000` },
    { amount: 50000, label: `TZS 50,000` },
    { amount: 100000, label: `TZS 100,000` },
    { amount: 0, label: t.customAmount }
  ];

  const impactStories = [
    {
      title: t.education,
      description: t.educationDescription,
      icon: <FaHeart className="text-red-500 text-2xl" />
    },
    {
      title: t.supportGroups,
      description: t.supportDescription,
      icon: <FaUsers className="text-blue-500 text-2xl" />
    },
    {
      title: t.skillsTraining,
      description: t.skillsDescription,
      icon: <FaGift className="text-green-500 text-2xl" />
    }
  ];

  const paymentMethods = [
    { id: 'mobile', name: t.mobilePayment, icon: <FaMobileAlt className="text-2xl" /> },
    { id: 'bank', name: t.bank, icon: <FaMoneyBillWave className="text-2xl" /> },
    { id: 'card', name: t.bankCard, icon: <FaCreditCard className="text-2xl" /> }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Kichwa */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
          <FaHandHoldingHeart className="text-green-600 text-2xl" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-green-700 mb-4">{t.title}</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          {t.description}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 mb-16">
        {/* Mchango wa Fedha */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="flex items-center mb-6">
            <div className="bg-green-100 p-3 rounded-full mr-4">
              <GiPayMoney className="text-green-600 text-2xl" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">{t.financialDonation}</h2>
          </div>

          <form onSubmit={handleDonationSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t.donationType}</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDonationType('one-time')}
                  className={`py-3 px-4 rounded-lg border transition ${
                    donationType === 'one-time'
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : 'border-gray-300 text-gray-600 hover:border-green-300'
                  }`}
                >
                  {t.oneTime}
                </button>
                <button
                  type="button"
                  onClick={() => setDonationType('monthly')}
                  className={`py-3 px-4 rounded-lg border transition ${
                    donationType === 'monthly'
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : 'border-gray-300 text-gray-600 hover:border-green-300'
                  }`}
                >
                  {t.monthly}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t.chooseAmount}</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {donationOptions.map((option, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setDonationAmount(option.amount)}
                    className={`py-3 px-4 rounded-lg border transition ${
                      donationAmount === option.amount
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : 'border-gray-300 text-gray-600 hover:border-green-300'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {donationAmount === 0 && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t.enterAmount}</label>
                <input
                  type="number"
                  value={donationAmount === 0 ? '' : donationAmount}
                  onChange={(e) => setDonationAmount(Number(e.target.value))}
                  placeholder={t.amountPlaceholder}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  min="1000"
                />
              </div>
            )}

            {donationAmount > 0 && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.paymentMethod}</label>
                  <div className="grid grid-cols-1 gap-2">
                    {paymentMethods.map((method) => (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        className={`p-4 rounded-lg border transition flex items-center space-x-3 ${
                          paymentMethod === method.id
                            ? 'border-green-500 bg-green-50 text-green-700'
                            : 'border-gray-300 text-gray-600 hover:border-green-300'
                        }`}
                      >
                        {method.icon}
                        <span>{method.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {paymentMethod === 'mobile' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t.phoneNumber}</label>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder={t.phonePlaceholder}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      required
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      {t.mobileNetworks}
                    </p>
                  </div>
                )}

                {paymentMethod === 'bank' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t.chooseBank}</label>
                    <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500">
                      <option value="">{t.selectBank}</option>
                      {t.banks.map((bank, index) => (
                        <option key={index} value={bank.toLowerCase().replace(' ', '_')}>
                          {bank}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </>
            )}

            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-start">
                <FaShieldAlt className="text-blue-500 text-xl mt-1 mr-3" />
                <p className="text-blue-700 text-sm">
                  {t.securityNote}
                </p>
              </div>
            </div>

            <button
              type="submit"
              disabled={donationAmount <= 0 || isSubmitting}
              className="w-full bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-700 transition disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  {t.submitting}
                </>
              ) : (
                `${t.proceedPayment} ${donationAmount > 0 ? `- TZS ${donationAmount.toLocaleString()}` : ''}`
              )}
            </button>
          </form>
        </div>

        {/* Njia Mbadala za Usaidizi */}
        <div>
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="flex items-center mb-6">
              <div className="bg-blue-100 p-3 rounded-full mr-4">
                <GiReceiveMoney className="text-blue-600 text-2xl" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">{t.otherWays}</h2>
            </div>

            <div className="space-y-4">
              <div className="p-4 border border-gray-200 rounded-lg hover:border-green-300 transition">
                <h3 className="font-semibold text-lg mb-2">{t.materialDonation}</h3>
                <p className="text-gray-600 mb-3">
                  {t.materialDescription}
                </p>
                <button 
                  onClick={handleContactUs}
                  className="text-green-600 font-medium flex items-center"
                >
                  {t.contactUs} <FaArrowRight className="ml-2" />
                </button>
              </div>

              <div className="p-4 border border-gray-200 rounded-lg hover:border-green-300 transition">
                <h3 className="font-semibold text-lg mb-2">{t.volunteer}</h3>
                <p className="text-gray-600 mb-3">
                  {t.volunteerDescription}
                </p>
                <button 
                  onClick={handleContactUs}
                  className="text-green-600 font-medium flex items-center"
                >
                  {t.volunteerNow} <FaArrowRight className="ml-2" />
                </button>
              </div>

              <div className="p-4 border border-gray-200 rounded-lg hover:border-green-300 transition">
                <h3 className="font-semibold text-lg mb-2">{t.programSharing}</h3>
                <p className="text-gray-600 mb-3">
                  {t.programDescription}
                </p>
                <button 
                  onClick={handleContactUs}
                  className="text-green-600 font-medium flex items-center"
                >
                  {t.shareNow} <FaArrowRight className="ml-2" />
                </button>
              </div>
            </div>
          </div>

          {/* Taarifa za Usalama */}
          <div className="bg-yellow-50 rounded-2xl p-6 border border-yellow-200">
            <div className="flex items-start mb-4">
              <FaShieldAlt className="text-yellow-600 text-xl mt-1 mr-3" />
              <h3 className="font-semibold text-lg text-yellow-800">{t.securityTitle}</h3>
            </div>
            <ul className="space-y-2 text-yellow-700">
              {t.securityPoints.map((point, index) => (
                <li key={index} className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Athari ya Mchango Wako */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8 mb-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">{t.impactTitle}</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          {t.impactDescription}
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {impactStories.map((story, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="flex justify-center mb-4">
                {story.icon}
              </div>
              <h3 className="font-semibold text-lg mb-3 text-gray-800">{story.title}</h3>
              <p className="text-gray-600">{story.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Taarifa za Uwazi */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">{t.transparencyTitle}</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          {t.transparencyDescription}
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <GiAfrica className="text-green-600 text-2xl" />
            </div>
            <h3 className="font-semibold text-lg mb-2">85%</h3>
            <p className="text-gray-600">{t.programPercentage}</p>
          </div>

          <div className="text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaDonate className="text-blue-600 text-2xl" />
            </div>
            <h3 className="font-semibold text-lg mb-2">12,500+</h3>
            <p className="text-gray-600">{t.peopleHelped}</p>
          </div>

          <div className="text-center">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaHeart className="text-purple-600 text-2xl" />
            </div>
            <h3 className="font-semibold text-lg mb-2">{t.monthlyReports}</h3>
            <p className="text-gray-600">{t.monthlyReports}</p>
          </div>
        </div>
      </div>

      {/* Mawasiliano ya Ziada */}
      <div className="bg-gray-50 rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">{t.contactTitle}</h2>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          {t.contactDescription}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={handleContactUs}
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition font-medium"
          >
            {t.contactUs}
          </button>
          <button 
            onClick={handleLearnMore}
            className="border border-green-600 text-green-600 px-6 py-3 rounded-lg hover:bg-green-50 transition font-medium"
          >
            {t.learnMore}
          </button>
        </div>
      </div>
    </div>
  );
}