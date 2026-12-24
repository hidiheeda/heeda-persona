import type { ReactNode } from "react";
import Image, { getImageProps, type StaticImageData } from "next/image";
import pointer from "@/assets/heeda/persona/saju/saju-pointer.webp";
import scene from "@/assets/heeda/persona/saju/saju-scene.webp";
import sceneDark from "@/assets/heeda/persona/saju/saju-scene-dark.webp";
import sceneWide from "@/assets/heeda/persona/saju/saju-scene-wide.webp";
import sceneWideDark from "@/assets/heeda/persona/saju/saju-scene-wide-dark.webp";
import { cn } from "@/lib/utils";

// 사주 화면의 배경 그림과, 그림 속 족자 자리에 올리는 내용(children)입니다. 다크모드에서는 밤 그림으로 바뀝니다.
// 넓은 화면(lg)에서는 그림(1288x652)이 상단 바 아래를 꽉 채웁니다. --u는 그림 1px이 화면에서 차지하는 길이이고,
// 족자와 지시봉은 그림 좌표에 --u를 곱해 놓으므로 창 크기가 바뀌어도 제자리를 지킵니다.
// 좁은 화면에서는 내용이 위에 오고, 그림은 아래에 깔립니다.
export function SajuScene({ children }: { children: ReactNode }) {
  return (
    <div className="lg:fixed lg:inset-x-0 lg:top-14 lg:bottom-0 lg:overflow-hidden lg:[container-type:size]">
      <div className="lg:absolute lg:top-[calc((100cqh-652*var(--u))*0.3)] lg:left-[calc((100cqw-1288*var(--u))*0.57)] lg:h-[calc(652*var(--u))] lg:w-[calc(1288*var(--u))] lg:[--u:max(calc(100cqw/1288),calc(100cqh/652))]">
        <SceneImage image={scene} wideImage={sceneWide} className="dark:hidden" />
        <SceneImage image={sceneDark} wideImage={sceneWideDark} className="hidden dark:block" />
        {/* 족자의 위쪽 끝을 상단 바 바로 아래에 맞춥니다. */}
        <div className="relative z-10 mx-auto w-full max-w-md px-3 pt-4 pb-[62vw] lg:absolute lg:top-[round(calc((652*var(--u)-100cqh)*0.3-4*var(--u)),1px)] lg:left-[round(calc(858*var(--u)-var(--w)/2),1px)] lg:mx-0 lg:w-(--w) lg:max-w-none lg:p-0 lg:[--w:round(max(calc(320*var(--u)),22rem),2px)]">
          {children}
        </div>
        {/* 작은 새가 든 지시봉입니다. 족자 위에 겹쳐 보이게 따로 올립니다. */}
        <Image
          src={pointer}
          alt=""
          className="pointer-events-none absolute top-[calc(163*var(--u))] left-[calc(963*var(--u))] z-20 hidden h-auto w-[calc(42*var(--u))] select-none lg:block"
        />
      </div>
    </div>
  );
}

// 화면 폭에 맞는 그림 한 장만 내려받습니다. 64rem은 Tailwind의 lg입니다.
function SceneImage({
  image,
  wideImage,
  className,
}: {
  image: StaticImageData;
  wideImage: StaticImageData;
  className: string;
}) {
  const { props } = getImageProps({ src: image, alt: "" });
  return (
    <picture className={cn("pointer-events-none select-none", className)}>
      <source media="(min-width: 64rem)" srcSet={wideImage.src} />
      <img
        {...props}
        alt=""
        className="fixed inset-x-0 bottom-0 z-0 h-auto w-full mask-t-from-80% lg:absolute lg:inset-0 lg:size-full lg:mask-none"
      />
    </picture>
  );
}
