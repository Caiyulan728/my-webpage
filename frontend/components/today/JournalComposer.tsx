import { PenLine, Sparkles, Save } from "lucide-react";
import { GlassCard } from "@/components/shared/GlassCard";

type JournalComposerProps = {
  title: string;
  content: string;
  tagsText: string;
  isAnalyzing: boolean;
  isSaving: boolean;
  hasEmotionResult: boolean;
  onTitleChange: (value: string) => void;
  onContentChange: (value: string) => void;
  onTagsTextChange: (value: string) => void;
  onAnalyze: () => void;
  onSave: () => void;
};

export function JournalComposer({
  title,
  content,
  tagsText,
  isAnalyzing,
  isSaving,
  hasEmotionResult,
  onTitleChange,
  onContentChange,
  onTagsTextChange,
  onAnalyze,
  onSave
}: JournalComposerProps) {
  return (
    <GlassCard className="space-y-4">
      <div>
        <p className="section-kicker mb-2">B. 日记输入区域</p>
        <h2 className="font-display text-2xl text-white/92">私人心绪手记</h2>
        <p className="mt-2 text-sm text-white/70">你可以只写一句话。每一次记录都算在认真生活。</p>
      </div>

      <div className="space-y-3">
        <input
          value={title}
          onChange={(event) => onTitleChange(event.target.value)}
          placeholder="给今天一个标题（例如：有点累，但也有小小的光）"
          className="gentle-input px-4 py-3 text-sm"
        />
        <textarea
          value={content}
          onChange={(event) => onContentChange(event.target.value)}
          placeholder="写下今天发生的事、你脑海里反复出现的想法，或此刻的感受。"
          className="gentle-textarea min-h-[11rem] resize-y px-4 py-3 text-sm leading-relaxed"
        />
        <input
          value={tagsText}
          onChange={(event) => onTagsTextChange(event.target.value)}
          placeholder="标签（逗号分隔），例如：工作, 关系, 恢复"
          className="gentle-input px-4 py-3 text-sm"
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={onAnalyze} className="primary-btn inline-flex items-center gap-2 px-5 py-2.5 text-sm" disabled={isAnalyzing}>
          <Sparkles className="h-4 w-4" />
          {isAnalyzing ? "分析中..." : "生成情绪分析"}
        </button>
        <button
          type="button"
          onClick={onSave}
          disabled={!hasEmotionResult || isSaving}
          className="secondary-btn inline-flex items-center gap-2 px-5 py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-45"
        >
          <Save className="h-4 w-4" />
          {isSaving ? "保存中..." : "保存今天记录"}
        </button>
      </div>

      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs text-white/66">
        <p className="inline-flex items-center gap-1">
          <PenLine className="h-3.5 w-3.5" />
          先捕捉一次情绪或直接写日记都可以，系统会给你温柔回应。
        </p>
      </div>
    </GlassCard>
  );
}
