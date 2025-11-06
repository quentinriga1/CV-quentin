export enum ArticleCategory {
  ALL = 'Tous',
  CORPORATE = 'Corporate',
  HR = 'HR',
  BU_NEWS = 'BU News',
  TEAMLEADERS = 'Teamleaders',
  PLT = 'PLT',
}

export interface Author {
  name: string;
  avatarUrl: string;
}

export interface Article {
  id: number;
  title: string;
  imageUrl: string;
  author: Author;
  publishDate: string;
  category: ArticleCategory;
  likes: number;
  comments: number;
}