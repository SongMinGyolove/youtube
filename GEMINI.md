# 명언 유튜브 숏츠 프로젝트 개요

이 프로젝트는 유튜브나 틱톡과 같은 플랫폼을 위한 "명언 숏츠" 영상을 생성하는 다층 구조의 시스템입니다. React/Remotion 기반의 비디오 프로젝트와 독립형 웹 기반 프리뷰로 구성되어 있습니다.

## 아키텍처 및 구조

### 1. `quotes-shorts/` (Remotion 프로젝트)
실제 비디오 렌더링이 이루어지는 프로젝트의 핵심입니다.
- **주요 기술:** React, TypeScript, Remotion.
- **`src/Root.tsx`**: Remotion 컴포지션의 진입점입니다.
- **`src/QuotesShorts.tsx`**: 명언 씬(Scene)을 순차적으로 연결하는 메인 컴포지션입니다.
- **`src/data/quotes.ts`**: 명언 콘텐츠의 "단일 진실 공급원(Single Source of Truth)"입니다.
- **`public/`**: Remotion에서 사용하는 에셋(오디오, 이미지)이 위치합니다.

### 2. 루트 프리뷰 (`server.js`, `preview.html`)
빠른 시각화를 위한 가벼운 독립형 프리뷰 서버입니다.
- **`server.js`**: 단순한 Node.js HTTP 서버입니다.
- **`preview.html`**: CSS 트랜지션과 켄 번스(Ken Burns) 효과를 사용하여 Remotion 애니메이션을 재현한 독립형 HTML/CSS/JS 파일입니다.
- **`images/`**: 프리뷰와 Remotion 프로젝트 모두에서 공유하는 배경 이미지들입니다.

## 시작하기

### Remotion 스튜디오 및 렌더링
`quotes-shorts` 디렉토리로 이동합니다:
```bash
cd quotes-shorts
npm install
```
- **스튜디오 실행:** `npm run dev` (대화형 프리뷰를 위한 Remotion 스튜디오를 엽니다)
- **비디오 렌더링:** `npm run render` (`out/quotes-shorts.mp4` 파일로 렌더링합니다)

### 독립형 웹 프리뷰
프로젝트 루트 디렉토리에서 실행합니다:
- **서버 실행:** `node server.js`
- **프리뷰 확인:** 브라우저에서 `http://localhost:8080`을 엽니다.

## 개발 컨벤션

- **데이터 일관성:** 프리뷰가 실제 영상과 완벽히 일치하도록 하려면 `quotes-shorts/src/data/quotes.ts`와 `preview.html`의 `QUOTES` 상수를 동기화된 상태로 유지하십시오.
- **에셋 관리:** 프리뷰와 Remotion 간의 상호 호환성을 위해 이미지는 루트의 `images/`와 `quotes-shorts/public/images/` 모두에 배치해야 합니다.
- **Remotion 스타일링:** `quotes-shorts/src/components/` 내에서는 인라인 스타일이나 CSS-in-JS(Remotion 표준)를 사용하십시오.
- **프리뷰 스타일링:** `preview.html`의 `<style>` 블록 내에서 Vanilla CSS를 사용하십시오.

## 유튜브 숏츠 자동화 실행

이 프로젝트는 외부 데이터를 기반으로 영상을 자동으로 생성하는 기능을 지원합니다.

### 1. 자동화 실행 방법
프로젝트 루트 디렉토리에서 아래 명령어를 실행하세요.

```bash
node automation.js <명언_JSON_파일_경로> [출력_파일명.mp4]
```

**예시:**
```bash
node automation.js sample_quotes.json my_shorts.mp4
```

### 2. 입력 데이터 형식 (JSON)
입력 파일은 아래와 같은 배열 구조여야 합니다.

```json
[
  {
    "text": "명언 내용\n(줄바꿈 가능)",
    "author": "작가 이름",
    "bgImage": "images/bg1.png"
  }
]
```

### 3. 주요 구성 요소
- **`automation.js`**: 외부 데이터를 읽어 Remotion에 주입하고 렌더링을 제어하는 엔진.
- **`sample_quotes.json`**: 자동화 테스트를 위한 샘플 데이터 파일.
