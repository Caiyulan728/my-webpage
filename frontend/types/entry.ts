import { EmotionMetrics } from "./emotion";

export interface AICompanionPayload {
  summary: string;
  supportiveMessage: string;
  suggestions: string[];
}

export interface EntryCardItem {
  id: number;
  title: string;
  content: string;
  excerpt: string;
  createdAt: string;
  primaryEmotion: string;
  tags: string[];
  cameraSnapshotUrl: string | null;
  emotionMetrics: EmotionMetrics;
  aiResponse: AICompanionPayload | null;
}

export interface EntryCreatePayload {
  userId: number;
  title: string;
  content: string;
  tags: string[];
  cameraSnapshotUrl?: string | null;
  emotionMetrics: EmotionMetrics;
}

export interface TimelineFilters {
  emotion?: string;
  month?: string;
  q?: string;
}
