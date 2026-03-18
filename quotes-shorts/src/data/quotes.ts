export interface Quote {
  /** 명언 텍스트 */
  text: string;
  /** 작가/인물 이름 */
  author: string;
  /** 배경 이미지 경로 (public/ 기준) */
  bgImage: string;
}

/**
 * 📝 명언 데이터 - 이 배열만 수정하면 새로운 명언으로 교체 가능합니다!
 * 
 * bgImage는 public/ 폴더 기준 경로입니다.
 * 예: "images/bg1.png" → public/images/bg1.png
 */
export const quotes: Quote[] = [
  {
    text: "천 리 길도\n한 걸음부터",
    author: "노자 (老子)",
    bgImage: "images/bg1.png",
  },
  {
    text: "배움에는\n왕도가 없다",
    author: "유클리드",
    bgImage: "images/bg2.png",
  },
  {
    text: "오늘 할 수 있는 일을\n내일로 미루지 마라",
    author: "벤자민 프랭클린",
    bgImage: "images/bg3.png",
  },
  {
    text: "실패는\n성공의 어머니다",
    author: "토마스 에디슨",
    bgImage: "images/bg4.png",
  },
  {
    text: "꿈을 꾸는 것만으로는\n충분하지 않다\n행동하라",
    author: "월트 디즈니",
    bgImage: "images/bg5.png",
  },
];
