"use client";

import dynamic from "next/dynamic";
import { Leaf } from "lucide-react";

const EntomologyScene = dynamic(() => import("./EntomologyScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[#eae3d5] text-[#5e594d]">
      <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#dfd8c9] bg-[#faf8f3] shadow-xs">
        <Leaf className="h-7 w-7 animate-pulse text-[#4a5a2b]" />
      </div>
      <div className="text-center">
        <p className="text-sm font-bold tracking-tight text-[#23211b]">
          Setting Up Zoology Bench
        </p>
        <p className="mt-0.5 text-xs text-[#6e695c]">
          Preparing sunlit wooden workbench &amp; 3D specimen…
        </p>
      </div>
    </div>
  ),
});

export function ViewportCanvas() {
  return <EntomologyScene />;
}
