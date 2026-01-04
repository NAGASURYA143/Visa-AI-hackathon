import Navbar from './components/Navbar';
import Home from './pages/Home';
import { translations } from './data/translations';
import { useState } from 'react';

function App() {
  const [language] = useState('en');
  const t = translations[language];

  return (
    <div className="min-h-screen">
      <Navbar t={t} />
      <Home />
    </div>
  );
}

export default App;
