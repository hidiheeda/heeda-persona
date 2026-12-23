import type { StaticImageData } from "next/image";
import saju from "@/assets/heeda/persona/saju/saju.svg";
import sajuDark from "@/assets/heeda/persona/saju/saju-dark.svg";
import personality from "@/assets/heeda/persona/personality/personality.svg";
import personalityDark from "@/assets/heeda/persona/personality/personality-dark.svg";
import tarot from "@/assets/heeda/persona/tarot/tarot.svg";
import tarotDark from "@/assets/heeda/persona/tarot/tarot-dark.svg";
import compatibility from "@/assets/heeda/persona/compatibility/compatibility.svg";
import compatibilityDark from "@/assets/heeda/persona/compatibility/compatibility-dark.svg";
import dream from "@/assets/heeda/persona/dream/dream.svg";
import dreamDark from "@/assets/heeda/persona/dream/dream-dark.svg";
import numerology from "@/assets/heeda/persona/numerology/numerology.svg";
import numerologyDark from "@/assets/heeda/persona/numerology/numerology-dark.svg";
import zodiac from "@/assets/heeda/persona/zodiac/zodiac.svg";
import zodiacDark from "@/assets/heeda/persona/zodiac/zodiac-dark.svg";
import career from "@/assets/heeda/persona/career/career.svg";
import careerDark from "@/assets/heeda/persona/career/career-dark.svg";
import selfDiscovery from "@/assets/heeda/persona/self-discovery/self-discovery.svg";
import selfDiscoveryDark from "@/assets/heeda/persona/self-discovery/self-discovery-dark.svg";

// 페르소나 페이지(/persona)와 페르소나 관리 페이지(/admin/persona)가 함께 쓰는 서비스 목록입니다.
// 페르소나의 9가지 일입니다. 작은 숲에서 팀원이 맡을 일로도 쓰고, 백엔드 forest_schema.py의 ForestTask와 같아야 합니다.
export type PersonaId =
  | "saju"
  | "personality"
  | "tarot"
  | "compatibility"
  | "dream"
  | "numerology"
  | "zodiac"
  | "career"
  | "self_discovery";

export type Persona = {
  id: PersonaId;
  title: string;
  description: string;
  // 비어 있으면 아직 화면이 없는 서비스라서 "준비 중"으로 표시합니다.
  href: string;
  image: StaticImageData;
  imageDark: StaticImageData;
};

export const PERSONAS: Persona[] = [
  { id: "saju", title: "사주팔자", description: "희다가 생년월일시로 네 기둥, 여덟 글자를 풀어 줘요.", href: "/saju", image: saju, imageDark: sajuDark },
  { id: "personality", title: "성격 유형 검사", description: "희디와 설문에 답하며 내 성격 유형을 알아봐요.", href: "", image: personality, imageDark: personalityDark },
  { id: "tarot", title: "AI 타로", description: "카드를 뽑으면 희다가 그림 속 상징을 읽어 줘요.", href: "", image: tarot, imageDark: tarotDark },
  { id: "compatibility", title: "AI 궁합", description: "두 사람의 유형을 맞대 보고 관계를 살펴봐요.", href: "", image: compatibility, imageDark: compatibilityDark },
  { id: "dream", title: "꿈 해몽", description: "간밤의 꿈을 이야기하면 희다가 풀어 줘요.", href: "", image: dream, imageDark: dreamDark },
  { id: "numerology", title: "수비학", description: "생년월일을 더해 나만의 숫자를 계산해요.", href: "", image: numerology, imageDark: numerologyDark },
  { id: "zodiac", title: "별자리 운세", description: "생일로 서양 별자리를 찾고 운세를 읽어요.", href: "", image: zodiac, imageDark: zodiacDark },
  { id: "career", title: "직업 유형 검사", description: "흥미와 관심사로 어울리는 일을 찾아봐요.", href: "", image: career, imageDark: careerDark },
  { id: "self_discovery", title: "AI 성격 탐색", description: "희다의 질문에 답하며 나를 들여다봐요.", href: "", image: selfDiscovery, imageDark: selfDiscoveryDark },
];
