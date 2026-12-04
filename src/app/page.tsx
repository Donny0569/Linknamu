import { Suspense } from "react";
import { links, profile } from "@/data/profile";
import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import LinkListWithCounts from "@/components/LinkListWithCounts";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-120 flex-col items-center px-5 pt-10 pb-8 sm:pt-14">
      <ProfileHeader profile={profile} />

      {/* 클릭 수를 읽는 동안에는 숫자 없이 링크부터 보여줍니다. */}
      <Suspense fallback={<LinkList links={links} />}>
        <LinkListWithCounts links={links} />
      </Suspense>

      <footer className="mt-12 text-sm text-stone-500">링크나무</footer>
    </main>
  );
}
