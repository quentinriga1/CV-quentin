import React from 'react';

const HeroBanner: React.FC = () => {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-white shadow-xl border border-proximus-purple-light">
      <div className="grid lg:grid-cols-2">
        <div className="p-8 lg:p-12">
          <p className="uppercase tracking-[0.3em] text-xs text-proximus-purple-dark mb-4">Bienvenue Quentin</p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-gray-900 leading-tight mb-4">
            Votre portail d'informations Proximus
          </h1>
          <p className="text-gray-600 mb-6">
            Retrouver l'essentiel de l'actualité corporate, RH et équipe, adapté à vos centres d'intérêt et à votre équipe.
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            <button className="px-4 py-2 rounded-full bg-proximus-purple-dark text-white shadow hover:bg-proximus-purple transition-colors">
              Découvrir les nouveautés
            </button>
            <button className="px-4 py-2 rounded-full border border-proximus-purple-dark text-proximus-purple-dark hover:bg-proximus-purple-light transition-colors">
              Personnaliser mon flux
            </button>
          </div>
        </div>
        <div className="relative hidden lg:block">
          <img
            src="https://images.unsplash.com/photo-1521790945508-bf2a36314e85?auto=format&fit=crop&w=900&q=80"
            alt="Collaborateurs Proximus"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-proximus-purple-dark/70 to-transparent" />
        </div>
      </div>
      <div className="absolute -right-10 top-10 w-40 h-40 bg-proximus-purple-light rounded-full blur-3xl opacity-70" />
    </section>
  );
};

export default HeroBanner;
