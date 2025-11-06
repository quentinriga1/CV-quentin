import React from 'react';

const Sidebar: React.FC = () => {
  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl p-6 shadow border border-proximus-purple-light/60">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Événements à venir</h3>
        <ul className="space-y-3 text-sm text-gray-600">
          <li>
            <p className="font-medium text-gray-800">Kick-off Innovation 2025</p>
            <p>22 janvier · Bruxelles</p>
          </li>
          <li>
            <p className="font-medium text-gray-800">Atelier bien-être &amp; mindfulness</p>
            <p>4 février · En ligne</p>
          </li>
          <li>
            <p className="font-medium text-gray-800">Meet-up Women in Tech</p>
            <p>12 février · Liège</p>
          </li>
        </ul>
      </section>

      <section className="bg-gradient-to-br from-proximus-purple-dark to-blue-500 text-white rounded-2xl p-6 shadow">
        <h3 className="text-lg font-semibold mb-3">Votre progression</h3>
        <p className="text-sm text-white/80 mb-4">
          3 nouveaux modules de formation recommandés pour vous cette semaine.
        </p>
        <button className="px-4 py-2 text-sm rounded-full bg-white text-proximus-purple-dark font-medium">
          Consulter mes formations
        </button>
      </section>

      <section className="bg-white rounded-2xl p-6 shadow border border-proximus-purple-light/60">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Documents utiles</h3>
        <ul className="space-y-3 text-sm text-proximus-purple-dark">
          <li>
            <a href="#" className="hover:underline">Guide du collaborateur 2025</a>
          </li>
          <li>
            <a href="#" className="hover:underline">Procédure IT &amp; support</a>
          </li>
          <li>
            <a href="#" className="hover:underline">Plan de carrière &amp; mobilité interne</a>
          </li>
        </ul>
      </section>
    </div>
  );
};

export default Sidebar;
