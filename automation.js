const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

/**
 * 🚀 유튜브 숏츠 자동화 렌더링 스크립트
 * 
 * 사용법: node automation.js <input_json_path> [output_name]
 * 예: node automation.js samples/new_quotes.json my_video.mp4
 */

const inputPath = process.argv[2];
const outputName = process.argv[3] || `shorts_${Date.now()}.mp4`;

if (!inputPath) {
  console.error('❌ 입력 파일 경로(JSON)가 필요합니다.');
  console.log('사용법: node automation.js <input_json_path> [output_name]');
  process.exit(1);
}

const fullInputPath = path.resolve(inputPath);
if (!fs.existsSync(fullInputPath)) {
  console.error(`❌ 파일을 찾을 수 없습니다: ${fullInputPath}`);
  process.exit(1);
}

try {
  // 1. JSON 데이터 읽기
  const rawData = fs.readFileSync(fullInputPath, 'utf8');
  const quotesData = JSON.parse(rawData);

  console.log(`🎬 렌더링 시작: ${outputName}`);
  console.log(`📝 명언 개수: ${quotesData.length}`);

  // 2. Remotion 렌더링 명령어 실행
  // --props 인자를 통해 JSON 데이터를 직접 전달합니다.
  const props = JSON.stringify({ quotes: quotesData });
  
  // 윈도우 환경에서 큰 따옴표 처리를 위해 적절히 이스케이프 처리
  const escapedProps = props.replace(/"/g, '\\"');

  const command = `npx remotion render QuotesShorts out/${outputName} --props="${escapedProps}"`;
  
  console.log(`🏃 실행 중: ${command}`);
  
  execSync(command, { 
    cwd: path.join(__dirname, 'quotes-shorts'),
    stdio: 'inherit' 
  });

  console.log(`\n✅ 렌더링 완료!`);
  console.log(`📍 결과물: quotes-shorts/out/${outputName}`);

} catch (error) {
  console.error('❌ 자동화 프로세스 중 오류 발생:');
  console.error(error.message);
}
