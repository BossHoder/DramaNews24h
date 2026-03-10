export interface Post {
  id: string;
  title: string;
  slug: string;
  content: string;
  categoryId: string;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
