import React from "react";
import { Audio, Series, AbsoluteFill, staticFile } from "remotion";
import { QuoteScene } from "./components/QuoteScene";
import { quotes as defaultQuotes, Quote } from "./data/quotes";

/**
 * 영상 설정
 */
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const TOTAL_DURATION_SEC = 35;
export const TOTAL_DURATION_FRAMES = TOTAL_DURATION_SEC * VIDEO_FPS; // 1050

interface QuotesShortsProps {
  /** 배경 음악 파일 경로 (public/audio/ 내 파일) - 선택사항 */
  audioSrc?: string;
  /** 명언 데이터 리스트 (동적 주입용) */
  quotes?: Quote[];
}

/**
 * 메인 Composition - 명언 유튜브 숏츠
 *
 * 여러 QuoteScene을 시퀀스로 연결하고,
 * 선택적으로 배경 음악을 추가합니다.
 */
export const QuotesShorts: React.FC<QuotesShortsProps> = ({ 
  audioSrc, 
  quotes: quotesProp 
}) => {
  const currentQuotes = quotesProp || defaultQuotes;
  const sceneDurationFrames = Math.floor(TOTAL_DURATION_FRAMES / currentQuotes.length);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {/* 명언 씬 시퀀스 */}
      <Series>
        {currentQuotes.map((quote, i) => (
          <Series.Sequence
            key={i}
            durationInFrames={
              i === currentQuotes.length - 1
                ? TOTAL_DURATION_FRAMES - sceneDurationFrames * i
                : sceneDurationFrames
            }
          >
            <QuoteScene quote={quote} sceneIndex={i} />
          </Series.Sequence>
        ))}
      </Series>

      {/* 배경 음악 (사용자가 제공한 경우) */}
      {audioSrc && (
        <Audio src={staticFile(audioSrc)} volume={0.7} />
      )}
    </AbsoluteFill>
  );
};
