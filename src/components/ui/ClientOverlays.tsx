"use client";

import dynamic from "next/dynamic";

const CustomCursor = dynamic(() => import("@/components/ui/CustomCursor"), {
  ssr: false,
});
const NoiseBg = dynamic(() => import("@/components/ui/NoiseBg"), {
  ssr: false,
});

export default function ClientOverlays() {
  return (
    <>
      <NoiseBg />
      <CustomCursor />
    </>
  );
}
