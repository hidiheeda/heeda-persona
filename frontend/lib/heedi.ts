// 희디의 색과 기분입니다. 순서는 assets/workspace/heedi-sheet.webp의 가로(색)·세로(기분) 순서이고,
// id는 백엔드 forest_schema.py의 HeediColor·HeediMood와 같아야 합니다.
export type HeediColor =
  | "white" | "ink" | "jade" | "indigo" | "crimson" | "gardenia" | "pine" | "violet" | "pink" | "mugwort";
export type HeediMood =
  | "calm" | "happy" | "focus" | "worry" | "sleepy" | "surprised" | "angry" | "sad" | "excited";

export const HEEDI_COLORS: { id: HeediColor; label: string }[] = [
  { id: "white", label: "백색" },
  { id: "ink", label: "먹색" },
  { id: "jade", label: "옥색" },
  { id: "indigo", label: "쪽빛" },
  { id: "crimson", label: "다홍" },
  { id: "gardenia", label: "치자" },
  { id: "pine", label: "송화" },
  { id: "violet", label: "보라" },
  { id: "pink", label: "도홍" },
  { id: "mugwort", label: "쑥색" },
];

export const HEEDI_MOODS: { id: HeediMood; label: string }[] = [
  { id: "calm", label: "평온" },
  { id: "happy", label: "기쁨" },
  { id: "focus", label: "집중" },
  { id: "worry", label: "고민" },
  { id: "sleepy", label: "졸림" },
  { id: "surprised", label: "놀람" },
  { id: "angry", label: "화남" },
  { id: "sad", label: "슬픔" },
  { id: "excited", label: "설렘" },
];

// 꾸미기 템을 칠할 색입니다. tone은 시트에서 희디 날개 색, light는 몸 색을 그대로 뽑았습니다.
export const HEEDI_TONES: Record<HeediColor, { tone: string; light: string }> = {
  white: { tone: "#1e1f1d", light: "#fbfaf6" },
  ink: { tone: "#cfc8b8", light: "#c8c8c8" },
  jade: { tone: "#2f6650", light: "#e0eee7" },
  indigo: { tone: "#2b3a55", light: "#d7dee7" },
  crimson: { tone: "#6b2e28", light: "#f4d9d6" },
  gardenia: { tone: "#7a5a20", light: "#f9eed6" },
  pine: { tone: "#6d6326", light: "#f7f5df" },
  violet: { tone: "#4b3d63", light: "#e7e1ee" },
  pink: { tone: "#7d4550", light: "#f9e7ea" },
  mugwort: { tone: "#445330", light: "#e4e9db" },
};

// 희디 꾸미기 템입니다. 부위마다 하나씩 달 수 있고, id는 백엔드 forest_schema.py의 HeediHat·HeediFace·HeediHand·HeediNeck과 같아야 합니다.
export type HeediHat = "cap" | "crown" | "ribbon";
export type HeediFace = "sunglasses" | "glasses";
export type HeediHand = "balloon" | "flower";
export type HeediNeck = "scarf" | "bowtie";
export type HeediItems = { hat: HeediHat | null; face: HeediFace | null; hand: HeediHand | null; neck: HeediNeck | null };
export type HeediItem = HeediHat | HeediFace | HeediHand | HeediNeck;

export const HEEDI_ITEM_SLOTS = [
  { slot: "hat", label: "머리", items: [{ id: "cap", label: "모자" }, { id: "crown", label: "왕관" }, { id: "ribbon", label: "리본" }] },
  { slot: "face", label: "얼굴", items: [{ id: "sunglasses", label: "선글라스" }, { id: "glasses", label: "동그란 안경" }] },
  { slot: "hand", label: "손", items: [{ id: "balloon", label: "풍선" }, { id: "flower", label: "꽃" }] },
  { slot: "neck", label: "목", items: [{ id: "scarf", label: "목도리" }, { id: "bowtie", label: "나비넥타이" }] },
] as const satisfies readonly { slot: keyof HeediItems; label: string; items: readonly { id: HeediItem; label: string }[] }[];

export function getColorLabel(color: HeediColor) {
  return HEEDI_COLORS.find(({ id }) => id === color)?.label ?? "";
}

export function getMoodLabel(mood: HeediMood) {
  return HEEDI_MOODS.find(({ id }) => id === mood)?.label ?? "";
}
