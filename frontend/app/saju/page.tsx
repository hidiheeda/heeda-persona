import { SajuBirthForm } from "@/components/saju-birth-form";
import { SajuScene } from "@/components/saju-scene";

export default function SajuPage() {
  return (
    <main aria-label="사주 페이지" className="flex-1">
      <SajuScene>
        <SajuBirthForm />
      </SajuScene>
    </main>
  );
}
