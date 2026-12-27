// 書籍の発売状況の表示

/** 日本時間での今日の日付（YYYY-MM-DD） */
export const today = (now = new Date()) =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" }).format(now);

/** 発売日が空の書籍は「執筆中」とする */
export const releaseLabel = (released: string, current = today()) => {
  if (!released) return "執筆中";
  return released > current ? "発売予定" : "発売";
};
