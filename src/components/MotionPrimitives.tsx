"use client";

import React, { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";

/**
 * Smooth scroll-triggered entrance animation using IntersectionObserver.
 */
export function RevealOnScroll({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "scale";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const revealIfInOrAboveView = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 140) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfInOrAboveView()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 140) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "140px 0px 140px 0px" }
    );
    observer.observe(el);

    const onScroll = () => {
      if (revealIfInOrAboveView()) {
        window.removeEventListener("scroll", onScroll);
        observer.disconnect();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const hiddenTransform = {
    up: "translateY(22px)",
    down: "translateY(-22px)",
    left: "translateX(22px)",
    right: "translateX(-22px)",
    scale: "scale(0.95)",
  }[direction];

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : hiddenTransform,
        transition: `opacity 600ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 600ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}

/**
 * Smooth ease-out animated number counter (triggers once visible).
 */
export function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  duration = 950,
  formatter,
  className = "",
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  formatter?: (n: number) => string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const animate = () => {
      const start = performance.now();
      const from = 0;
      const to = value;

      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        // easeOutCubic
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.round(from + (to - from) * eased));
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };
      requestAnimationFrame(step);
    };

    if (hasAnimated.current) {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          hasAnimated.current = true;
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, duration]);

  const text = formatter ? formatter(display) : display.toLocaleString("vi-VN");
  return (
    <span ref={ref} className={className}>
      {prefix}
      {text}
      {suffix}
    </span>
  );
}

/**
 * Cursor-following subtle emerald/gold radial spotlight card.
 */
export function SpotlightCard({
  children,
  className = "",
  glowColor = "rgba(0, 143, 57, 0.14)",
}: {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${pos.x}px ${pos.y}px, ${glowColor}, transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * Infinite smooth marquee ribbon celebrating BAM HVKTQS highlights.
 */
const MARQUEE_ITEMS = [
  "CLB SÁCH & HÀNH ĐỘNG HVKTQS — BAM (EST. 10/10/2016)",
  "ĐỌC SÁCH — TƯ DUY ĐỂ HÀNH ĐỘNG",
  "MƯỢN SÁCH HOÀN TOÀN MIỄN PHÍ CHO HỌC VIÊN & SINH VIÊN MTA",
  "KỶ NIỆM 10 NĂM TUỔI TRẺ BAM (2016 – 2026)",
  "GIAN HÀNG MÓC KHÓA & BAO LÌ XÌ GÂY QUỸ TỦ SÁCH HỌC VIỆN",
  "PHÒNG CLB BAM: PHÒNG 412, TẦNG 4, TÒA S9 MỚI • HOẠT ĐỘNG THỨ 7 & CHỦ NHẬT",
];

export function ClubMarqueeRibbon() {
  return (
    <div className="relative overflow-hidden bg-[#0B3B22] border-b border-[#FACC15]/40 py-2 text-xs font-bold tracking-wider text-emerald-100 select-none">
      <div className="animate-marquee items-center gap-8">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
          <span
            key={idx}
            className="inline-flex items-center gap-3 whitespace-nowrap px-2"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#FACC15] shrink-0" />
            <span>{text}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
