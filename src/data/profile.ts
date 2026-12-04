// 페이지에 표시할 프로필과 링크. 내용을 바꾸려면 이 파일만 고치면 됩니다.

export type Profile = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로(예: "/profile.jpg"). 없으면 이름 첫 글자를 표시합니다. */
  image?: string;
};

export type LinkItem = {
  /** 클릭 수를 저장할 때 쓰는 고유 키. 한 번 정하면 바꾸지 마세요. */
  id: string;
  title: string;
  url: string;
};

export const profile: Profile = {
  name: "강동현",
  bio: "세계 최강 바이브 코더",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/" },
  { id: "blog", title: "블로그", url: "https://velog.io/" },
  { id: "instagram", title: "Instagram", url: "https://instagram.com/" },
];
