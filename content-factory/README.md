# 콘텐츠 공장 — 사용 설명서

주제 하나를 넣으면 **블로그 · 유튜브 · 인스타그램 · 스레드** 콘텐츠를 AI 팀이 동시에 만들고, 검수까지 마친 뒤 대표님 확인을 기다립니다.

```
/campaign 변제금이 밀리면 바로 폐지될까
   │
   ├─ 기획 담당(strategist) ── 드라이브 자료에서 근거 찾아 brief.md
   │
   ├─ (동시에) 블로그 · 유튜브 · 인스타 · 스레드 팀
   │
   ├─ 검수 담당(compliance-reviewer) ── review.md
   │
   └─ 대표님 확인 → 배포
```

## 1. PC에 설치하기 (처음 한 번)

1. **이 폴더를 PC로 가져오기** — PC의 Claude Code 폴더에서:
   ```
   git clone -b claude/multi-channel-content-automation-2tcbeh https://github.com/lawmjc-2144/lawmjc-2144.github.io.git
   ```
   `content-factory` 폴더만 원하는 곳으로 옮겨도 됩니다.
2. **Node.js 설치** (nodejs.org, LTS) 후 `content-factory` 폴더에서:
   ```
   npm install
   npx playwright install chromium
   ```
3. **구글 드라이브 연결** — Claude Code에서 구글 드라이브 커넥터를 쓰거나, Google Drive 데스크톱 앱으로 동기화한 뒤 경로를 `knowledge/README.md`에 적어 두세요.
4. `content-factory` 폴더에서 `claude` 실행.

## 2. 매번 쓰는 법

| 명령 | 하는 일 |
|---|---|
| `/campaign <주제>` | 기획 → 4개 팀 동시 제작 → 검수까지 |
| `/images <캠페인 폴더>` | ChatGPT에 붙여 넣을 그림 요청문을 한 장으로 정리 |
| `npm run cards -- <cards.json 경로>` | 카드뉴스 PNG 다시 만들기 (문구 고친 뒤) |

주제가 떠오르지 않으면 `knowledge/topics.md`의 목록에서 고르세요.

## 3. 결과물 폴더

```
campaigns/2026-12-04_변제금-밀리면-폐지/
├─ brief.md                  주제 요약서 (근거 표 F1~F11)
├─ blog.md                   네이버 블로그·홈페이지용 글
├─ youtube/                  롱폼 대본 · 쇼츠 대본 · 제목/설명란 · 썸네일 문구
├─ instagram/                cards.json · cards/01~08.png · 캡션 · 릴스 대본
├─ threads.md                연결글 1세트 + 단독글 5개
├─ chatgpt-image-prompts.md  ChatGPT에 붙여 넣을 그림 요청문
├─ images/                   ChatGPT에서 받은 그림을 여기에 저장
└─ review.md                 검수 결과
```

## 4. 배포 (지금은 수동 → 차근차근 자동화)

| 채널 | 지금 | 다음 단계 |
|---|---|---|
| 네이버 블로그 | blog.md 복사·붙여 넣기 + 카드 이미지 3장 | (공식 API 없음 — 계속 수동 권장) |
| 인스타그램 | cards/*.png 업로드 + caption.md | 비즈니스 계정 + Postiz 같은 예약 도구 연결 |
| 스레드 | threads.md 복사 | 예약 도구 연결 (스레드 공식 API 있음) |
| 유튜브 | 대본으로 촬영 또는 카드+음성으로 쇼츠 편집 | Remotion으로 쇼츠 자동 제작, API로 **비공개** 업로드 |

## 5. 그림 (ChatGPT)

API 키가 없어도 됩니다. 각 팀이 `chatgpt-image-prompts.md`에 요청문을 써 두면:
1. ChatGPT에 요청문을 그대로 붙여 넣기
2. 받은 그림을 지정된 이름(예: `images/thumb-1.png`)으로 저장
3. Claude Code에 "썸네일 만들어 줘" → 그림 위에 글자를 얹어 완성

> 나중에 OpenAI API 키(ChatGPT 구독과 별개, platform.openai.com에서 발급)를 만들면 이 단계도 자동화할 수 있습니다.

## 6. 꼭 지킬 것

- **검수 통과 + 대표님 확인 전에는 발행하지 않습니다.**
- 내부 자료(드라이브)는 이 저장소에 올리지 않습니다 — 이 저장소는 **공개** 저장소입니다. 오래 쓰실 거면 비공개 저장소로 옮기는 것을 권합니다.
- 규칙 고치기: 말투·금지어 → `CLAUDE.md`, 검수 기준 → `rules/compliance.md`, 팀별 형식 → `.claude/agents/*.md`
