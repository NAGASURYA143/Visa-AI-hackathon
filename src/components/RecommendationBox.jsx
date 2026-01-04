import { FaStar, FaThumbsUp } from 'react-icons/fa';

function RecommendationBox({ benefit, t }) {
  return (
    <div className="bg-gradient-to-r from-visa-gold to-yellow-400 rounded-lg shadow-lg p-6 md:p-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 bg-visa-blue text-white px-4 py-1 rounded-bl-lg text-sm font-semibold">
        {t.recommendation.tag}
      </div>
      
      <div className="mt-6">
        <div className="flex items-center space-x-2 mb-4">
          <FaStar className="text-white text-2xl" />
          <h3 className="text-2xl font-bold text-white">{t.recommendation.title}</h3>
        </div>
        
        <div className="bg-white rounded-lg p-4 mb-4">
          <h4 className="text-xl font-semibold text-gray-800 mb-2">{benefit.title}</h4>
          <p className="text-gray-600">{benefit.description}</p>
        </div>
        
        <div className="flex items-center space-x-2 text-white">
          <FaThumbsUp />
          <p className="text-sm font-medium">{t.recommendation.reason}</p>
        </div>
      </div>
    </div>
  );
}

export default RecommendationBox;

