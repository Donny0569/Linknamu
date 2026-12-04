# 링크나무

내 모든 링크를 한 페이지에 모아두고, 하나의 URL로 공유하는 서비스.

## 실행

```bash
npm install
cp .env.example .env.local   # MONGODB_URI에 MongoDB Atlas 연결 문자열 입력
npm run dev                  # http://localhost:3000
```

`MONGODB_URI`가 없어도 페이지는 뜨지만, 클릭 수는 저장·표시되지 않습니다.

## 내용 바꾸기

- 이름·소개·링크: `src/data/profile.ts`
- 프로필 사진: 사진을 `public/profile.jpg`로 넣고 `profile.image`에 `"/profile.jpg"` 지정

## 구조

- `src/app/page.tsx`: 메인 페이지
- `src/app/api/clicks/route.ts`: 클릭 수 기록 API (`POST { "id": "github" }`)
- `src/components/`: 프로필, 링크 카드 목록
- `src/lib/`: MongoDB 연결, 클릭 수 읽기/쓰기 (컬렉션 `clicks`, 문서 `{ _id: 링크 id, count }`)
