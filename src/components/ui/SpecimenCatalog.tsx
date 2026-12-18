"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from "lucide-react";
import {
  ALL_SPECIMENS,
  SPECIMEN_CATEGORIES,
  SpecimenCategory,
  ZoologySpecimen,
} from "@/data/insects";
import { useEntomologyStore } from "@/store/useEntomologyStore";
import {
  getCategoryLabel,
  getSpecimenName,
  SPECIMEN_NAMES_BN,
  UI_TEXT,
} from "@/lib/i18n";
import { SpecimenThumbnail } from "./SpecimenThumbnail";

function getPastelBg(specimen: ZoologySpecimen): string {
  const cls = specimen.taxonomy.class;
  if (specimen.category === "Cellular") return "#e1f0f7";
  if (cls === "Aves") return "#fbedda";
  if (cls === "Mammalia" || cls === "Amphibia" || cls === "Reptilia") {
    return "#e4f0dc";
  }
  if (cls === "Chondrichthyes" || cls.includes("Actinopterygii")) {
    return "#dfeff4";
  }
  if (specimen.category === "Invertebrates") return "#f7e5ee";
  const order = specimen.taxonomy.order;
  if (order === "Lepidoptera") return "#fce9dc";
  if (order === "Hymenoptera") return "#fbf0d4";
  if (order === "Odonata") return "#dff1f5";
  if (order === "Orthoptera" || order === "Mantodea") return "#e5f0db";
  if (order === "Hemiptera") return "#fbe4e4";
  return "#efe8f7";
}

