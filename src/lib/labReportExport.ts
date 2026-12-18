import { ZoologySpecimen } from "@/data/insects";

/**
 * Captures the live WebGL 3D workbench canvas screenshot and opens a clean,
 * archival printable Zoology Lab Worksheet (ready for Save as PDF or classroom printing).
 */
export function exportPrintableLabSheet(specimen: ZoologySpecimen): void {
  if (typeof window === "undefined") return;

  const canvas = document.querySelector("canvas") as HTMLCanvasElement | null;
  let snapshotUrl = "";
  try {
    if (canvas) {
      snapshotUrl = canvas.toDataURL("image/png");
    }
  } catch {
    snapshotUrl = "";
  }

  const taxonomyRows = [
    ["Domain", specimen.taxonomy.domain],
    ["Kingdom", specimen.taxonomy.kingdom],
    ["Phylum", specimen.taxonomy.phylum],
    ["Class", specimen.taxonomy.class],
    ["Order", specimen.taxonomy.order],
    ["Family", specimen.taxonomy.family],
    ["Genus", specimen.taxonomy.genus],
    ["Species", specimen.taxonomy.species],
  ]
    .map(
      ([k, v]) =>
        `<tr><td style="padding:5px 10px;background:#f7f4ec;font-weight:600;color:#5e594d;width:110px;">${k}</td><td style="padding:5px 10px;${k === "Genus" || k === "Species" ? "font-style:italic;" : ""}">${v}</td></tr>`
    )
    .join("");

  const partsHtml = specimen.parts
    .map(
      (p, idx) => `
      <div style="border:1px solid #e3ddd0;border-radius:10px;padding:10px 12px;margin-bottom:8px;break-inside:avoid;">
        <div style="display:flex;justify-content:space-between;align-items:baseline;">
          <strong style="font-size:13px;color:#23211b;">${idx + 1}. ${p.name} <span style="font-weight:400;font-style:italic;color:#4a5a2b;">(${p.scientificTerm})</span></strong>
          <span style="font-size:10px;background:#eef4e4;color:#4a5a2b;padding:2px 7px;border-radius:99px;font-weight:700;">${p.region}</span>
        </div>
        <p style="margin:4px 0 0;font-size:11.5px;color:#4b473e;">${p.summary} ${p.physiologicalFunction}</p>
        <p style="margin:4px 0 0;font-size:11px;color:#8a4d16;background:#fdf3e7;padding:4px 8px;border-radius:6px;"><strong>Exam Note:</strong> ${p.examNotes}</p>
      </div>`
    )
    .join("");

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Zoology Bench Lab Report — ${specimen.commonName}</title>
  <style>
    body { font-family: Georgia, serif; background:#faf8f3; color:#23211b; max-width:860px; margin:24px auto; padding:0 24px 48px; }
    h1, h2, h3 { font-family: system-ui, -apple-system, sans-serif; }
    .header { display:flex; justify-content:space-between; align-items:flex-end; border-bottom:2px solid #4a5a2b; padding-bottom:12px; margin-bottom:18px; }
    .grid { display:grid; grid-template-columns:1.25fr 1fr; gap:18px; margin-bottom:20px; align-items:start; }
    .plate { border:1px solid #dfd8c8; border-radius:14px; overflow:hidden; background:#eae3d5; }
    .plate img { width:100%; display:block; }
    table { width:100%; border-collapse:collapse; border:1px solid #e3ddd0; font-family: system-ui, sans-serif; font-size:12px; background:#fff; }
    tr { border-bottom:1px solid #f0ece1; }
    .meta { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:10px; font-family: system-ui, sans-serif; font-size:11.5px; }
    .meta-box { background:#fff; border:1px solid #e3ddd0; border-radius:8px; padding:7px 9px; }
    @media print { body { background:#fff; margin:0; } .no-print { display:none; } }
  </style>
</head>
<body>
  <div class="no-print" style="margin-bottom:16px;text-align:right;">
    <button onclick="window.print()" style="background:#cc6822;color:#fff;border:none;padding:9px 18px;border-radius:10px;font-weight:700;cursor:pointer;font-family:system-ui;">Print / Save as PDF</button>
  </div>
  <div class="header">
    <div>
      <div style="font-family:monospace;font-size:11px;color:#4a5a2b;text-transform:uppercase;letter-spacing:1.2px;">Zoology Bench · Laboratory Specimen Sheet</div>
      <h1 style="margin:4px 0 2px;font-size:26px;">${specimen.commonName}</h1>
      <div style="font-style:italic;color:#5e594d;font-size:15px;">${specimen.scientificName}</div>
    </div>
    <div style="font-family:monospace;font-size:11px;color:#6e695c;text-align:right;">
      Phylum ${specimen.taxonomy.phylum}<br/>${specimen.averageLengthMm}
    </div>
  </div>

  <div class="grid">
    <div>
      ${snapshotUrl ? `<div class="plate"><img src="${snapshotUrl}" alt="${specimen.commonName} 3D view" /></div>` : ""}
      <div class="meta">
        <div class="meta-box"><strong>Circulation:</strong><br/>${specimen.circulatorySystem}</div>
        <div class="meta-box"><strong>Respiration:</strong><br/>${specimen.respiratorySystem}</div>
        <div class="meta-box"><strong>Skeleton:</strong><br/>${specimen.skeletonType}</div>
        <div class="meta-box"><strong>Symmetry / Dev:</strong><br/>${specimen.symmetry} · ${specimen.metamorphosis}</div>
      </div>
    </div>
    <div>
      <table>${taxonomyRows}</table>
      <div style="margin-top:12px;font-family:system-ui,sans-serif;font-size:11.5px;background:#fff;border:1px solid #e3ddd0;border-radius:10px;padding:10px;">
        <strong style="color:#4a5a2b;">Key Diagnostic Traits:</strong>
        <ul style="margin:6px 0 0;padding-left:16px;color:#4b473e;">
          ${specimen.diagnosticTraits.map((t) => `<li style="margin-bottom:4px;">${t}</li>`).join("")}
        </ul>
      </div>
    </div>
  </div>

  <h2 style="font-size:16px;margin:18px 0 10px;color:#23211b;">Anatomical Structures &amp; Exam Notes (${specimen.parts.length})</h2>
  <div style="font-family:system-ui,sans-serif;">${partsHtml}</div>
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const win = window.open(url, "_blank");
  if (!win) {
    // Fallback direct download if popups are blocked
    const a = document.createElement("a");
    a.href = url;
    a.download = `zoology-lab-${specimen.id}.html`;
    a.click();
  }
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
