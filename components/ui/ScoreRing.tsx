"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface ScoreRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  label?: string;
  sublabel?: string;
  className?: string;
  showPercent?: boolean;
}

export function ScoreRing({
  score,
  size = 100,
  strokeWidth = 9,
  color = "#6366f1",
  label,
  sublabel,
  className,
  showPercent = false,
}: ScoreRingProps) {
  const circleRef = useRef<SVGCircleElement>(null);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  useEffect(() => {
    const el = circleRef.current;
    if (!el) return;
    el.style.strokeDashoffset = String(circumference);
    requestAnimationFrame(() => {
      el.style.transition = "stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)";
      el.style.strokeDashoffset = String(offset);
    });
  }, [circumference, offset]);

  const scoreColor =
    score >= 80 ? "#10b981" : score >= 60 ? "#f59e0b" : "#ef4444";
  const displayColor = color === "auto" ? scoreColor : color;

  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="score-ring"
        >
          {/* Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={strokeWidth}
          />
          {/* Fill */}
          <circle
            ref={circleRef}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={displayColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="font-display font-800 leading-none"
            style={{ fontSize: size * 0.24, color: displayColor }}
          >
            {score}
            {showPercent && <span style={{ fontSize: size * 0.14 }}>%</span>}
          </span>
        </div>
      </div>
      {label && (
        <div className="text-center">
          <div className="text-xs font-600 uppercase tracking-wider text-muted-foreground">
            {label}
          </div>
          {sublabel && (
            <div className="mt-0.5 text-xs font-500" style={{ color: displayColor }}>
              {sublabel}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
