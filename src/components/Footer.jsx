import { FaShieldAlt, FaLock } from 'react-icons/fa';

function Footer({ t }) {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <FaShieldAlt className="text-visa-gold" />
            <span className="text-sm">{t.footer.privacy}</span>
          </div>
          
          <div className="text-center">
            <p className="text-sm text-gray-300 mb-2">{t.footer.disclaimer}</p>
            <div className="flex items-center justify-center space-x-2">
              <FaLock className="text-xs" />
              <span className="text-xs bg-gray-700 px-3 py-1 rounded-full">
                {t.footer.demo}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

