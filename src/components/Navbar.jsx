import { FaCreditCard, FaShieldAlt, FaBrain } from 'react-icons/fa';

function Navbar({ t }) {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <FaCreditCard className="text-visa-blue text-2xl" />
            <h1 className="text-2xl font-bold text-visa-blue">{t.appName}</h1>
          </div>
          <div className="flex items-center space-x-4">
            <FaShieldAlt className="text-gray-400" />
            <FaBrain className="text-gray-400" />
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

