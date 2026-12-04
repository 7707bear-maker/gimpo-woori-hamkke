---
description: 김포우리함께요양원 웹사이트의 GitHub(main 브랜치) 기반 작업 및 Firebase Hosting(gimpo-woori-hamkke) 배포 규칙
---

# 김포우리함께요양원 GitHub 작업 규칙

1. 수정 전 `git status` 및 `git pull --rebase origin main`으로 최신 상태를 동기화합니다.
2. 어르신 개인정보 문서(`*.pdf`, `*.xlsx` 등) 및 비밀 키는 절대 커밋하지 않습니다.
3. 수정 완료 후 반드시 `git add` → `git commit` → `git push origin main`으로 GitHub에 반영합니다.
4. Firebase Hosting 프로젝트는 `gimpo-woori-hamkke` (`https://gimpo-woori-hamkke.web.app`)입니다.
