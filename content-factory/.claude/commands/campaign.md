---
description: 주제 하나로 블로그·유튜브·인스타그램·스레드 콘텐츠를 동시에 만든다
argument-hint: <주제> (예: 변제금이 밀리면 바로 폐지될까)
---

주제: **$ARGUMENTS**

CLAUDE.md의 규칙에 따라 아래 순서로 진행하라.

1. 오늘 날짜와 주제로 폴더 이름을 정한다: `campaigns/YYYY-MM-DD_짧은-주제/`
2. **strategist** 서브에이전트에게 brief.md 작성을 맡긴다. 끝나면 brief.md의 "핵심 메시지"와 "추가 확인 필요"를 나에게 3줄로 보여 준다.
   - "추가 확인 필요"에 법률 사실이 있으면 여기서 멈추고 내 확인을 받는다.
3. 다음 네 서브에이전트를 **한 번에 동시에** 실행한다. 각자에게 brief.md 경로와 자기 산출물 폴더만 알려 준다.
   - blog-writer → blog.md
   - youtube-producer → youtube/
   - instagram-designer → instagram/ (카드 PNG 렌더링까지)
   - threads-writer → threads.md
4. 모두 끝나면 **compliance-reviewer**에게 review.md를 맡긴다.
5. review.md에서 지적된 곳을 해당 파일에서 고치고, 다시 검수자에게 확인받는다(최대 2회).
6. 마지막으로 나에게 보고한다: 만든 파일 목록, 검수 결론, 내가 직접 확인할 것, 배포 체크리스트.

**절대 자동 발행하지 말 것.** 배포는 내가 "배포해"라고 말한 뒤에만 한다.
