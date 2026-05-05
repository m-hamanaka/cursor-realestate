"use client";

import { useEffect, useRef, useState } from "react";

// 子要素を画面に入ったタイミングでふわっと表示するラッパー
// IntersectionObserver で初回のみアニメーションを発火させる
export function FadeIn({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  // 表示開始までのディレイ (ms)。連続表示の差分を付けたいときに使う
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      // セクションが少し見えた時点で発火
      { threshold: 0.1, rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={[
        "transition-all duration-700 ease-out will-change-[opacity,transform]",
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
      ].join(" ")}
    >
      {children}
    </div>
  );
}
