const fs = require('fs');
const path = require('path');
const { google } = require('googleapis');
const readline = require('readline');

const youtube = google.youtube('v3');
const KEY_PATH = path.join(__dirname, 'client_secrets.json');
const TOKEN_PATH = path.join(__dirname, 'token.json');
const AFFILIATE_PATH = path.join(__dirname, 'affiliate.json');

if (!fs.existsSync(KEY_PATH)) {
  console.error('❌ client_secrets.json 파일이 없습니다.');
  process.exit(1);
}

const keys = JSON.parse(fs.readFileSync(KEY_PATH));
const { client_id, client_secret, redirect_uris } = keys.installed || keys.web;
const oauth2Client = new google.auth.OAuth2(client_id, client_secret, redirect_uris[0]);

/**
 * 명언 데이터 및 제휴 마케팅 데이터를 기반으로 설명 생성
 */
function generateMetadata(quotesData) {
  const firstQuote = quotesData[0] || { text: '오늘의 명언', author: '작자미상' };
  const shortText = firstQuote.text.split('\n')[0].substring(0, 20);
  const title = `[명언] ${shortText}... - ${firstQuote.author} 외`;

  let description = "오늘의 마음을 울리는 명언들입니다.\n\n";
  quotesData.forEach((q, i) => {
    description += `✨ 명언 ${i + 1}\n"${q.text.replace(/\n/g, ' ')}"\n- ${q.author}\n\n`;
  });

  // --- 제휴 마케팅 섹션 추가 ---
  if (fs.existsSync(AFFILIATE_PATH)) {
    try {
      const aff = JSON.parse(fs.readFileSync(AFFILIATE_PATH, 'utf8'));
      description += `------------------------------------------\n`;
      description += `${aff.sectionTitle}\n`;
      aff.links.forEach(link => {
        description += `🔗 ${link.name}: ${link.url}\n`;
      });
      description += `\n${aff.disclaimer}\n`;
      description += `------------------------------------------\n\n`;
    } catch (e) {
      console.warn('⚠️ affiliate.json 읽기 실패, 건너뜁니다.');
    }
  }

  description += "구독과 좋아요는 큰 힘이 됩니다!\n\n#shorts #명언 #동기부여 #인생지혜 #자기계발 #쿠팡파트너스";

  return { title, description };
}

async function uploadVideo(videoPath, jsonPath) {
  try {
    await loadToken();

    let metadata = { title: path.basename(videoPath, '.mp4'), description: '자동 생성된 명언 숏츠입니다.' };
    if (jsonPath && fs.existsSync(jsonPath)) {
      const quotesData = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
      metadata = generateMetadata(quotesData);
    }

    console.log(`🚀 업로드 시작: ${videoPath}`);
    console.log(`📝 제목: ${metadata.title}`);

    const res = await youtube.videos.insert({
      auth: oauth2Client,
      part: 'snippet,status',
      requestBody: {
        snippet: {
          title: metadata.title,
          description: metadata.description,
          tags: ['shorts', '명언', '동기부여', '인생지혜', '쿠팡파트너스'],
          categoryId: '22',
        },
        status: {
          privacyStatus: 'public',
          selfDeclaredMadeForKids: false,
        },
      },
      media: {
        body: fs.createReadStream(videoPath),
      },
    });

    console.log(`✅ 업로드 완료! 영상 ID: ${res.data.id}`);
    console.log(`🔗 링크: https://youtu.be/${res.data.id}`);
  } catch (error) {
    console.error('❌ 업로드 중 오류 발생:', error.message);
  }
}

async function loadToken() {
  if (fs.existsSync(TOKEN_PATH)) {
    const token = JSON.parse(fs.readFileSync(TOKEN_PATH));
    oauth2Client.setCredentials(token);
  } else {
    await getNewToken();
  }
}

async function getNewToken() {
  const authUrl = oauth2Client.generateAuthUrl({ access_type: 'offline', scope: ['https://www.googleapis.com/auth/youtube.upload'] });
  console.log('\n🌐 인증 링크:\n' + authUrl + '\n');
  
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve, reject) => {
    rl.question('🔑 인증 후 표시된 코드를 입력하세요: ', async (code) => {
      rl.close();
      try {
        const { tokens } = await oauth2Client.getToken(code.trim());
        oauth2Client.setCredentials(tokens);
        fs.writeFileSync(TOKEN_PATH, JSON.stringify(tokens));
        resolve();
      } catch (err) { reject(err); }
    });
  });
}

const videoPath = process.argv[2];
const jsonPath = process.argv[3];

if (videoPath) {
  uploadVideo(path.resolve(videoPath), jsonPath ? path.resolve(jsonPath) : null);
} else {
  console.log('사용법: node upload.js <video_path> [json_path]');
}
