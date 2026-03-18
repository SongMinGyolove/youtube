import React from "react";
import { Composition } from "remotion";
import {
  QuotesShorts,
  VIDEO_FPS,
  VIDEO_WIDTH,
  VIDEO_HEIGHT,
  TOTAL_DURATION_FRAMES,
} from "./QuotesShorts";

/**
 * Remotion Root
 * - 여기에 모든 Composition을 등록합니다.
 * - "QuotesShorts" 이름으로 렌더링할 수 있습니다.
 */
export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 메인 명언 숏츠 (배경 음악 없음) */}
      <Composition
        id="QuotesShorts"
        component={QuotesShorts}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{}}
      />

      {/* 배경 음악 포함 버전 */}
      <Composition
        id="QuotesShortsWithMusic"
        component={QuotesShorts}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          audioSrc: "audio/bgm.mp3",
        }}
      />
    </>
  );
};
