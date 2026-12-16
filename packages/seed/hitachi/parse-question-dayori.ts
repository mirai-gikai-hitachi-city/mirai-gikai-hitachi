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
  /** 字体の名前（pdfjs の fontName）。会派代表質問の面で、題と本文を分けるのに使う */
  font?: string;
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

/* ───────────────────────── 会派代表質問の面 ───────────────────────── */

export interface DayoriRepresentativePage {
  /** 紙面の会派名（空白なし。紙面の文字に無ければ空） */
  faction: string;
  /** 質問した議員（「質問は、〇〇 〇〇 議員が行いました。」などから。空白なし） */
  questioner: string;
  /** 面の頭の説明（「各会派３項目を選定し、質問と答弁を要約して掲載しています。」）。この面に無ければ空 */
  lead: string;
  /** 題（見出し）。紙面の順 */
  headings: string[];
  entries: DayoriQuestionEntry[];
  warnings: string[];
}

/** 会派代表質問の印（議員・市長・梶山副市長・教育長・〇〇部長 など） */
const REPRESENTATIVE_LABEL =
  /^(議員|[^\s、。]{0,4}(副市長|市長|教育長)|[^\s、。]{1,12}(部長|局長|室長|管理者|次長|課長|所長|理事|監))$/;
/** 縦書きの中の横組みの数字など（縦中横）。全角の数字1字は、縦書きの1字として並ぶので入れない */
const TATECHUYOKO = /^([0-9]{1,3}|[0-9０-９]{2,3}|[!?！？]{2})$/;

const compactText = (s: string) => s.replace(/[\s　]+/g, "");

/** 縦書きの1かたまりか（横に長いものは横組み） */
function isVerticalRun(r: PdfTextRun): boolean {
  const s = r.str.trim();
  if (s.length <= 1) return r.width <= r.size * 1.2 && r.height <= r.size * 1.2;
  return r.height > r.width * 1.2;
}

/** 横組みの行（同じ高さの字を左から）を作る */
function horizontalLines(runs: readonly PdfTextRun[]): string[] {
  const horizontal = runs
    .filter((r) => r.size >= 8 && r.size < 12 && r.str !== "" && !(r.height > r.width * 1.2))
    .sort((a, b) => b.y - a.y || a.x - b.x);
  const lines: { y: number; runs: PdfTextRun[] }[] = [];
  for (const r of horizontal) {
    const line = lines.find((l) => Math.abs(l.y - r.y) < 1.5);
    if (line) line.runs.push(r);
    else lines.push({ y: r.y, runs: [r] });
  }
  return lines.map((l) =>
    l.runs
      .sort((a, b) => a.x - b.x)
      .map((r) => r.str)
      .join("")
  );
}

interface PlacedRun {
  run: PdfTextRun;
  /** 列の位置（縦書きは x、横組みの数字は字の真ん中） */
  x: number;
  /** 列の中の高さ（縦書きは字の頭、横組みの数字は字の真ん中） */
  key: number;
  tier: number;
}

/** 段（上から）→ 列（右から）→ 列の中（上から）の順に並べ、列の番号を付ける */
function readingOrder(placed: PlacedRun[]): (PlacedRun & { column: number })[] {
  const out: (PlacedRun & { column: number })[] = [];
  let column = 0;
  const tiers = [...new Set(placed.map((p) => p.tier))].sort((a, b) => a - b);
  for (const tier of tiers) {
    const inTier = placed.filter((p) => p.tier === tier).sort((a, b) => b.x - a.x);
    const columns: PlacedRun[][] = [];
    for (const p of inTier) {
      const last = columns[columns.length - 1];
      if (last && last[0].x - p.x < 2.5) last.push(p);
      else columns.push([p]);
    }
    for (const c of columns) {
      column += 1;
      for (const p of c.sort((a, b) => b.key - a.key)) out.push({ ...p, column });
    }
  }
  return out;
}

/**
 * 議会だよりの「会派代表質問」の面（1会派1面）を読む（純粋関数）。会派代表質問の面でなければ null。
 *
 * 紙面は縦書きで、面の中が上下の段に分かれている。PDF の中の字の順は号によって読む順と違う（下の段が先に出てくる号がある）ので、
 * 字の位置から「段（上から）→ 列（右から）→ 列の中（上から）」の順に並べ直す。
 * - 段：列の頭がそろう高さ（3列以上が同じ高さから始まる）を段の頭とする
 * - 題（見出し）：本文と同じ大きさのことがあるので、字体で分ける（印の次の字の字体が本文。それ以外が題）。
 *   字体が分からないときは、本文より大きい字を題とする
 * - 縦書きの中の横組みの数字（「11」など）は、字の真ん中の位置で列と列の中の位置を決める
 * - 質問者・会派名・質問項目の一覧・会派の名簿（横組み）は本文に入れない
 */
