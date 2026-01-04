import { useState } from 'react';
import { 
  FaPlane, 
  FaUtensils, 
  FaShieldAlt, 
  FaGift, 
  FaStar, 
  FaTrain,
  FaChevronDown,
  FaChevronUp
} from 'react-icons/fa';

const iconMap = {
  plane: FaPlane,
  utensils: FaUtensils,
  shield: FaShieldAlt,
  gift: FaGift,
  star: FaStar,
  train: FaTrain,
};

function BenefitCard({ benefit, t }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const Icon = iconMap[benefit.icon] || FaGift;

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Travel':
        return 'bg-blue-100 text-blue-800';
      case 'Lifestyle':
        return 'bg-purple-100 text-purple-800';
      case 'Insurance':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-4 flex-1">
          <div className={`p-3 rounded-lg ${getCategoryColor(benefit.category)}`}>
            <Icon className="text-2xl" />
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <h3 className="text-xl font-semibold text-gray-800">{benefit.title}</h3>
              <span className={`px-2 py-1 text-xs font-medium rounded ${getCategoryColor(benefit.category)}`}>
                {benefit.category}
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-2">{benefit.bestFor}</p>
            {isExpanded && (
              <p className="text-gray-700 mt-3">{benefit.description}</p>
            )}
          </div>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="ml-4 p-2 text-gray-500 hover:text-visa-blue transition-colors"
          aria-label={isExpanded ? t.benefits.hideDetails : t.benefits.viewDetails}
        >
          {isExpanded ? <FaChevronUp /> : <FaChevronDown />}
        </button>
      </div>
    </div>
  );
}

export default BenefitCard;

