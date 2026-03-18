import React from "react";
import { AbsoluteFill } from "remotion";
import { BackgroundImage } from "./BackgroundImage";
import { Subtitle } from "./Subtitle";
import type { Quote } from "../data/quotes";

interface QuoteSceneProps {
  quote: Quote;
  /** Ken Burns 패턴 인덱스 */
  sceneIndex: number;
}

/**
 * 개별 명언 씬 컴포넌트
 * - 배경 이미지 (Ken Burns 효과)
 * - 자막 (명언 + 작가)
 * - 하나의 명언이 표시되는 단위 씬
 */
export const QuoteScene: React.FC<QuoteSceneProps> = ({
  quote,
  sceneIndex,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000",
      }}
    >
      {/* 배경 이미지 + Ken Burns */}
      <BackgroundImage src={quote.bgImage} patternIndex={sceneIndex} />

      {/* 파티클 효과 (CSS로 구현) */}
      <Particles />

      {/* 자막 */}
      <Subtitle text={quote.text} author={quote.author} />
    </AbsoluteFill>
  );
};

/**
 * 미세한 파티클 효과 (빛나는 점)
 */
const Particles: React.FC = () => {
  // 고정 시드로 일관된 파티클 위치
  const particles = [
    { left: "12%", delay: 0, dur: 11, size: 2 },
    { left: "28%", delay: 2, dur: 9, size: 1.5 },
    { left: "45%", delay: 4, dur: 13, size: 2.5 },
    { left: "63%", delay: 1, dur: 10, size: 1.8 },
    { left: "78%", delay: 3, dur: 12, size: 2.2 },
    { left: "35%", delay: 5, dur: 8, size: 1.5 },
    { left: "55%", delay: 6, dur: 11, size: 2 },
    { left: "85%", delay: 2.5, dur: 9.5, size: 1.8 },
    { left: "8%", delay: 4.5, dur: 10.5, size: 2.3 },
    { left: "92%", delay: 1.5, dur: 12.5, size: 1.6 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 2,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      <style>
        {`
          @keyframes particleFloat {
            0% { transform: translateY(1920px) translateX(0px); opacity: 0; }
            10% { opacity: 0.5; }
            90% { opacity: 0.5; }
            100% { transform: translateY(-30px) translateX(30px); opacity: 0; }
          }
        `}
      </style>
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: p.left,
            width: p.size,
            height: p.size,
            background: "rgba(255,255,255,0.25)",
            borderRadius: "50%",
            animation: `particleFloat ${p.dur}s ${p.delay}s linear infinite`,
          }}
        />
      ))}
    </div>
  );
};
