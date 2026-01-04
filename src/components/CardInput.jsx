import { useState } from 'react';
import { FaCreditCard, FaExclamationCircle } from 'react-icons/fa';

function CardInput({ onCardSubmit, t }) {
  const [cardNumber, setCardNumber] = useState('');
  const [error, setError] = useState('');

  const formatCardNumber = (value) => {
    const cleaned = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const formatted = cleaned.match(/.{1,4}/g)?.join(' ') || cleaned;
    return formatted;
  };

  const handleChange = (e) => {
    const value = e.target.value;
    const formatted = formatCardNumber(value);
    setCardNumber(formatted);
    setError('');
  };

  const validateCard = (card) => {
    const cleaned = card.replace(/\s+/g, '');
    return cleaned.startsWith('4') && cleaned.length >= 13 && cleaned.length <= 19;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!cardNumber.trim()) {
      setError(t.cardInput.invalidCard);
      return;
    }
    if (!validateCard(cardNumber)) {
      setError(t.cardInput.invalidCard);
      return;
    }
    onCardSubmit(cardNumber);
    setError('');
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 max-w-2xl mx-auto">
      <div className="flex items-center justify-center mb-6">
        <FaCreditCard className="text-visa-blue text-4xl mr-3" />
        <h2 className="text-2xl font-bold text-gray-800">{t.cardInput.title}</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <div className="relative">
            <input
              type="text"
              value={cardNumber}
              onChange={handleChange}
              placeholder={t.cardInput.placeholder}
              maxLength={19}
              className={`w-full px-4 py-3 text-lg border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-visa-blue ${
                error ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {error && (
              <div className="absolute right-3 top-3">
                <FaExclamationCircle className="text-red-500" />
              </div>
            )}
          </div>
          {error && (
            <p className="mt-2 text-sm text-red-500 flex items-center">
              <FaExclamationCircle className="mr-1" />
              {error}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-visa-blue text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors"
        >
          {t.cardInput.analyze}
        </button>

        <p className="text-xs text-gray-500 text-center mt-4">
          {t.cardInput.disclaimer}
        </p>
      </form>
    </div>
  );
}

export default CardInput;

