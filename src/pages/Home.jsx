import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCreditCard, FaBrain, FaShieldAlt, FaArrowRight } from 'react-icons/fa';
import CardInput from '../components/CardInput';
import BenefitCard from '../components/BenefitCard';
import RecommendationBox from '../components/RecommendationBox';
import LanguageToggle from '../components/LanguageToggle';
import Footer from '../components/Footer';
import benefitsData from '../data/benefits.json';
import { translations } from '../data/translations';

function Home() {
  const [language, setLanguage] = useState('en');
  const [cardNumber, setCardNumber] = useState('');
  const [showDetails, setShowDetails] = useState(false);
  const [showAIExplanation, setShowAIExplanation] = useState(false);

  const t = translations[language];

  const handleCardSubmit = (card) => {
    setCardNumber(card);
    setShowDetails(true);
  };

  const handleLanguageToggle = () => {
    setLanguage(language === 'en' ? 'ta' : 'en');
  };

  // Get the first benefit as the recommended one (mock logic)
  const recommendedBenefit = benefitsData.benefits[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-visa-light to-white">
      {/* Landing Section */}
      {!showDetails && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
        >
          <div className="text-center mb-12">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="flex justify-center items-center space-x-4 mb-6"
            >
              <FaCreditCard className="text-visa-blue text-5xl" />
              <FaBrain className="text-visa-gold text-4xl" />
              <FaShieldAlt className="text-visa-blue text-5xl" />
            </motion.div>
            
            <h1 className="text-5xl font-bold text-visa-blue mb-4">
              {t.appName}
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              {t.tagline}
            </p>
          </div>

          <div className="flex justify-center mb-8">
            <LanguageToggle 
              language={language} 
              onToggle={handleLanguageToggle}
              t={t}
            />
          </div>

          <CardInput onCardSubmit={handleCardSubmit} t={t} />
        </motion.div>
      )}

      {/* Card Details & Benefits Section */}
      {showDetails && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
        >
          {/* Language Toggle */}
          <div className="flex justify-end mb-6">
            <LanguageToggle 
              language={language} 
              onToggle={handleLanguageToggle}
              t={t}
            />
          </div>

          {/* Card Details Panel */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white rounded-lg shadow-lg p-6 mb-8"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  {benefitsData.cardType}
                </h2>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                  <div>
                    <span className="font-semibold">{t.cardDetails.type}:</span> {benefitsData.cardType}
                  </div>
                  <div>
                    <span className="font-semibold">{t.cardDetails.category}:</span> {benefitsData.cardCategory}
                  </div>
                  <div>
                    <span className="font-semibold">{t.cardDetails.issuer}:</span> {benefitsData.issuer}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-500 mb-1">Card Number</div>
                <div className="text-sm font-mono text-gray-700">
                  {cardNumber.slice(0, 4)} XXXX XXXX {cardNumber.slice(-4)}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Smart Recommendation Panel */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <RecommendationBox benefit={recommendedBenefit} t={t} />
          </motion.div>

          {/* Benefits Dashboard */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-8"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              {t.benefits.title}
            </h2>
            <p className="text-gray-600 mb-6">{t.benefits.subtitle}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefitsData.benefits.map((benefit) => (
                <BenefitCard key={benefit.id} benefit={benefit} t={t} />
              ))}
            </div>
          </motion.div>

          {/* AI Explanation Section */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-lg shadow-lg p-6 mb-8"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                <FaBrain className="text-visa-gold mr-2" />
                {t.aiExplanation.title}
              </h2>
              <button
                onClick={() => setShowAIExplanation(!showAIExplanation)}
                className="bg-visa-blue text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-800 transition-colors flex items-center space-x-2"
              >
                <span>{t.aiExplanation.button}</span>
                <FaArrowRight />
              </button>
            </div>
            
            {showAIExplanation && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-4 p-6 bg-gradient-to-r from-visa-light to-blue-50 rounded-lg border-l-4 border-visa-blue"
              >
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {t.aiExplanation.response}
                </p>
              </motion.div>
            )}
          </motion.div>

          {/* Back Button */}
          <div className="text-center mb-8">
            <button
              onClick={() => {
                setShowDetails(false);
                setShowAIExplanation(false);
                setCardNumber('');
              }}
              className="text-visa-blue hover:text-blue-800 font-semibold flex items-center space-x-2 mx-auto"
            >
              <span>← Analyze Another Card</span>
            </button>
          </div>
        </motion.div>
      )}

      {/* Footer */}
      <Footer t={t} />
    </div>
  );
}

export default Home;

