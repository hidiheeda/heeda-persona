// 작은 숲 팀원의 역할 명찰입니다. 한 역할은 한 명만 맡고, 명찰을 고르면 매화숲에서 같은 이름의 작업실 주인이 됩니다.
// id는 백엔드 forest_schema.py의 ForestRole과 같아야 합니다.
export type ForestRole = "aa" | "dba" | "dev" | "fe";

export const FOREST_ROLES: { id: ForestRole; label: string }[] = [
  { id: "fe", label: "퍼블리셔" },
  { id: "dev", label: "디벨로퍼" },
  { id: "aa", label: "아키텍트" },
  { id: "dba", label: "데이터관리자" },
];

export function getRoleLabel(role: ForestRole) {
  return FOREST_ROLES.find(({ id }) => id === role)?.label ?? "";
}
