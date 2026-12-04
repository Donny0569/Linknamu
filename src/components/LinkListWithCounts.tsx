import { connection } from "next/server";
import type { LinkItem } from "@/data/profile";
import { getClickCounts } from "@/lib/clicks";
import LinkList from "@/components/LinkList";

// 요청마다 DB에서 최신 클릭 수를 읽습니다. 페이지에서 <Suspense>로 감싸서 사용합니다.
export default async function LinkListWithCounts({ links }: { links: LinkItem[] }) {
  // 빌드 시점에 미리 그려두지 않고, 항상 요청이 들어왔을 때 읽도록 합니다.
  await connection();

  let counts = null;
  try {
    counts = await getClickCounts();
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
  }
  return <LinkList links={links} initialCounts={counts} />;
}
