import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { HeediColor } from "@/lib/heedi";

type AuthState = {
  loggedIn: boolean;
  userEmail: string | null;
  isAdmin: boolean;
  // 백엔드에 로그인 상태를 물어봤는지 나타냅니다.
  checked: boolean;
  login: (email: string, isAdmin: boolean) => void;
  logout: () => void;
  setChecked: () => void;
};

// 로그인 상태는 백엔드 승인 응답을 받은 뒤에만 켭니다. 새로고침하면 백엔드에 다시 확인합니다.
export const useAuthStore = create<AuthState>()((set) => ({
  loggedIn: false,
  userEmail: null,
  isAdmin: false,
  checked: false,
  login: (email, isAdmin) => set({ loggedIn: true, userEmail: email, isAdmin }),
  logout: () => set({ loggedIn: false, userEmail: null, isAdmin: false }),
  setChecked: () => set({ checked: true }),
}));

type TitanicState = {
  hasPreprocessResult: boolean;
  setHasPreprocessResult: (hasPreprocessResult: boolean) => void;
};

// 전처리 결과가 화면에 있는지 목차에 알려 줍니다.
export const useTitanicStore = create<TitanicState>()((set) => ({
  hasPreprocessResult: false,
  setHasPreprocessResult: (hasPreprocessResult) => set({ hasPreprocessResult }),
}));

type BookmarkState = {
  bookmarked: boolean;
  toggle: () => void;
};

export const useBookmarkStore = create<BookmarkState>()(
  persist(
    (set) => ({
      bookmarked: false,
      toggle: () => set((state) => ({ bookmarked: !state.bookmarked })),
    }),
    { name: "heeda_admin_bookmarked" },
  ),
);

// 희디가 관리자로 앉는 방과, 맡은 방이 없는 희디가 노는 마당 자리입니다.
export type ManagedRoomId = "reception" | "mailbox" | "saju" | "seoul" | "epub";
export type YardId = "yard_bridge" | "yard_path" | "yard_hall" | "yard_pavilion" | "yard_deck";
export type SeatId = ManagedRoomId | YardId;
export type Point = { x: number; y: number };

type WorkspaceState = {
  seats: Record<SeatId, HeediColor>;
  // 마당에서 직접 옮긴 희디의 자리입니다.
  yardSpots: Partial<Record<YardId, Point>>;
  swapSeats: (from: SeatId, to: SeatId) => void;
  moveInYard: (yard: YardId, spot: Point) => void;
};

// 관리자 워크스페이스의 희디 자리입니다. 화면 꾸미기라서 북마크처럼 이 브라우저에만 저장합니다.
export const useWorkspaceStore = create<WorkspaceState>()(
  persist(
    (set) => ({
      seats: {
        reception: "gardenia",
        mailbox: "crimson",
        saju: "indigo",
        seoul: "violet",
        epub: "mugwort",
        yard_bridge: "pink",
        yard_path: "pine",
        yard_hall: "white",
        yard_pavilion: "jade",
        yard_deck: "ink",
      },
      yardSpots: {},
      swapSeats: (from, to) =>
        set(({ seats }) => ({ seats: { ...seats, [from]: seats[to], [to]: seats[from] } })),
      moveInYard: (yard, spot) => set(({ yardSpots }) => ({ yardSpots: { ...yardSpots, [yard]: spot } })),
    }),
    { name: "heeda_admin_workspace" },
  ),
);
