import React from 'react';

const TopNav: React.FC = () => {
  return (
    <header className="bg-white/90 backdrop-blur border-b border-proximus-purple-light sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center gap-4">
        <div>
          <span className="text-proximus-purple-dark text-xl font-semibold">Proximus</span>
          <span className="ml-2 text-sm text-gray-500">News Portal</span>
        </div>
        <nav className="ml-auto flex flex-wrap gap-4 text-sm text-gray-600">
          {['Accueil', 'Corporate', 'HR', 'BU News', 'Teamleaders', 'PLT'].map((item) => (
            <a
              key={item}
              href="#"
              className="hover:text-proximus-purple-dark transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="ml-auto sm:ml-0 px-4 py-2 text-sm rounded-full border border-proximus-purple-dark text-proximus-purple-dark hover:bg-proximus-purple-dark hover:text-white transition-colors"
        >
          Mon profil
        </button>
      </div>
    </header>
  );
};

export default TopNav;
