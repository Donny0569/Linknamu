import DarkModeToggle from "@/components/DarkModeToggle";
import Profile from "@/components/Profile";
import LinkList, { type LinkItem } from "@/components/LinkList";

// TODO: 추후 DB(MongoDB Atlas) 연동 후 실제 프로필/링크 데이터로 교체
const profile = {
  name: "강동현",
  bio: "풀 스택 개발자|요즘에는 AI 개발에 관심이 많아요.",
  imageUrl: "https://placehold.co/150x150/orange/white",
};

const links: LinkItem[] = [
  { id: "1", title: "블로그", url: "https://example.com/blog" },
  { id: "2", title: "GitHub", url: "https://github.com" },
  { id: "3", title: "Instagram", url: "https://instagram.com" },
];

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center bg-neutral-50 px-6 py-16 dark:bg-neutral-950">
      <DarkModeToggle />
      <div className="flex w-full max-w-md flex-col items-center gap-8">
        <Profile
          name={profile.name}
          bio={profile.bio}
          imageUrl={profile.imageUrl}
        />
        <LinkList links={links} />
      </div>
    </main>
  );
}
