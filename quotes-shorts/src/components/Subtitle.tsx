import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

interface SubtitleProps {
  /** 명언 텍스트 (\n으로 줄바꿈 구분) */
  text: string;
  /** 작가/인물 이름 */
  author: string;
}

/**
 * 자막 컴포넌트
 * - 명언 텍스트를 화면 하단에 표시
 * - fade-in/out + slide 애니메이션
 * - 작가 이름 표시
 */
export const Subtitle: React.FC<SubtitleProps> = ({ text, author }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = frame / durationInFrames;

  // 페이드 인 (0~25% 구간) / 페이드 아웃 (82~100% 구간)
  const fadeIn = interpolate(progress, [0, 0.25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(progress, [0.82, 1], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(fadeIn, fadeOut);

  // 슬라이드 인 (아래에서 위로)
  const slideIn = interpolate(progress, [0, 0.25], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // 슬라이드 아웃 (위로 사라짐)
  const slideOut = interpolate(progress, [0.82, 1], [0, -15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = slideIn + slideOut;

  // 개별 요소 시차 애니메이션
  const markDelay = interpolate(progress, [0, 0.15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textDelay = interpolate(progress, [0.05, 0.2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dividerDelay = interpolate(progress, [0.12, 0.25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const authorDelay = interpolate(progress, [0.18, 0.3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lines = text.split("\n");

  return (
    <div
      style={{
        position: "absolute",
        bottom: 80,
        left: 0,
        right: 0,
        padding: "0 60px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        transform: `translateY(${translateY}px)`,
      }}
    >
      {/* 인용부호 장식 */}
      <div
        style={{
          fontFamily: "'Noto Serif KR', Georgia, serif",
          fontSize: 120,
          color: `rgba(255,255,255,${0.12 * markDelay * fadeOut})`,
          lineHeight: 1,
          marginBottom: -20,
        }}
      >
        &ldquo;
      </div>

      {/* 명언 텍스트 */}
      <div
        style={{
          fontFamily: "'Noto Serif KR', Georgia, serif",
          fontSize: 48,
          fontWeight: 700,
          color: "#ffffff",
          lineHeight: 1.75,
          textShadow: "0 2px 20px rgba(0,0,0,0.8), 0 1px 4px rgba(0,0,0,0.9)",
          letterSpacing: 1,
          opacity: textDelay * fadeOut,
          transform: `translateY(${(1 - textDelay) * 25}px)`,
        }}
      >
        {lines.map((line, i) => (
          <React.Fragment key={i}>
            {line}
            {i < lines.length - 1 && <br />}
          </React.Fragment>
        ))}
      </div>

      {/* 구분선 */}
      <div
        style={{
          width: 80,
          height: 2,
          background: `linear-gradient(90deg, transparent, rgba(255,255,255,${0.5 * dividerDelay * fadeOut}), transparent)`,
          margin: "32px 0",
          opacity: dividerDelay * fadeOut,
        }}
      />

      {/* 작가 이름 */}
      <div
        style={{
          fontFamily: "'Noto Sans KR', sans-serif",
          fontSize: 26,
          fontWeight: 300,
          color: `rgba(255,255,255,${0.65 * authorDelay * fadeOut})`,
          letterSpacing: 6,
          textShadow: "0 1px 8px rgba(0,0,0,0.7)",
          transform: `translateY(${(1 - authorDelay) * 20}px)`,
        }}
      >
        — {author}
      </div>
    </div>
  );
};
