
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import InventoryPage from './pages/InventoryPage';
import VehicleDetailPage from './pages/VehicleDetailPage';
import FinancingPage from './pages/FinancingPage';
import ServicePage from './pages/ServicePage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
import ComparePage from './pages/ComparePage';
import { MessageIcon } from './components/icons/MessageIcon';
import { ComparisonProvider, useComparison } from './contexts/ComparisonContext';
import ComparisonTray from './components/ComparisonTray';


const LiveChatWidget: React.FC = () => {
  const { comparisonList } = useComparison();
  const isTrayVisible = comparisonList.length > 0;

  return (
    <button className={`fixed right-6 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 z-50 ${isTrayVisible ? 'bottom-36' : 'bottom-6'}`}>
      <MessageIcon className="w-8 h-8" />
    </button>
  );
};


const App: React.FC = () => {
  return (
    <HashRouter>
      <ComparisonProvider>
        <div className="flex flex-col min-h-screen bg-gray-900 text-gray-100">
          <Header />
          <main className="flex-grow pb-28"> {/* Add padding for comparison tray */}
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/inventory" element={<InventoryPage />} />
              <Route path="/inventory/:id" element={<VehicleDetailPage />} />
              <Route path="/compare" element={<ComparePage />} />
              <Route path="/financing" element={<FinancingPage />} />
              <Route path="/service" element={<ServicePage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <ComparisonTray />
          <LiveChatWidget />
          <Footer />
        </div>
      </ComparisonProvider>
    </HashRouter>
  );
};

export default App;
