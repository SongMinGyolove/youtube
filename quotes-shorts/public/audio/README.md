# 🎵 음악 파일 폴더

이 폴더에 배경 음악 파일을 넣어주세요.

## 사용 방법

1. MP3 또는 WAV 파일을 이 폴더에 복사합니다.
2. 파일명을 `bgm.mp3` (또는 `bgm.wav`)로 저장합니다.
3. Remotion Studio에서 **"QuotesShortsWithMusic"** Composition을 선택하면 자동으로 음악이 로드됩니다.

## 파일명 변경이 필요한 경우

다른 파일명을 사용하려면 `src/Root.tsx` 파일에서 `audioSrc` 값을 수정하세요:

```tsx
defaultProps={{
  audioSrc: "audio/your-music-file.mp3",  // ← 여기 파일명 변경
}}
```

## 권장 사양
- 형식: MP3, WAV, AAC
- 길이: 35초 이상 (영상 길이와 동일)
- 저작권 프리 음악 사용 권장
