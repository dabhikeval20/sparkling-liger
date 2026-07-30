import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import { FaWhatsapp } from 'react-icons/fa';
import mockData from './data/mockData.json';

function App() {
  const { companyInfo } = mockData;

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-white">
        {/* Sticky Navbar */}
        <Navbar />

        {/* Main Content Area */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />

        {/* WhatsApp FAB */}
        <a
          href={`https://wa.me/${companyInfo.whatsappRaw}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-7 right-7 z-50 w-[58px] height-[58px] h-[58px] rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-110 hover:shadow-xl transition-all duration-300"
          title="Chat on WhatsApp"
        >
          <FaWhatsapp className="w-[30px] h-[30px] text-white" />
        </a>
      </div>
    </Router>
  );
}

export default App;