export function parseDayoriRepresentativePage(runs: readonly PdfTextRun[]): DayoriRepresentativePage | null {
  const lines = horizontalLines(runs);
  let questioner = "";
  for (const line of lines) {
    const m = line.match(/質問は、(.+?)議員が行いました/) ?? line.match(/（質問者）(.+)$/);
    if (m) {
      questioner = compactText(m[1]);
      break;
    }
  }
  if (questioner === "") return null;
  const warnings: string[] = [];
  const lead = normalizeDayoriText(lines.find((l) => l.includes("各会派"))?.match(/各会派.*?掲載しています。/)?.[0] ?? "");
  const faction = runs
    .filter((r) => r.size >= 15 && r.size < 27 && compactText(r.str) !== "" && !"会派代表質問".includes(compactText(r.str)))
    .sort((a, b) => b.y - a.y || a.x - b.x)
    .map((r) => compactText(r.str))
    .join("");

  // 本文・題・印の候補（縦書き、9.5〜11.5pt）と、横組みの数字
  const vertical = runs.filter(
    (r) => r.size >= 9.5 && r.size < 11.5 && r.y > 30 && r.str.trim() !== "" && isVerticalRun(r) && !TATECHUYOKO.test(r.str.trim())
  );
  const numerals = runs.filter(
    (r) => r.size >= 7 && r.size < 11.5 && r.y > 30 && TATECHUYOKO.test(r.str.trim()) && r.width <= r.size * 2.2
  );
  const isLabelText = (r: PdfTextRun) => REPRESENTATIVE_LABEL.test(compactText(r.str));
  const below = (label: PdfTextRun) =>
    vertical
      .filter((r) => r !== label && sameColumn(r, label) && r.y < label.y)
      .sort((a, b) => b.y - a.y)[0];
  const labels = vertical.filter((r) => isLabelText(r) && below(r) !== undefined);
  if (labels.length === 0) {
    return { faction, questioner, lead, headings: [], entries: [], warnings: ["印（議員・市長など）がありません"] };
  }

  // 題と本文を分ける
  const labelSet = new Set(labels);
  const bodyFonts = new Set(labels.map((l) => below(l)?.font).filter((f): f is string => f !== undefined));
  const sizes = new Map<number, number>();
  for (const r of vertical) sizes.set(r.size, (sizes.get(r.size) ?? 0) + 1);
  const bodySize = [...sizes].sort((a, b) => b[1] - a[1])[0][0];
  const isHeadingRun = (r: PdfTextRun) =>
    !labelSet.has(r) && (r.font !== undefined && bodyFonts.size > 0 ? !bodyFonts.has(r.font) : r.size > bodySize + 0.4);

  // 段の頭：本文の列の頭がそろう高さ（3つ以上）。15pt 以内は1つにまとめる（字下げ・印の頭を含める）
  // （印のすぐ下の字や、列の途中の字（すぐ上に字・数字が続く字）は数えない。段と段のすき間は 13pt ほどある）
  const afterLabel = (r: PdfTextRun) => labels.some((l) => below(l) === r);
  const continues = (r: PdfTextRun) =>
    vertical.some((v) => v !== r && sameColumn(v, r) && v.y > r.y && v.y - v.height - r.y < 8) ||
    numerals.some((n) => Math.abs(n.x + n.width / 2 - r.x) < 3 && n.y >= r.y && n.y - r.y < 8);
  const counts = new Map<number, number>();
  for (const r of vertical) {
    if (isHeadingRun(r) || afterLabel(r) || continues(r)) continue;
    counts.set(Math.round(r.y), (counts.get(Math.round(r.y)) ?? 0) + 1);
  }
  const tops: number[] = [];
  for (const y of [...counts]
    .filter(([, n]) => n >= 3)
    .map(([y]) => y)
    .sort((a, b) => b - a)) {
    if (tops.length === 0 || tops[tops.length - 1] - y > 15) tops.push(y);
  }
  if (tops.length === 0) {
    return { faction, questioner, lead, headings: [], entries: [], warnings: ["段の頭が分かりません"] };
  }
  // かっこで始まる列は、字の頭が段の頭より 5pt ほど上に出る
  const TOP_SLACK = 7;
  const tierOf = (key: number) => {
    // 段の頭より下で、いちばん近い段（段は上から 0, 1, 2…）
    let tier = -1;
    tops.forEach((t, i) => {
      if (key <= t + TOP_SLACK) tier = i;
    });
    return tier;
  };
  const place = (run: PdfTextRun, x: number, key: number): PlacedRun => ({ run, x, key, tier: tierOf(key) });
  for (const r of vertical) {
    if (r.y > tops[0] + TOP_SLACK && r.y < tops[0] + 20) warnings.push(`段の頭より上にはみ出た字: ${compactText(r.str)}`);
  }
  const placed = vertical.filter((r) => r.y <= tops[0] + TOP_SLACK).map((r) => place(r, r.x, r.y));
  const kindOf = new Map<PdfTextRun, "heading" | "body">(
    placed.map((p) => [p.run, isHeadingRun(p.run) ? "heading" : "body"])
  );

  // 横組みの数字を、同じ列の字のところに入れる
  const verticalPlaced = [...placed];
  for (const n of numerals) {
    const cx = n.x + n.width / 2;
    const key = n.y + n.height / 2;
    // 本文の段より上（質問項目の一覧の番号など）は本文ではない
    if (key > tops[0] + TOP_SLACK) continue;
    const sameCol = verticalPlaced.filter((p) => Math.abs(p.x - cx) < 3);
    if (sameCol.length === 0) {
      warnings.push(`列の分からない横組みの数字: ${n.str.trim()}`);
      continue;
    }
    const distance = (p: PlacedRun) =>
      key > p.run.y ? key - p.run.y : key < p.run.y - p.run.height ? p.run.y - p.run.height - key : 0;
    const nearest = sameCol.sort((a, b) => distance(a) - distance(b))[0];
    if (distance(nearest) > n.size * 1.5) warnings.push(`離れた横組みの数字: ${n.str.trim()}`);
    const p = place(n, nearest.x, key);
    p.tier = nearest.tier;
    placed.push(p);
    kindOf.set(n, kindOf.get(nearest.run) ?? "body");
  }
  for (const p of placed) if (p.tier < 0) warnings.push(`段の分からない字: ${compactText(p.run.str)}`);

  const ordered = readingOrder(placed.filter((p) => p.tier >= 0));
  const body = ordered.filter((p) => kindOf.get(p.run) === "body");
  const headingRuns = ordered.filter((p) => kindOf.get(p.run) === "heading");

  // 題：同じ段で、いちばん近い右側の「議員」の印（問の頭）に付ける
  const questionLabels = body.filter((p) => labelSet.has(p.run) && compactText(p.run.str) === "議員");
  const headingParts = new Map<PlacedRun, string>();
  for (const h of headingRuns) {
    const owner = questionLabels.filter((l) => l.tier === h.tier && h.x > l.x).sort((a, b) => b.x - a.x)[0];
    if (!owner) {
      warnings.push(`どの問の題か分からない字: ${compactText(h.run.str)}`);
      continue;
    }
    headingParts.set(owner, (headingParts.get(owner) ?? "") + h.run.str);
  }
  const headings = questionLabels
    .filter((l) => headingParts.has(l))
    .map((l) => normalizeDayoriText(headingParts.get(l) ?? "").replace(/│/g, "―"));

  // 並びの確かめ：新しい列は段の頭（字下げ・印を含め 12pt 以内）から始まる
  body.forEach((p, i) => {
    const prev = body[i - 1];
    if (prev && prev.column === p.column) return;
    const top = tops[p.tier];
    if (Math.abs(top - p.key) <= 12) return;
    warnings.push(`並びが外れた字: ${compactText(p.run.str)}`);
  });

  const entries: DayoriQuestionEntry[] = [];
  body.forEach((p, i) => {
    const next = body[i + 1];
    const s = compactText(p.run.str);
    if (labelSet.has(p.run) && next !== undefined && next.column === p.column) {
      entries.push({ kind: s === "議員" ? "問" : "答", speaker: s, text: "" });
      return;
    }
    if (entries.length === 0) {
      warnings.push(`印より前の字: ${s}`);
      return;
    }
    entries[entries.length - 1].text += normalizeDayoriText(p.run.str);
  });
  for (const e of entries) {
    if (e.text === "") warnings.push(`${e.speaker}の本文がありません`);
    else if (!/[。」）]$/.test(e.text)) warnings.push(`${e.speaker}の本文が「。」で終わらない: …${e.text.slice(-20)}`);
  }
  return { faction, questioner, lead, headings, entries, warnings };
}
