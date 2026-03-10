export interface PostAiMeta {
  postId: string;
  summary?: string;
  keywords?: string[];
  sentiment?: "positive" | "negative" | "neutral";
}
