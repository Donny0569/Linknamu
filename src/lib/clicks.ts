import { getDb } from "@/lib/mongodb";

type ClickDoc = { _id: string; count: number };

async function collection() {
  const db = await getDb();
  return db?.collection<ClickDoc>("clicks") ?? null;
}

export type ClickCounts = Record<string, number>;

/** 링크 id별 클릭 수. DB가 설정되지 않았으면 null. */
export async function getClickCounts(): Promise<ClickCounts | null> {
  const clicks = await collection();
  if (!clicks) return null;

  const docs = await clicks.find().toArray();
  return Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
}

/** 클릭 수를 1 올리고 새 값을 반환합니다. DB가 설정되지 않았으면 null. */
export async function incrementClick(linkId: string): Promise<number | null> {
  const clicks = await collection();
  if (!clicks) return null;

  const doc = await clicks.findOneAndUpdate(
    { _id: linkId },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  return doc?.count ?? null;
}