export function SpecimenCatalog() {
  const language = useEntomologyStore((s) => s.language);
  const selectedInsectId = useEntomologyStore((s) => s.selectedInsectId);
  const selectInsect = useEntomologyStore((s) => s.selectInsect);
  const t = UI_TEXT[language];

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    SpecimenCategory | "All"
  >("All");
  const scrollRef = useRef<HTMLDivElement>(null);
  const activeCardRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    activeCardRef.current?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [selectedInsectId]);

  const filteredSpecimens = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_SPECIMENS.filter((item) => {
      if (selectedCategory !== "All" && item.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const bnName = (SPECIMEN_NAMES_BN[item.id] ?? "").toLowerCase();
      return (
        item.commonName.toLowerCase().includes(q) ||
        bnName.includes(q) ||
        item.scientificName.toLowerCase().includes(q) ||
        item.taxonomy.phylum.toLowerCase().includes(q) ||
        item.taxonomy.class.toLowerCase().includes(q) ||
        item.taxonomy.order.toLowerCase().includes(q)
      );
    });
  }, [query, selectedCategory]);

  const scrollByAmount = (delta: number) => {
    scrollRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <div className="flex flex-col gap-2">
      {/* Compact Inline Filter Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
        <div className="flex flex-wrap items-center gap-1">
          {(["All", ...SPECIMEN_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            const count =
              cat === "All"
                ? ALL_SPECIMENS.length
                : ALL_SPECIMENS.filter((s) => s.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition cursor-pointer ${
                  active
                    ? "bg-[#4a5a2b] text-white shadow-2xs"
                    : "bg-white/80 text-[#5e594d] hover:bg-white hover:text-[#23211b]"
                }`}
              >
                {getCategoryLabel(cat, language)}{" "}
                <span className="font-mono text-[10px] opacity-75">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Compact Search Pill */}
        <div className="relative w-44 sm:w-52">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3 w-3 -translate-y-1/2 text-[#8c8678]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder(ALL_SPECIMENS.length)}
            className="w-full rounded-full border border-[#e3ddd0] bg-white/90 py-1 pr-6 pl-7 text-[11px] text-[#23211b] placeholder-[#9a9486] outline-none transition focus:border-[#4a5a2b]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2 -translate-y-1/2 text-[#8c8678] hover:text-[#23211b] cursor-pointer"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      {/* Horizontal Carousel Cards (Matching the Potting Bench Bottom Bar) */}
      <div className="relative flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => scrollByAmount(-320)}
          aria-label="Scroll specimens left"
          className="archival-card hidden h-10 w-8 shrink-0 items-center justify-center rounded-xl text-[#5a5448] transition hover:border-[#cfc6b4] hover:bg-white hover:text-[#211e18] cursor-pointer sm:flex"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div
          ref={scrollRef}
          className="carousel-fade flex flex-1 gap-2.5 overflow-x-auto px-2 pb-1 scroll-smooth"
        >
          {filteredSpecimens.length === 0 ? (
            <div className="flex w-full items-center justify-center rounded-2xl border border-dashed border-[#d8d1c2] bg-[#faf8f3] py-4 text-xs text-[#6e695c]">
              {t.noResults}
            </div>
          ) : (
            filteredSpecimens.map((specimen) => {
              const globalIdx =
                ALL_SPECIMENS.findIndex((s) => s.id === specimen.id) + 1;
              const numLabel = String(globalIdx).padStart(2, "0");
              const isSelected = specimen.id === selectedInsectId;
              const tileBg = getPastelBg(specimen);

              return (
                <button
                  key={specimen.id}
                  ref={isSelected ? activeCardRef : undefined}
                  type="button"
                  onClick={() => selectInsect(specimen.id)}
                  className={`group relative flex w-[230px] shrink-0 items-center gap-3 rounded-2xl border p-2.5 text-left transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? "border-[#39491f] bg-gradient-to-br from-[#4a5c2a] to-[#39481f] text-white shadow-[0_8px_20px_-8px_rgba(48,62,24,0.55)]"
                      : "archival-card text-[#211e18] hover:-translate-y-0.5 hover:border-[#cbc2af] hover:bg-white"
                  }`}
                >
                  {/* Soft Pastel Square Custom Illustrated Specimen Tile */}
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-2xs ring-1 ring-black/5"
                    style={{
                      backgroundColor: isSelected ? "#f6f3ea" : tileBg,
                    }}
                  >
                    <SpecimenThumbnail specimenId={specimen.id} />
                  </div>

                  {/* Card Text */}
                  <div className="min-w-0 flex-1 pr-4">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`font-mono text-[10px] font-bold ${
                          isSelected ? "text-[#d5e0be]" : "text-[#8c8575]"
                        }`}
                      >
                        {numLabel}
                      </span>
                      <span
                        className={`truncate text-[10px] font-medium ${
                          isSelected ? "text-[#d5e0be]" : "text-[#7a7364]"
                        }`}
                      >
                        {specimen.category === "Insects"
                          ? specimen.taxonomy.order
                          : specimen.taxonomy.class}
                      </span>
                    </div>
                    <h3 className="truncate text-[13px] font-semibold leading-snug tracking-tight">
                      {getSpecimenName(specimen, language)}
                    </h3>
                    <p
                      className={`truncate font-serif text-[11px] italic ${
                        isSelected ? "text-[#e5ebd7]" : "text-[#746e60]"
                      }`}
                    >
                      {specimen.scientificName} · {specimen.parts.length} parts
                    </p>
                  </div>

                  {/* Active Olive/White Check Circle */}
                  <span
                    className={`absolute top-2.5 right-2.5 flex h-4 w-4 items-center justify-center rounded-full transition ${
                      isSelected
                        ? "bg-white text-[#3d4f20]"
                        : "border border-[#d8d0c0] bg-white/90 text-transparent group-hover:border-[#415225]/50"
                    }`}
                  >
                    <Check className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                </button>
              );
            })
          )}
        </div>

        <button
          type="button"
          onClick={() => scrollByAmount(320)}
          aria-label="Scroll specimens right"
          className="archival-card flex h-10 w-8 shrink-0 items-center justify-center rounded-xl text-[#5a5448] transition hover:border-[#cfc6b4] hover:bg-white hover:text-[#211e18] cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
