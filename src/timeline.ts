// ブログ・作品・書籍を、1 本の年表にまとめる処理

export type TimelineKind = "writing" | "project" | "book";

export type TimelineEvent = {
  kind: TimelineKind;
  /** YYYY-MM-DD */
  date: string;
  label: string;
  title: string;
  url: string;
};

type Post = { title: string; url: string; date: string; source: string };
type Project = { name: string; url: string; created: string };
type Book = { title: string; released: string; links: { url: string }[] };

/** 日本時間での今日の日付（YYYY-MM-DD） */
export const today = (now = new Date()) =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" }).format(now);

/** 発売日が空の書籍は「執筆中」とする */
export const releaseLabel = (released: string, current = today()) => {
  if (!released) return "執筆中";
  return released > current ? "発売予定" : "発売";
};

/** 新しい順の年表を作る。発売日の決まっていない書籍は載せない */
export const buildTimeline = (
  portal: { posts: Post[]; projects: Project[] },
  books: Book[],
  current = today()
): TimelineEvent[] =>
  [
    ...books
      .filter(({ released }) => released)
      .map(({ title, released, links }) => ({
        kind: "book" as const,
        date: released,
        label: releaseLabel(released, current),
        title,
        url: links[0].url
      })),
    ...portal.projects.map(({ name, url, created }) => ({
      kind: "project" as const,
      date: created,
      label: "作りはじめ",
      title: name,
      url
    })),
    ...portal.posts.map(({ title, url, date, source }) => ({
      kind: "writing" as const,
      date,
      label: source,
      title,
      url
    }))
  ].sort((a, b) => b.date.localeCompare(a.date));

/** 年ごとにまとめる（並び順は保つ） */
export const groupByYear = (events: TimelineEvent[]) => {
  const years = new Map<string, TimelineEvent[]>();
  for (const event of events) {
    const year = event.date.slice(0, 4);
    years.set(year, [...(years.get(year) ?? []), event]);
  }
  return [...years].map(([year, items]) => ({ year, items }));
};
