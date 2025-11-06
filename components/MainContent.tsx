import React, { useMemo, useState } from 'react';
import { Article, ArticleCategory } from '../types';

const articles: Article[] = [
  {
    id: 1,
    title: "Lancement du programme d'innovation 2025",
    imageUrl: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80',
    author: { name: 'Sophie Vermeulen', avatarUrl: 'https://i.pravatar.cc/100?img=47' },
    publishDate: '15 janvier 2025',
    category: ArticleCategory.CORPORATE,
    likes: 128,
    comments: 32,
  },
  {
    id: 2,
    title: 'Nouvelle politique de travail hybride',
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
    author: { name: 'HR Team', avatarUrl: 'https://i.pravatar.cc/100?img=12' },
    publishDate: '13 janvier 2025',
    category: ArticleCategory.HR,
    likes: 98,
    comments: 18,
  },
  {
    id: 3,
    title: 'Succès du déploiement 5G dans la région de Liège',
    imageUrl: 'https://images.unsplash.com/photo-1525182008055-f88b95ff7980?auto=format&fit=crop&w=900&q=80',
    author: { name: 'Equipe Réseau', avatarUrl: 'https://i.pravatar.cc/100?img=33' },
    publishDate: '11 janvier 2025',
    category: ArticleCategory.BU_NEWS,
    likes: 64,
    comments: 9,
  },
  {
    id: 4,
    title: 'Paroles de leaders : entretien avec le CEO',
    imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    author: { name: 'Communications internes', avatarUrl: 'https://i.pravatar.cc/100?img=5' },
    publishDate: '9 janvier 2025',
    category: ArticleCategory.TEAMLEADERS,
    likes: 142,
    comments: 41,
  },
];

const ArticleCard: React.FC<{ article: Article }> = ({ article }) => (
  <article className="bg-white rounded-2xl overflow-hidden shadow border border-proximus-purple-light/60 hover:-translate-y-1 transition-transform">
    <div className="h-48 overflow-hidden">
      <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover" />
    </div>
    <div className="p-6">
      <span className="inline-flex items-center px-3 py-1 text-xs font-semibold bg-proximus-purple-light text-proximus-purple-dark rounded-full uppercase tracking-wide">
        {article.category}
      </span>
      <h2 className="mt-4 text-xl font-semibold text-gray-900 leading-tight">{article.title}</h2>
      <div className="mt-4 flex items-center gap-3 text-sm text-gray-500">
        <img src={article.author.avatarUrl} alt={article.author.name} className="h-8 w-8 rounded-full" />
        <div>
          <p className="font-medium text-gray-700">{article.author.name}</p>
          <p>{article.publishDate}</p>
        </div>
      </div>
      <div className="mt-6 flex items-center gap-4 text-sm text-gray-500">
        <span>👍 {article.likes}</span>
        <span>💬 {article.comments}</span>
      </div>
    </div>
  </article>
);

const MainContent: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory>(ArticleCategory.ALL);

  const filteredArticles = useMemo(() => {
    if (selectedCategory === ArticleCategory.ALL) {
      return articles;
    }
    return articles.filter((article) => article.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section className="flex-1 space-y-6">
      <div className="flex flex-wrap gap-3">
        {[ArticleCategory.ALL, ArticleCategory.CORPORATE, ArticleCategory.HR, ArticleCategory.BU_NEWS, ArticleCategory.TEAMLEADERS, ArticleCategory.PLT].map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full border text-sm transition-colors ${
              selectedCategory === category
                ? 'bg-proximus-purple-dark text-white border-proximus-purple-dark'
                : 'border-proximus-purple-light text-gray-600 hover:border-proximus-purple-dark'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {filteredArticles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
        {filteredArticles.length === 0 && (
          <div className="col-span-full text-center py-12 bg-white rounded-2xl border border-dashed border-proximus-purple-light">
            <p className="text-gray-500">Aucun article pour cette catégorie pour le moment.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default MainContent;
