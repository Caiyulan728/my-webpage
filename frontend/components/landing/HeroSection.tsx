"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Orbit, Sparkles, Telescope } from "lucide-react";
import { riseIn, staggerContainer } from "@/lib/motion-presets";

export function HeroSection() {
  return (
    <motion.section
      className="relative mx-auto flex min-h-[calc(100svh-7rem)] w-full max-w-6xl flex-col justify-center px-6 pb-16 pt-10 md:px-10"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.86fr]">
        <motion.div variants={riseIn}>
          <p className="section-kicker mb-5">Emotion Companion Space</p>
          <h1 className="headline-glow font-display text-5xl leading-tight text-white md:text-7xl">
            LumenNest
            <span className="mt-3 block font-accent text-4xl text-white/85 md:text-5xl">栖光</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/78 md:text-xl">
            把今天的心情，放进会发光的时间里。这里不会评判你，只会温柔地接住每一个真实瞬间。
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/today" className="primary-btn inline-flex items-center gap-2 px-6 py-3 text-sm md:text-base">
              开始今日记录
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/timeline" className="secondary-btn inline-flex items-center gap-2 px-6 py-3 text-sm md:text-base">
              查看成长时间轴
              <Telescope className="h-4 w-4" />
            </Link>
            <Link href="/insights" className="secondary-btn inline-flex items-center gap-2 px-6 py-3 text-sm md:text-base">
              趋势分析
              <Orbit className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid max-w-xl gap-3 text-sm text-white/68 md:grid-cols-2">
            <div className="aurora-pill px-4 py-2">摄像头情绪捕捉（mock）</div>
            <div className="aurora-pill px-4 py-2">AI 温柔回应</div>
            <div className="aurora-pill px-4 py-2">成长时间轴回看</div>
            <div className="aurora-pill px-4 py-2">趋势图表与陪伴连接</div>
          </div>
        </motion.div>

        <motion.div className="relative flex justify-center" variants={riseIn}>
          <div className="relative h-[24rem] w-[24rem] md:h-[28rem] md:w-[28rem]">
            <motion.div
              className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(146,219,255,0.62),rgba(149,173,255,0.08)_44%,transparent_72%)] blur-sm"
              animate={{ scale: [0.94, 1.05, 0.96], opacity: [0.7, 1, 0.72] }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 6.8, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute inset-[15%] rounded-full border border-white/25"
              animate={{ rotate: [0, 360] }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 28, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-[28%] rounded-full bg-[radial-gradient(circle,rgba(133,238,211,0.78),rgba(124,164,255,0.22)_58%,transparent)]"
              animate={{ scale: [0.85, 1.18, 0.9] }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 5.6, ease: "easeInOut" }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="rounded-full border border-white/18 bg-white/5 p-8 backdrop-blur-xl">
                <Sparkles className="h-10 w-10 text-[#B5E6FF]" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
