"use client";

import { ArrowUpRight, BookOpen, Dna, GitBranch, Microscope } from "lucide-react";
import {
  ALL_SPECIMENS,
  getSpecimenById,
  PHYLA_COMPARISON,
  WILDLIFE_CASE_STUDIES,
} from "@/data/insects";
import { useEntomologyStore } from "@/store/useEntomologyStore";

export function PhylogenyExplorer() {
  const openSpecimenInLab = useEntomologyStore((s) => s.openSpecimenInLab);

  return (
    <div className="h-full w-full overflow-y-auto bg-[#faf8f3] p-5 text-[#23211b] lg:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-emerald-800">
              <GitBranch className="h-4 w-4" />
              <span className="font-mono text-xs font-bold tracking-widest uppercase">
                Kingdom Animalia · Evolutionary Body Plans
              </span>
            </div>
            <h2 className="mt-1 font-serif text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
              Comparative Zoology &amp; Phylogeny Matrix
            </h2>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-stone-600 sm:text-sm">
              Compare germ layers, symmetry, coelom architecture, skeletons,
              circulation, and nervous systems across the major animal
              phyla—then jump straight into any 3D natural specimen.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-3.5 py-2 font-mono text-xs font-semibold text-stone-700 shadow-2xs">
            <Dna className="h-4 w-4 text-emerald-700" />
            <span>{ALL_SPECIMENS.length} 3D Models · All 9 Animal Phyla</span>
          </div>
        </div>

        {/* Evolutionary Clade Cards */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            {
              step: "01",
              title: "True Tissues & Radiality",
              phylum: "Cnidaria",
              desc: "Diploblastic body plan, nerve net & stinging cnidocytes.",
              color: "#4f46e5",
              specimenId: "aurelia-aurita",
            },
            {
              step: "02",
              title: "Bilateral Protostomes",
              phylum: "Mollusca",
              desc: "Triploblastic coelom, mantle, radula & cephalopod brains.",
              color: "#be185d",
              specimenId: "octopus-vulgaris",
            },
            {
              step: "03",
              title: "Ecdysis & Jointed Flight",
              phylum: "Arthropoda",
              desc: "Chitinous armor, tagmosis, 10 insect orders & arachnids.",
              color: "#b45309",
              specimenId: "apis-mellifera",
            },
            {
              step: "04",
              title: "Deuterostome Hydraulics",
              phylum: "Echinodermata",
              desc: "Calcareous endoskeleton & pentaradial water vascular system.",
              color: "#be123c",
              specimenId: "asterias-rubens",
            },
            {
              step: "05",
              title: "Notochord & Vertebrata",
              phylum: "Chordata",
              desc: "Dorsal hollow nerve cord, jaws, tetrapod limbs & amniote eggs.",
              color: "#15803d",
              specimenId: "carcharodon-carcharias",
            },
          ].map((node) => (
            <button
              key={node.step}
              type="button"
              onClick={() => openSpecimenInLab(node.specimenId)}
              className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-4 text-left shadow-2xs transition hover:border-emerald-700 hover:shadow-md cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono text-xs font-bold"
                    style={{ color: node.color }}
                  >
                    CLADE {node.step}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-stone-400 transition group-hover:text-emerald-700" />
                </div>
                <h3 className="mt-1.5 font-serif text-base font-bold text-stone-900">
                  {node.phylum}
                </h3>
                <p className="text-[11px] font-semibold text-stone-700">
                  {node.title}
                </p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-stone-500">
                  {node.desc}
                </p>
              </div>
              <div className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-emerald-800">
                <Microscope className="h-3 w-3" />
                <span>Inspect 3D Model</span>
              </div>
            </button>
          ))}
        </div>

        {/* Comparative Zoology Table */}
        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-stone-200 bg-[#f3efe5] font-mono text-[10px] font-bold tracking-wider text-stone-600 uppercase">
                  <th className="px-4 py-3.5">No. &amp; Phylum</th>
                  <th className="px-4 py-3.5">Key Identifying Characteristics</th>
                  <th className="px-4 py-3.5">Symmetry &amp; Coelom</th>
                  <th className="px-4 py-3.5">Circulatory &amp; Respiratory</th>
                  <th className="px-4 py-3.5">Examples</th>
                  <th className="px-4 py-3.5 text-right">3D View</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {PHYLA_COMPARISON.map((row) => {
                  const specimen = row.featuredSpecimenId
                    ? getSpecimenById(row.featuredSpecimenId)
                    : null;
                  return (
                    <tr
                      key={row.phylum}
                      className="transition hover:bg-[#fbfaf6]"
                    >
                      <td className="px-4 py-3.5 align-top">
                        <div className="flex items-center gap-2">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#4a5a2b] font-mono text-[10px] font-bold text-white">
                            {row.no}
                          </span>
                          <span className="font-serif text-sm font-bold text-stone-900">
                            {row.phylum}
                          </span>
                        </div>
                        <span className="mt-1 inline-block rounded bg-[#eef4e4] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#4a5a2b]">
                          {row.gradeOfOrganization}
                        </span>
                      </td>
                      <td className="max-w-xs px-4 py-3.5 align-top leading-relaxed text-stone-700">
                        {row.keyIdentifyingCharacteristics}
                      </td>
                      <td className="px-4 py-3.5 align-top">
                        <div className="font-semibold text-[#4a5a2b]">
                          {row.symmetry}
                        </div>
                        <div className="mt-0.5 text-[11px] text-stone-500">
                          {row.coelom}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 align-top">
                        <div className="text-stone-800">{row.circulatory}</div>
                        <div className="mt-0.5 text-[11px] text-teal-800">
                          {row.respiratory}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 align-top font-serif text-xs italic text-stone-600">
                        {row.commonExamples}
                      </td>
                      <td className="px-4 py-3.5 text-right align-top">
                        {specimen ? (
                          <button
                            type="button"
                            onClick={() => openSpecimenInLab(specimen.id)}
                            className="inline-flex items-center gap-1 rounded-xl bg-[#4a5a2b] px-2.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[#3b4922] cursor-pointer"
                          >
                            <span>{specimen.commonName.split(" ")[0]}</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </button>
                        ) : (
                          <span className="text-[10px] text-stone-400">
                            Reference
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Applied Wildlife Physiology & Conservation Case Studies */}
        <div className="space-y-4 pt-2">
          <div>
            <div className="flex items-center gap-2 text-amber-800">
              <BookOpen className="h-4 w-4" />
              <span className="font-mono text-xs font-bold tracking-widest uppercase">
                Field Research &amp; Applied Wildlife Physiology
              </span>
            </div>
            <h3 className="mt-1 font-serif text-xl font-bold text-stone-900 sm:text-2xl">
              Zoological Case Studies &amp; Dissection Highlights
            </h3>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {WILDLIFE_CASE_STUDIES.map((study) => (
              <div
                key={study.id}
                className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800 uppercase">
                      {study.discipline}
                    </span>
                    <span className="font-serif text-xs italic text-stone-500">
                      {study.scientificName}
                    </span>
                  </div>
                  <h4 className="mt-2 font-serif text-base font-bold text-stone-900">
                    {study.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
                    {study.summary}
                  </p>
                  <ul className="mt-3 space-y-1.5 border-t border-stone-100 pt-3">
                    {study.keyFindings.map((finding, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-[11px] leading-relaxed text-stone-700"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                        <span>{finding}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 pt-2">
                  <button
                    type="button"
                    onClick={() => openSpecimenInLab(study.linkedSpecimenId)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#cc6822] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#b55a1a] cursor-pointer"
                  >
                    <Microscope className="h-3.5 w-3.5" />
                    <span>Inspect {study.species} in 3D</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
