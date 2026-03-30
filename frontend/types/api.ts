import { CameraMetricsInput, EmotionMetrics, RiskLevel } from "./emotion";
import { EntryCardItem, EntryCreatePayload } from "./entry";

export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface AnalyzeEmotionRequest {
  text: string;
  imageData?: string;
  cameraMetrics?: CameraMetricsInput | null;
}

export interface AnalyzeEmotionResponse extends EmotionMetrics {
  companionPreview?: {
    summary: string;
    supportiveMessage: string;
    suggestions: string[];
  };
}

export interface RiskCheckRequest {
  text: string;
  emotionMetrics?: Partial<EmotionMetrics>;
}

export interface LoginResponse {
  access_token: string;
  token_type?: string;
}

export interface RiskCheckResponse {
  riskLevel: RiskLevel;
  reasons: string[];
}

export interface SaveEntryResponse {
  entryId: number;
  entry: EntryCardItem;
}

export interface StatsPoint {
  date: string;
  happiness: number;
  calm: number;
  anxiety: number;
  stress: number;
  sadness: number;
}

export interface EmotionDistributionItem {
  emotion: string;
  value: number;
}

export interface StatsResponse {
  range: "month" | "quarter" | "year";
  averageScores: {
    happiness: number;
    calm: number;
    anxiety: number;
    stress: number;
    sadness: number;
  };
  positiveRatio: number;
  weekOverWeekDelta: number;
  timeline: StatsPoint[];
  distribution: EmotionDistributionItem[];
}

export interface FriendMock {
  id: number;
  friendName: string;
  moodStatus: string;
  message: string;
  badge: string;
}

export type GetEntriesResponse = EntryCardItem[];

export type GetEntryDetailResponse = EntryCardItem;

export type CreateEntryRequest = EntryCreatePayload;
