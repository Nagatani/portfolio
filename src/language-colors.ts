// 作品で使っている言語の割合を表示するときの、言語ごとの色

type Project = { languages: { name: string }[] };

/**
 * 登録済みの色。言語名は GitHub の表記に合わせる。
 * 色覚の違いがあっても、一緒に使われやすい言語どうしを見分けやすい組み合わせにしている。
 */
export const registered: Record<string, string> = {
  TypeScript: "#257de0",
  Rust: "#00b894",
  JavaScript: "#f2a600",
  HTML: "#ec4647",
  CSS: "#008a17",
  Elixir: "#6a4ce2",
  Python: "#783c6b",
  Java: "#7a1aa4",
  Kotlin: "#a09520",
  Lean: "#d52ba1",
  PowerShell: "#b47af4",
  "C++": "#864f08",
  C: "#1b549b",
  Shell: "#986097",
  Ruby: "#a2041c",
  Dockerfile: "#3a40dc",
  Go: "#863c2e",
  PHP: "#8d197a",
  "C#": "#793089",
  Swift: "#2ea337",
  "Objective-C": "#a957f7",
  Dart: "#5a94e0",
  Svelte: "#8c048d",
  Vue: "#90235e",
  Astro: "#b757a3",
  MDX: "#6233ab",
  SCSS: "#bb79ab",
  Less: "#9d0e88",
  Elm: "#8d478b",
  Gleam: "#246e3f",
  Erlang: "#d7659c",
  MoonBit: "#902a8f",
  WebAssembly: "#f45707",
  Makefile: "#ff611d",
  CMake: "#76a329",
  PLpgSQL: "#f66375",
  Batchfile: "#609a5f",
  Assembly: "#cd54e7",
  Zig: "#bb6fcc",
  GLSL: "#a76798",
  GDScript: "#2c67fc",
  Scala: "#6d86ff",
  Clojure: "#8f87cf",
  Groovy: "#b62a12",
  R: "#dd69c5",
  Julia: "#587c18",
  "Jupyter Notebook": "#0b3ed2",
  TeX: "#1c53e7",
  MATLAB: "#fa5696",
  "Wolfram Language": "#8b832f",
  Haskell: "#017214",
  OCaml: "#498b1d",
  "F#": "#0a8fa8",
  Lua: "#51a015",
  "Vim script": "#3c91fd",
  Perl: "#805bfe",
  Nix: "#c38323",
  HCL: "#7f942c",
  Solidity: "#974a5a"
};

/** 登録していない言語に、先頭から順番に割り当てる色 */
export const fallback = ["#5922c9", "#4e5d04", "#9f259f", "#39a0c2", "#c53b73"];

/** 「その他」の色 */
export const OTHER = "#8a8a8a";

/**
 * 作品全体で使っている言語の色を決める。同じ言語は、どの作品でも同じ色になる。
 * 登録していない言語には、出てきた順に fallback の色を割り当てる。
 * 使い切ったら先頭に戻るが、同じ作品の中では同じ色を使わない
 */
export const languageColors = (projects: Project[]): Map<string, string> => {
  const colors = new Map([...Object.entries(registered), ["その他", OTHER] as const]);
  const names = projects.map(({ languages }) => languages.map(({ name }) => name));
  let next = 0;
  for (const name of names.flat()) {
    if (colors.has(name)) continue;
    const used = new Set(names.filter((list) => list.includes(name)).flat().map((other) => colors.get(other)));
    const order = fallback.map((_, index) => (next + index) % fallback.length);
    const index = order.find((candidate) => !used.has(fallback[candidate])) ?? order[0];
    colors.set(name, fallback[index]);
    // 飛ばした色は、次の言語で使う
    if (index === order[0]) next = (index + 1) % fallback.length;
  }
  return colors;
};
