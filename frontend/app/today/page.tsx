"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { AuroraBackground } from "@/components/ambient/AuroraBackground";
import { AppNavigation } from "@/components/shared/AppNavigation";
import { SafetyStatement } from "@/components/shared/SafetyStatement";
import { SaveSuccessOverlay } from "@/components/shared/SaveSuccessOverlay";
import { CameraCapture, CameraCapturePayload, CaptureFrameFn } from "@/components/today/CameraCapture";
import { JournalComposer } from "@/components/today/JournalComposer";
import { AiResponseCard } from "@/components/today/AiResponseCard";
import { RiskSupportCard } from "@/components/today/RiskSupportCard";
import { StreakPanel } from "@/components/today/StreakPanel";
import { MemoryShard } from "@/components/today/MemoryShard";
import { analyzeEmotion, createEntry, getEntries, riskCheck } from "@/lib/api-client";
import { pickGentleHint, calculateStreakFromDates } from "@/lib/helpers";
import { AICompanionPayload, EntryCardItem } from "@/types/entry";
import { EmotionMetrics, RiskLevel } from "@/types/emotion";

function buildPreviewMessage(emotion: EmotionMetrics): AICompanionPayload {
  const emotionLine =
    emotion.primaryEmotion === "anxious"
      ? "你可能在承受不小的张力。"
      : emotion.primaryEmotion === "sad"
        ? "你似乎有一些低落与耗竭。"
        : emotion.primaryEmotion === "stressed"
          ? "你的神经系统可能在高负荷运转。"
          : emotion.primaryEmotion === "happy"
            ? "今天有不少明亮感在你身上。"
            : "你的状态呈现出细腻而复杂的层次。";

  return {
    summary: `${emotionLine} 这不是诊断，只是一个温和观察。`,
    supportiveMessage: "谢谢你把感受说出来。你已经在照顾自己了，我们一步一步来就好。",
    suggestions: ["先做 3 次慢呼吸，感受脚底与地面的接触。", "把今天最重的一件事写成一句话，不求完美。", "如果愿意，联系一位让你有安全感的人聊 5 分钟。"]
  };
}

export default function TodayPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tagsText, setTagsText] = useState("");
  const [cameraPayload, setCameraPayload] = useState<CameraCapturePayload | null>(null);
  const [captureFrameForAnalyze, setCaptureFrameForAnalyze] = useState<CaptureFrameFn | null>(null);
  const [emotionResult, setEmotionResult] = useState<EmotionMetrics | null>(null);
  const [aiResponse, setAiResponse] = useState<AICompanionPayload | null>(null);
  const [riskLevel, setRiskLevel] = useState<RiskLevel | null>(null);
  const [riskReasons, setRiskReasons] = useState<string[]>([]);
  const [historyEntries, setHistoryEntries] = useState<EntryCardItem[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveOverlayOpen, setSaveOverlayOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [gentleHint, setGentleHint] = useState(pickGentleHint());

  const memoryShard = useMemo(() => {
    if (historyEntries.length < 2) return historyEntries[0] ?? null;
    const randomIndex = Math.floor(Math.random() * (historyEntries.length - 1)) + 1;
    return historyEntries[randomIndex];
  }, [historyEntries]);

  const streakDays = useMemo(() => calculateStreakFromDates(historyEntries.map((entry) => entry.createdAt)), [historyEntries]);

  const loadEntries = useCallback(async () => {
    try {
      const entries = await getEntries();
      setHistoryEntries(entries);
    } catch {
      setErrorMessage("读取历史记录失败，请稍后重试。");
    }
  }, []);

  useEffect(() => {
    loadEntries();
  }, [loadEntries]);

  async function handleAnalyze() {
    const mergedText = `${title}\n${content}`.trim();
    if (!mergedText) {
      setErrorMessage("先写下一句话，我们再一起看今天的情绪。");
      return;
    }
    setErrorMessage(null);
    setIsAnalyzing(true);
    try {
      let latestCameraPayload = cameraPayload;
      if (captureFrameForAnalyze) {
        const liveCapture = captureFrameForAnalyze();
        if (liveCapture) {
          latestCameraPayload = liveCapture;
          setCameraPayload(liveCapture);
        }
      }

      const base64Image = latestCameraPayload?.snapshotBase64 ?? "";

      const analyzed = await analyzeEmotion({
        text: mergedText,
        imageData: base64Image || undefined,
        cameraMetrics: latestCameraPayload?.cameraMetrics ?? null
      });
      setEmotionResult(analyzed);
      setRiskLevel(analyzed.riskLevel);
      setAiResponse(analyzed.companionPreview ?? buildPreviewMessage(analyzed));

      const risk = await riskCheck({
        text: mergedText,
        emotionMetrics: analyzed
      });
      setRiskLevel(risk.riskLevel);
      setRiskReasons(risk.reasons);
    } catch {
      setErrorMessage("分析暂时不可用，请稍后再试。");
    } finally {
      setIsAnalyzing(false);
    }
  }

  async function handleSave() {
    if (!content.trim()) {
      setErrorMessage("记录内容不能为空。");
      return;
    }

    setErrorMessage(null);
    setIsSaving(true);
    try {
      const tags = tagsText
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

      const payload = await createEntry({
        title: title.trim() || "今天的心情碎片",
        content: content.trim(),
        tags,
        cameraSnapshotUrl: cameraPayload?.snapshotBase64 ?? null
      });

      setAiResponse(payload.entry.aiResponse);
      await loadEntries();
      setSaveOverlayOpen(true);
      setGentleHint(pickGentleHint());
      window.setTimeout(() => setSaveOverlayOpen(false), 1800);
    } catch {
      setErrorMessage("保存失败，请稍后重试。");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="page-shell grain-overlay pb-16">
      <AuroraBackground />
      <AppNavigation />
      <SaveSuccessOverlay open={saveOverlayOpen} />

      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative mx-auto grid max-w-6xl gap-5 px-4 pt-3 md:px-7 lg:grid-cols-[1.5fr_0.7fr]"
      >
        <div className="space-y-5">
          <CameraCapture
            onCapture={(payload) => setCameraPayload(payload)}
            onRegisterFrameCapture={(captureFn) => {
              setCaptureFrameForAnalyze(() => captureFn);
            }}
          />
          <JournalComposer
            title={title}
            content={content}
            tagsText={tagsText}
            onTitleChange={setTitle}
            onContentChange={setContent}
            onTagsTextChange={setTagsText}
            onAnalyze={handleAnalyze}
            onSave={handleSave}
            isAnalyzing={isAnalyzing}
            isSaving={isSaving}
          />
          <AiResponseCard emotion={emotionResult} aiResponse={aiResponse} />
          <RiskSupportCard riskLevel={riskLevel} reasons={riskReasons} />
          {errorMessage ? <p className="rounded-xl border border-[#f8c4c4]/25 bg-[#432730]/40 px-4 py-3 text-sm text-[#ffd8d8]">{errorMessage}</p> : null}
          <SafetyStatement />
        </div>

        <aside className="space-y-5 lg:sticky lg:top-[6.5rem] lg:h-fit">
          <StreakPanel streakDays={streakDays} gentleHint={gentleHint} />
          <MemoryShard entry={memoryShard} />
        </aside>
      </motion.section>
    </main>
  );
}
