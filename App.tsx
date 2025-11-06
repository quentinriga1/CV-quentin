import React from 'react';
import TopNav from './components/TopNav';
import HeroBanner from './components/HeroBanner';
import MainContent from './components/MainContent';
import Sidebar from './components/Sidebar';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-800 relative overflow-x-hidden">
      <TopNav />

      {/* Diagonal background element */}
      <div className="absolute top-0 left-0 right-0 h-[450px] -z-10">
        <div 
          className="h-full bg-gradient-to-r from-proximus-purple-dark to-blue-500"
          style={{ clipPath: 'polygon(0 0, 100% 0, 100% 80%, 0 100%)' }}
        ></div>
      </div>
      
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="pt-5">
           <HeroBanner />
        </div>
        
        <div className="mt-[-80px] lg:mt-[-100px] relative z-20 mb-10">
          <div className="bg-proximus-purple-light p-4 md:p-8 rounded-lg shadow-2xl">
             <div className="main-layout flex flex-col lg:flex-row gap-8">
               <MainContent />
               <aside className="sidebar flex-shrink-0 lg:w-1/3 xl:w-1/4">
                 <Sidebar />
               </aside>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;