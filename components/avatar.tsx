"use client";

import { useState } from "react";
import { GoldenCalfLogo } from "./goldencalf-logo";

/**
 * 金牛头像。优先用 public/goldencalf.png（真实头像），
 * 文件缺失/加载失败时自动回退到几何 SVG 标志，保证永不破图。
 */
export function GoldenCalfAvatar({
  size = 40,
  className,
}: {
  size?: number;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return <GoldenCalfLogo size={size} className={className} />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/goldencalf.jpg"
      alt="GoldenCalf 金牛"
      width={size}
      height={size}
      onError={() => setFailed(true)}
      className={`rounded-full object-cover ${className ?? ""}`}
      style={{ width: size, height: size }}
    />
  );
}
