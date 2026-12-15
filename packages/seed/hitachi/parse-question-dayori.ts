/**
 * 日立市議会だよりの「一般質問」のページ（議員ごとに約半ページ）を、PDF の文字から読む（純粋関数）。
 *
 * 紙面は縦書き。PDF の文字は、紙面を読む順（列を右から左、段を上から下）に並んで入っているので、その順のまま使う。
 * 1人分のまとまりは、右端の「〇〇 〇〇 議員」（大きい字）の位置で上下に分ける。
 * - 見出し（題）：右上の枠の中の字。「│」は縦書きのダッシュなので「―」にする
 * - 本文：「議員」の印のあとが質問（問）、「〇〇部長」などの印のあとが答弁（答）。印は列の頭に本文と同じ列で入っている
 * - 「その他の質問」の「●」の行は、ほかの題（通告の題と同じ）なので、別に持つ
 */

/** PDF の文字の1かたまり（pdfjs の getTextContent の1つ分） */
export interface PdfTextRun {
  str: string;
  /** 字の大きさ（transform[0]） */
  size: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface DayoriQuestionEntry {
  kind: "問" | "答";
  /** 紙面の印（議員、産業経済部長 など） */
  speaker: string;
  text: string;
}

export interface DayoriQuestionBlock {
  /** 紙面の議員名（空白なし） */
  name: string;
  /** 見出し（題） */
  heading: string;
  entries: DayoriQuestionEntry[];
  /** 「その他の質問」 */
  otherQuestions: string[];
  /** 読み取りで気をつけるところ（横組みの数字など） */
  warnings: string[];
}

/** 縦書き用の字を、ふつうの字にする */
const VERTICAL_FORMS: Record<string, string> = {
  "︵": "（",
  "︶": "）",
  "﹁": "「",
  "﹂": "」",
  "﹃": "『",
  "﹄": "』",
  "︹": "〔",
  "︺": "〕",
  "︻": "【",
  "︼": "】",
  "︽": "《",
  "︾": "》",
  "︿": "〈",
  "﹀": "〉",
  "︙": "…",
  "︰": "：",
};

export function normalizeDayoriText(text: string): string {
  return [...text]
    .map((ch) => VERTICAL_FORMS[ch] ?? ch)
    .join("")
    .replace(/ +/g, "");
}

/** 答弁した人の印（市長・教育長・〇〇部長 など）か */
const ANSWERER_LABEL = /^(市長|副市長|教育長|[^\s、。]{1,12}(部長|局長|室長|管理者|次長|課長|所長|理事|監))$/;

function sameColumn(a: PdfTextRun, b: PdfTextRun): boolean {
  return Math.abs(a.x - b.x) < 1.5;
}

/** ページの文字から、議員ごとのまとまりを読む。一般質問のページでなければ空 */
export function parseDayoriQuestionPage(runs: readonly PdfTextRun[]): DayoriQuestionBlock[] {
  const anchors = runs
    .filter((r) => r.str === "議員" && r.size >= 13 && r.size < 16)
    .map((anchor) => {
      const nameRuns = runs
        .filter((r) => r.size >= 13 && r.size < 16 && sameColumn(r, anchor) && r.y > anchor.y && r.y - anchor.y < 120)
        .sort((a, b) => b.y - a.y);
      const top = nameRuns.length > 0 ? nameRuns[0].y : anchor.y;
      return { anchor, name: nameRuns.map((r) => r.str.replace(/[\s　]+/g, "")).join(""), top };
    })
    .filter((a) => a.name !== "")
    .sort((a, b) => b.top - a.top);

  return anchors.map((a, i) => {
    const upper = a.top + 25;
    // 半ページ分の枠より下（ほかの記事）は入れない
    const lower = Math.max(i + 1 < anchors.length ? anchors[i + 1].top + 15 : 0, a.top - 345);
    const warnings: string[] = [];
    const inBlock = runs.filter(
      (r) =>
        r.y <= upper &&
        r.y > lower &&
        r.y > 30 &&
        r.size >= 7.5 &&
        r.size < 13 &&
        r.str.trim() !== "" &&
        r.str !== "（録画配信）" &&
        !(sameColumn(r, a.anchor) && /^（.*）$/.test(r.str.trim()))
    );
    const firstLabel = inBlock.find((r) => r.str.replace(/\s/g, "") === "議員");
    if (!firstLabel) {
      return { name: a.name, heading: "", entries: [], otherQuestions: [], warnings: ["「議員」の印がありません"] };
    }
    // 見出し：最初の「議員」の印より右で、同じ高さより上の字
    const isHeading = (r: PdfTextRun) => r.x > firstLabel.x + 10 && r.y >= firstLabel.y - 80;
    const heading = normalizeDayoriText(
      inBlock
        .filter(isHeading)
        .map((r) => r.str)
        .join("")
    ).replace(/│/g, "―");
    // 横組みの長い字（写真の説明など）は本文に入れない
    const isCaption = (r: PdfTextRun) => r.width > r.size * 3 && r.height < r.size * 1.5;
    for (const r of inBlock) {
      if (!isHeading(r) && isCaption(r)) warnings.push(`横組みの字を外した: ${r.str.trim()}`);
    }
    const rest = inBlock.filter((r) => !isHeading(r) && !isCaption(r) && r.str.trim() !== "その他の質問");
    const bulletStart = rest.findIndex((r) => r.str.trim().startsWith("●"));
    const body = bulletStart >= 0 ? rest.slice(0, bulletStart) : rest;
    const bullets = bulletStart >= 0 ? rest.slice(bulletStart) : [];

    const otherQuestions: string[] = [];
    for (const r of bullets) {
      const s = normalizeDayoriText(r.str.trim());
      if (s.startsWith("●")) otherQuestions.push(s.slice(1));
      else if (otherQuestions.length > 0) otherQuestions[otherQuestions.length - 1] += s;
    }

    // 列の頭の高さ（3回以上出てくる高さ）。新しい列が、そのどれでもない高さから始まるときは、
    // 本文以外の字（見出しのかけら、縦組みの写真の説明など）が混ざったおそれがあるので知らせる
    const topCounts = new Map<number, number>();
    for (const r of body) topCounts.set(Math.round(r.y), (topCounts.get(Math.round(r.y)) ?? 0) + 1);
    const tops = [...topCounts].filter(([, n]) => n >= 3).map(([y]) => y);
    body.forEach((r, index) => {
      const prev = body[index - 1];
      if (prev && sameColumn(prev, r) && r.y < prev.y) return;
      if (prev && Math.abs(prev.x - r.x) < 9 && r.y < prev.y) return; // 縦中横の数字の前後
      if (tops.some((y) => Math.abs(y - r.y) <= 12)) return;
      warnings.push(`並びが外れた字: ${r.str.trim()}`);
    });

    const entries: DayoriQuestionEntry[] = [];
    body.forEach((r, index) => {
      const next = body[index + 1];
      const s = r.str.replace(/\s/g, "");
      const isLabel =
        next !== undefined && sameColumn(r, next) && next.y < r.y && (s === "議員" || ANSWERER_LABEL.test(s));
      if (isLabel) {
        entries.push({ kind: s === "議員" ? "問" : "答", speaker: s, text: "" });
        return;
      }
      if (entries.length === 0) {
        warnings.push(`印より前の字: ${s}`);
        return;
      }
      // 列の幅より細いもの（横組みの数字など）は、並びを画像で確かめる
      if (r.width < r.size * 0.95 && r.height < r.size * 1.5 && r.str.length > 1) {
        warnings.push(`横組みの字: ${s}`);
      }
      entries[entries.length - 1].text += normalizeDayoriText(r.str);
    });
    for (const e of entries) {
      if (e.text === "") warnings.push(`${e.speaker}の本文がありません`);
      else if (!/[。」）]$/.test(e.text) && !e.text.includes("※【")) warnings.push(`${e.speaker}の本文が「。」で終わらない: …${e.text.slice(-20)}`);
      // 言葉の説明（※【…】）は問と答ではないので、本文から外す
      const note = e.text.indexOf("※【");
      if (note >= 0) {
        warnings.push(`言葉の説明を外した: ${e.text.slice(note)}`);
        e.text = e.text.slice(0, note);
      }
    }
    return { name: a.name, heading, entries, otherQuestions, warnings };
  });
}
