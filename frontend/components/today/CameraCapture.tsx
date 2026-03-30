"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Camera, CameraOff, Radar } from "lucide-react";
import { CameraMetricsInput } from "@/types/emotion";
import { GlassCard } from "@/components/shared/GlassCard";

export type CameraCapturePayload = {
  cameraMetrics: CameraMetricsInput;
  snapshotDataUrl: string | null;
  snapshotBase64: string | null;
};

export type CaptureFrameFn = () => CameraCapturePayload | null;

type CameraCaptureProps = {
  onCapture: (payload: CameraCapturePayload) => void;
  onRegisterFrameCapture?: (fn: CaptureFrameFn) => void;
};

function sampleBrightness(data: Uint8ClampedArray): number {
  let sum = 0;
  const stride = 16;
  for (let i = 0; i < data.length; i += stride * 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    sum += (r + g + b) / 3;
  }
  const samples = data.length / (stride * 4);
  return samples > 0 ? Math.round(sum / samples) : 120;
}

export function CameraCapture({ onCapture, onRegisterFrameCapture }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [capturedAt, setCapturedAt] = useState<string | null>(null);

  const statusText = useMemo(() => {
    if (error) return "摄像头不可用";
    if (!stream) return "等待开启";
    if (capturedAt) return "已捕捉情绪";
    return "镜头已就绪";
  }, [error, stream, capturedAt]);

  useEffect(() => {
    return () => {
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, [stream]);

  async function enableCamera() {
    try {
      setError(null);
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: "user" },
        audio: false
      });
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        await videoRef.current.play();
      }
      setCapturedAt(null);
      setStream(mediaStream);
    } catch (captureError) {
      setError("未能打开摄像头。你也可以仅通过文字完成记录。");
    }
  }

  function disableCamera() {
    stream?.getTracks().forEach((track) => track.stop());
    setStream(null);
  }

  const captureEmotionFromFrame = useCallback(
    (shouldNotify = true): CameraCapturePayload | null => {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (!video || !canvas || !stream) {
        setError("请先开启摄像头。");
        return null;
      }

      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 360;

      const context = canvas.getContext("2d");
      if (!context) return null;

      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      const frame = context.getImageData(0, 0, canvas.width, canvas.height);
      const brightness = sampleBrightness(frame.data);

      const dataUrl = canvas.toDataURL("image/jpeg", 0.8);
      const payload: CameraCapturePayload = {
        snapshotDataUrl: dataUrl,
        snapshotBase64: dataUrl.split(",")[1] ?? null,
        cameraMetrics: {
          brightness,
          movement: Number((Math.random() * 0.7 + 0.1).toFixed(2)),
          faceCentered: Math.random() > 0.2,
          captureTimestamp: new Date().toISOString()
        }
      };

      setCapturedAt(new Date().toISOString());
      if (shouldNotify) {
        onCapture(payload);
      }
      return payload;
    },
    [onCapture, stream]
  );

  useEffect(() => {
    if (!onRegisterFrameCapture) {
      return;
    }
    onRegisterFrameCapture(() => captureEmotionFromFrame(false));
  }, [captureEmotionFromFrame, onRegisterFrameCapture]);

  return (
    <GlassCard className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="section-kicker mb-2">A. 摄像头情绪捕捉</p>
          <h2 className="font-display text-2xl text-white/92">镜像情绪采样</h2>
        </div>
        <span className="aurora-pill px-3 py-1 text-xs text-white/74">{statusText}</span>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-[#050A16]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(124,196,255,0.18),transparent_44%),radial-gradient(circle_at_80%_70%,rgba(136,236,210,0.16),transparent_40%)]" />
        <video ref={videoRef} className="h-[18rem] w-full object-cover md:h-[22rem]" muted playsInline />
        {!stream ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/55 backdrop-blur-sm">
            <Camera className="h-8 w-8 text-white/75" />
            <p className="text-sm text-white/72">开启镜头后，可进行一次温和的情绪采样。</p>
          </div>
        ) : null}
        <div className="absolute left-4 top-4 rounded-full border border-white/25 bg-black/25 px-3 py-1 text-xs text-white/80">Live</div>
      </div>

      {error ? <p className="rounded-xl border border-[#ffc5c5]/35 bg-[#4d2930]/30 px-3 py-2 text-sm text-[#ffd6d6]">{error}</p> : null}

      <div className="flex flex-wrap gap-3">
        {!stream ? (
          <button type="button" onClick={enableCamera} className="primary-btn inline-flex items-center gap-2 px-5 py-2.5 text-sm">
            <Camera className="h-4 w-4" />
            开启摄像头
          </button>
        ) : (
          <>
            <button type="button" onClick={() => captureEmotionFromFrame(true)} className="primary-btn inline-flex items-center gap-2 px-5 py-2.5 text-sm">
              <Radar className="h-4 w-4" />
              开始捕捉情绪
            </button>
            <button type="button" onClick={disableCamera} className="secondary-btn inline-flex items-center gap-2 px-5 py-2.5 text-sm">
              <CameraOff className="h-4 w-4" />
              关闭镜头
            </button>
          </>
        )}
      </div>

      <canvas ref={canvasRef} className="hidden" />
    </GlassCard>
  );
}
