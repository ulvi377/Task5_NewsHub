export interface NewsPost {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: {
    likes: number;
    dislikes: number;
  };
  views: number;
  userId: number;
}

export interface NewsResponse {
  posts: NewsPost[];
  total: number;
  skip: number;
  limit: number;
}

export interface CachedNewsResult<T> {
  data: T;
  generatedAt: string;
}
