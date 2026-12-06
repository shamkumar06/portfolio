"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Droplets,
  Thermometer,
  Wifi,
  Zap,
  CheckCircle2,
} from "lucide-react";

interface DeviceMockupProps {
  /** Optional MP4 demo for the laptop display; swaps seamlessly over the live telemetry UI */
  videoSrc?: string;
  /** Optional separate MP4 demo for the mobile companion display */
  mobileVideoSrc?: string;
  title?: string;
  subtitle?: string;
}

export function DeviceMockup({
  videoSrc,
  mobileVideoSrc,
  title = "AquaMind Closed-Loop Console",
  subtitle = "ESP32 Node · Polyhouse Zone A",
}: DeviceMockupProps) {
  const prefersReduced = useReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (prefersReduced || videoSrc) return;
    const interval = setInterval(() => {
      setTick((t) => (t + 1) % 60);
    }, 1800);
    return () => clearInterval(interval);
  }, [prefersReduced, videoSrc]);

  const ph = (5.85 + Math.sin(tick * 0.45) * 0.08).toFixed(2);
  const ec = (1.42 + Math.cos(tick * 0.35) * 0.04).toFixed(2);
  const dissolvedO2 = (7.8 + Math.sin(tick * 0.3) * 0.2).toFixed(1);
  const rootTemp = (20.4 + Math.cos(tick * 0.25) * 0.3).toFixed(1);
  const dosingActive = tick % 4 === 0;

  return (
    <div className="relative mx-auto w-full max-w-[640px] pt-2 pb-4">
      {/* Matte Hardware Laptop Frame */}
      <div className="relative z-10 w-[92%] sm:w-[88%]">
        <div className="rounded-t-2xl border border-zinc-800 bg-[#141417] p-2 shadow-2xl">
          {/* Top Bar */}
          <div className="mb-1.5 flex items-center justify-between px-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-zinc-600" />
              <span className="h-2 w-2 rounded-full bg-zinc-600" />
              <span className="h-2 w-2 rounded-full bg-zinc-600" />
            </div>
            <span className="font-mono text-[10px] text-zinc-400">{title}</span>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              LIVE
            </span>
          </div>

          {/* Screen Viewport */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-zinc-800 bg-[#0B0B0E]">
            {videoSrc ? (
              <video
                src={videoSrc}
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full flex-col justify-between p-3 text-zinc-100 sm:p-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-zinc-400 uppercase">
                      {subtitle}
                    </p>
                    <p className="text-xs font-medium text-white sm:text-sm">
                      Fragaria × ananassa · Closed-Loop Fertigation
                    </p>
                  </div>
                  <div className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-zinc-300 sm:inline-flex">
                    <Wifi className="h-3 w-3 text-emerald-400" />
                    Firebase Sync
                  </div>
                </div>

                {/* Live Telemetry Cards */}
                <div className="my-2 grid grid-cols-4 gap-2">
                  <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
                    <span className="font-mono text-[9px] text-zinc-400 uppercase">
                      pH Level
                    </span>
                    <p className="font-mono mt-0.5 text-sm font-semibold text-white sm:text-base">
                      {ph}
                    </p>
                    <span className="font-mono text-[9px] text-emerald-400">
                      5.5–6.2 opt
                    </span>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
                    <span className="font-mono text-[9px] text-zinc-400 uppercase">
                      EC (mS/cm)
                    </span>
                    <p className="font-mono mt-0.5 text-sm font-semibold text-white sm:text-base">
                      {ec}
                    </p>
                    <span className="font-mono text-[9px] text-zinc-400">
                      Balanced
                    </span>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
                    <span className="font-mono text-[9px] text-zinc-400 uppercase">
                      DO (mg/L)
                    </span>
                    <p className="font-mono mt-0.5 text-sm font-semibold text-white sm:text-base">
                      {dissolvedO2}
                    </p>
                    <span className="font-mono text-[9px] text-zinc-400">
                      Aerated
                    </span>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
                    <span className="font-mono text-[9px] text-zinc-400 uppercase">
                      Temp
                    </span>
                    <p className="font-mono mt-0.5 text-sm font-semibold text-white sm:text-base">
                      {rootTemp}°C
                    </p>
                    <span className="font-mono text-[9px] text-zinc-400">
                      Root Zone
                    </span>
                  </div>
                </div>

                {/* Waveform + Relay Status */}
                <div className="grid grid-cols-12 items-end gap-2">
                  <div className="col-span-8 rounded-lg border border-white/10 bg-white/[0.03] p-2">
                    <div className="mb-1 flex items-center justify-between font-mono text-[9px] text-zinc-400">
                      <span className="inline-flex items-center gap-1">
                        <Activity className="h-3 w-3 text-zinc-300" />
                        EC / pH Stability Curve
                      </span>
                      <span className="text-zinc-200">PID Active</span>
                    </div>
                    <svg viewBox="0 0 240 44" className="h-10 w-full">
                      <motion.path
                        d="M0 28 Q 25 14, 50 24 T 100 20 T 150 25 T 200 18 T 240 22"
                        fill="none"
                        stroke="#E4E4E7"
                        strokeWidth="1.75"
                        initial={{ pathLength: 0.2 }}
                        animate={
                          prefersReduced
                            ? { pathLength: 1 }
                            : { pathLength: [0.65, 1, 0.85, 1] }
                        }
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                      <path
                        d="M0 32 Q 30 30, 60 33 T 120 29 T 180 31 T 240 28"
                        fill="none"
                        stroke="rgba(161,161,170,0.4)"
                        strokeWidth="1.1"
                        strokeDasharray="3 3"
                      />
                    </svg>
                  </div>

                  <div className="col-span-4 rounded-lg border border-white/10 bg-white/[0.03] p-2 font-mono text-[9px]">
                    <div className="flex items-center justify-between text-zinc-300">
                      <span>Relay A (pH-)</span>
                      <span
                        className={
                          dosingActive ? "text-amber-300" : "text-zinc-500"
                        }
                      >
                        {dosingActive ? "DOSING" : "IDLE"}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center justify-between text-zinc-300">
                      <span>Relay B (NPK)</span>
                      <span className="text-emerald-400">READY</span>
                    </div>
                    <div className="mt-1.5 flex items-center justify-between text-zinc-300">
                      <span>Aerator</span>
                      <span className="text-zinc-200">ON</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        {/* Laptop Aluminum Hinge / Base */}
        <div className="mx-auto h-2.5 w-[104%] -translate-x-[2%] rounded-b-xl bg-gradient-to-b from-zinc-300 to-zinc-400 shadow-md dark:from-zinc-700 dark:to-zinc-800">
          <div className="mx-auto h-1 w-16 rounded-b-full bg-zinc-500/40 dark:bg-zinc-900/60" />
        </div>
      </div>

      {/* Overlapping Mobile Companion Mockup */}
      <div className="absolute right-0 bottom-0 z-20 w-[33%] min-w-[126px] max-w-[168px]">
        <div className="rounded-[22px] border border-zinc-700 bg-[#111114] p-1.5 shadow-2xl">
          <div className="mx-auto mb-1 h-1.5 w-10 rounded-full bg-zinc-800" />
          <div className="relative aspect-[9/17] w-full overflow-hidden rounded-[16px] bg-[#0B0B0E] p-2 text-zinc-100">
            {mobileVideoSrc ? (
              <video
                src={mobileVideoSrc}
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[8px] font-semibold text-zinc-300">
                      AQUAMIND
                    </span>
                    <Zap className="h-2.5 w-2.5 text-emerald-400" />
                  </div>
                  <p className="mt-1 text-[10px] leading-tight font-medium text-white">
                    Android Telemetry
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between rounded-md bg-white/[0.06] px-1.5 py-1 font-mono text-[9px]">
                    <span className="inline-flex items-center gap-1 text-zinc-300">
                      <Droplets className="h-2.5 w-2.5" /> pH
                    </span>
                    <span className="font-semibold text-white">{ph}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-md bg-white/[0.06] px-1.5 py-1 font-mono text-[9px]">
                    <span className="text-zinc-300">EC</span>
                    <span className="font-semibold text-white">{ec}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-md bg-white/[0.06] px-1.5 py-1 font-mono text-[9px]">
                    <span className="inline-flex items-center gap-1 text-zinc-300">
                      <Thermometer className="h-2.5 w-2.5" /> T
                    </span>
                    <span className="font-semibold text-white">
                      {rootTemp}°C
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-1 text-center font-mono text-[8px] text-emerald-400">
                  <CheckCircle2 className="h-2.5 w-2.5" />
                  Auto-Loop OK
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
