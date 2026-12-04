"use client";

import { useState } from "react";
import type { LinkItem } from "@/data/profile";
import type { ClickCounts } from "@/lib/clicks";

type Props = {
  links: LinkItem[];
  /** 서버에서 읽은 클릭 수. 로딩 중이거나 DB가 없으면 undefined/null이고, 숫자를 숨깁니다. */
  initialCounts?: ClickCounts | null;
};

export default function LinkList({ links, initialCounts }: Props) {
  const [counts, setCounts] = useState(initialCounts);

  function recordClick(id: string) {
    // 새 탭으로 이동해도 요청이 끊기지 않도록 sendBeacon으로 보냅니다.
    const body = new Blob([JSON.stringify({ id })], { type: "application/json" });
    navigator.sendBeacon("/api/clicks", body);

    if (counts) {
      setCounts({ ...counts, [id]: (counts[id] ?? 0) + 1 });
    }
  }

  return (
    <ul className="flex w-full flex-col gap-3.5">
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => recordClick(link.id)}
            className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white px-5 py-4.5 font-semibold transition hover:-translate-y-0.5 hover:border-emerald-700 hover:shadow-lg hover:shadow-emerald-700/10 focus-visible:-translate-y-0.5 focus-visible:border-emerald-700 focus-visible:outline-none"
          >
            {/* 제목을 정확히 가운데 두기 위해 왼쪽에 같은 폭의 빈 칸을 둡니다. */}
            <span className="w-12 shrink-0" aria-hidden="true" />
            <span className="flex-1 text-center">{link.title}</span>
            <span className="w-12 shrink-0 text-right text-xs font-medium text-stone-500">
              {counts ? `${counts[link.id] ?? 0}회` : ""}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
