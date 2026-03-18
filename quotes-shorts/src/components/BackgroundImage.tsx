import React from "react";
import {
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

interface BackgroundImageProps {
  src: string;
  /** Ken Burns 효과 패턴 인덱스 (0~4) */
  patternIndex?: number;
}

/**
 * 배경 이미지 컴포넌트
 * - 전체 화면을 채우는 이미지
 * - Ken Burns 효과 (확대/이동 애니메이션)
 * - 어둡게 처리하는 그라데이션 오버레이
 */
export const BackgroundImage: React.FC<BackgroundImageProps> = ({
  src,
  patternIndex = 0,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = frame / durationInFrames;

  // Ken Burns 패턴 정의
  const patterns = [
    { s0: 1.0, s1: 1.15, tx0: 0, ty0: 0, tx1: -2, ty1: -3 },
    { s0: 1.1, s1: 1.0, tx0: -3, ty0: 0, tx1: 2, ty1: -2 },
    { s0: 1.0, s1: 1.12, tx0: 2, ty0: 2, tx1: -1, ty1: -2 },
    { s0: 1.15, s1: 1.05, tx0: 0, ty0: -3, tx1: 2, ty1: 1 },
    { s0: 1.05, s1: 1.18, tx0: -2, ty0: 2, tx1: 1, ty1: -1 },
  ];

  const p = patterns[patternIndex % patterns.length];
  const scale = interpolate(progress, [0, 1], [p.s0, p.s1]);
  const tx = interpolate(progress, [0, 1], [p.tx0, p.tx1]);
  const ty = interpolate(progress, [0, 1], [p.ty0, p.ty1]);

  return (
    <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}>
      {/* 배경 이미지 + Ken Burns */}
      <Img
        src={staticFile(src)}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale}) translate(${tx}%, ${ty}%)`,
        }}
      />

      {/* 어두운 그라데이션 오버레이 */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: `linear-gradient(
            180deg,
            rgba(0,0,0,0.25) 0%,
            rgba(0,0,0,0.1) 30%,
            rgba(0,0,0,0.1) 45%,
            rgba(0,0,0,0.55) 75%,
            rgba(0,0,0,0.8) 100%
          )`,
        }}
      />
    </div>
  );
};
