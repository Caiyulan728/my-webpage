"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

type SaveSuccessOverlayProps = {
  open: boolean;
  title?: string;
};

export function SaveSuccessOverlay({ open, title = "已把你的今天好好收好" }: SaveSuccessOverlayProps) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="glass-panel-strong rounded-3xl px-8 py-7 text-center shadow-aurora"
            initial={{ opacity: 0, scale: 0.9, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
          >
            <motion.div
              className="mx-auto mb-3 h-16 w-16 rounded-full bg-[radial-gradient(circle,rgba(139,211,255,0.42),rgba(96,175,255,0.12))] p-4"
              animate={{ scale: [0.95, 1.12, 1] }}
              transition={{ duration: 1.2, repeat: Number.POSITIVE_INFINITY }}
            >
              <CheckCircle2 className="h-full w-full text-[#9AD8FF]" />
            </motion.div>
            <p className="font-accent text-2xl text-white/92">{title}</p>
            <p className="mt-2 text-sm text-white/70">谢谢你认真照顾自己的感受。</p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
