import {
  AnalyzeEmotionRequest,
  AnalyzeEmotionResponse,
  ApiEnvelope,
  CreateEntryRequest,
  FriendMock,
  GetEntriesResponse,
  GetEntryDetailResponse,
  RiskCheckRequest,
  RiskCheckResponse,
  SaveEntryResponse,
  StatsResponse
} from "@/types/api";
import { TimelineFilters } from "@/types/entry";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers ?? {})
    },
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const payload = (await response.json()) as ApiEnvelope<T>;
  if (!payload.success) {
    throw new Error(payload.message || "请求失败");
  }
  return payload.data;
}

function buildQueryString(filters?: TimelineFilters): string {
  if (!filters) return "";
  const query = new URLSearchParams();
  if (filters.emotion) query.set("emotion", filters.emotion);
  if (filters.month) query.set("month", filters.month);
  if (filters.q) query.set("q", filters.q);
  const built = query.toString();
  return built ? `?${built}` : "";
}

export async function analyzeEmotion(payload: AnalyzeEmotionRequest): Promise<AnalyzeEmotionResponse> {
  return request<AnalyzeEmotionResponse>("/api/analyze/emotion", {
    method: "POST",
    body: JSON.stringify({
      text: payload.text,
      camera_metrics: payload.cameraMetrics ?? null
    })
  });
}

export async function riskCheck(payload: RiskCheckRequest): Promise<RiskCheckResponse> {
  return request<RiskCheckResponse>("/api/risk/check", {
    method: "POST",
    body: JSON.stringify({
      text: payload.text,
      emotion_metrics: payload.emotionMetrics ?? {}
    })
  });
}

export async function createEntry(payload: CreateEntryRequest): Promise<SaveEntryResponse> {
  return request<SaveEntryResponse>("/api/entries", {
    method: "POST",
    body: JSON.stringify({
      user_id: payload.userId,
      title: payload.title,
      content: payload.content,
      tags: payload.tags,
      camera_snapshot_url: payload.cameraSnapshotUrl ?? null,
      emotion_metrics: {
        sadness_level: payload.emotionMetrics.sadnessLevel,
        happiness_level: payload.emotionMetrics.happinessLevel,
        anxiety_level: payload.emotionMetrics.anxietyLevel,
        stress_level: payload.emotionMetrics.stressLevel,
        calm_level: payload.emotionMetrics.calmLevel,
        primary_emotion: payload.emotionMetrics.primaryEmotion,
        confidence: payload.emotionMetrics.confidence,
        risk_level: payload.emotionMetrics.riskLevel
      }
    })
  });
}

export async function getEntries(filters?: TimelineFilters): Promise<GetEntriesResponse> {
  return request<GetEntriesResponse>(`/api/entries${buildQueryString(filters)}`);
}

export async function getEntryById(id: number): Promise<GetEntryDetailResponse> {
  return request<GetEntryDetailResponse>(`/api/entries/${id}`);
}

export async function getStats(range: "month" | "quarter" | "year"): Promise<StatsResponse> {
  return request<StatsResponse>(`/api/stats?range=${range}`);
}

export async function getMockFriends(): Promise<FriendMock[]> {
  return request<FriendMock[]>("/api/friends/mock");
}
