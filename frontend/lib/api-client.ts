import axios, { AxiosError, AxiosRequestConfig } from "axios";
import {
  AnalyzeEmotionRequest,
  AnalyzeEmotionResponse,
  ApiEnvelope,
  CreateEntryRequest,
  FriendMock,
  GetEntriesResponse,
  GetEntryDetailResponse,
  LoginResponse,
  RiskCheckRequest,
  RiskCheckResponse,
  SaveEntryResponse,
  StatsResponse
} from "@/types/api";
import { TimelineFilters } from "@/types/entry";

const apiClient = axios.create({
  baseURL: "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json"
  }
});

apiClient.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = window.localStorage.getItem("access_token");
    if (token) {
      config.headers = config.headers ?? {};
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401 && typeof window !== "undefined") {
      window.localStorage.removeItem("access_token");
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

async function request<T>(config: AxiosRequestConfig): Promise<T> {
  const response = await apiClient.request<ApiEnvelope<T>>(config);
  const payload = response.data;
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

export async function loginWithPassword(username: string, password: string): Promise<LoginResponse> {
  const form = new URLSearchParams();
  form.set("username", username);
  form.set("password", password);

  const response = await apiClient.post<LoginResponse>("/auth/login", form, {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    }
  });
  return response.data;
}

export async function analyzeEmotion(payload: AnalyzeEmotionRequest): Promise<AnalyzeEmotionResponse> {
  return request<AnalyzeEmotionResponse>({
    url: "/api/analyze/emotion",
    method: "POST",
    data: {
      text: payload.text,
      image_data: payload.imageData || null,
      camera_metrics: payload.cameraMetrics ?? {}
    }
  });
}

export async function riskCheck(payload: RiskCheckRequest): Promise<RiskCheckResponse> {
  return request<RiskCheckResponse>({
    url: "/api/risk/check",
    method: "POST",
    data: {
      text: payload.text,
      emotion_metrics: payload.emotionMetrics ?? {}
    }
  });
}

export async function createEntry(payload: CreateEntryRequest): Promise<SaveEntryResponse> {
  return request<SaveEntryResponse>({
    url: "/api/entries",
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: {
      title: payload.title,
      content: payload.content,
      tags: payload.tags,
      camera_snapshot_url: payload.cameraSnapshotUrl ?? null,
      emotion_metrics: null
    }
  });
}

export async function getEntries(filters?: TimelineFilters): Promise<GetEntriesResponse> {
  return request<GetEntriesResponse>({
    url: `/api/entries${buildQueryString(filters)}`,
    method: "GET"
  });
}

export async function getEntryById(id: number): Promise<GetEntryDetailResponse> {
  return request<GetEntryDetailResponse>({
    url: `/api/entries/${id}`,
    method: "GET"
  });
}

export async function getStats(range: "month" | "quarter" | "year"): Promise<StatsResponse> {
  return request<StatsResponse>({
    url: `/api/stats?range=${range}`,
    method: "GET"
  });
}

export async function getMockFriends(): Promise<FriendMock[]> {
  return request<FriendMock[]>({
    url: "/api/friends/mock",
    method: "GET"
  });
}
