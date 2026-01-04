function LanguageToggle({ language, onToggle, t }) {
  return (
    <div className="flex items-center space-x-3">
      <span className={`text-sm font-medium ${language === 'en' ? 'text-visa-blue' : 'text-gray-400'}`}>
        EN
      </span>
      <button
        onClick={onToggle}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
          language === 'en' ? 'bg-visa-blue' : 'bg-gray-300'
        }`}
        aria-label="Toggle language"
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            language === 'en' ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
      <span className={`text-sm font-medium ${language === 'ta' ? 'text-visa-blue' : 'text-gray-400'}`}>
        TA
      </span>
    </div>
  );
}

export default LanguageToggle;

