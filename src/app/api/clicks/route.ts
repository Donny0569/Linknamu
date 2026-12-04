import { links } from "@/data/profile";
import { incrementClick } from "@/lib/clicks";

const linkIds = new Set(links.map((link) => link.id));

// POST /api/clicks  body: { "id": "github" }
export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return Response.json({ error: "잘못된 요청 본문입니다." }, { status: 400 });
  }

  if (typeof id !== "string" || !linkIds.has(id)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const count = await incrementClick(id);
    if (count === null) {
      return Response.json(
        { error: "MONGODB_URI가 설정되지 않았습니다." },
        { status: 503 },
      );
    }
    return Response.json({ id, count });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return Response.json({ error: "클릭 수 저장에 실패했습니다." }, { status: 500 });
  }
}
