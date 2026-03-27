export type PrimaryEmotion = "calm" | "happy" | "anxious" | "sad" | "stressed" | "mixed";

export type RiskLevel = "low" | "medium" | "high";

export interface EmotionMetrics {
  sadnessLevel: number;
  happinessLevel: number;
  anxietyLevel: number;
  stressLevel: number;
  calmLevel: number;
  primaryEmotion: PrimaryEmotion;
  confidence: number;
  riskLevel: RiskLevel;
}

export interface CameraMetricsInput {
  brightness: number;
  movement: number;
  faceCentered: boolean;
  captureTimestamp: string;
}
