"use client";

interface SpecimenThumbnailProps {
  specimenId: string;
}

/**
 * Handcrafted full-color miniature natural-history SVG illustrations for all 22 species,
 * matching the charming botanical card icons of the Potting Bench aesthetic.
 */
export function SpecimenThumbnail({ specimenId }: SpecimenThumbnailProps) {
  switch (specimenId) {
    case "apis-mellifera":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <ellipse cx="14" cy="14" rx="7" ry="4" transform="rotate(-25 14 14)" fill="#ffffff" fillOpacity="0.82" stroke="#b59457" strokeWidth="1" />
          <ellipse cx="26" cy="14" rx="7" ry="4" transform="rotate(25 26 14)" fill="#ffffff" fillOpacity="0.82" stroke="#b59457" strokeWidth="1" />
          <ellipse cx="20" cy="24" rx="7" ry="9" fill="#e59a1e" />
          <rect x="13.5" y="20" width="13" height="2.6" rx="1" fill="#2b1e14" />
          <rect x="14" y="25" width="12" height="2.6" rx="1" fill="#2b1e14" />
          <circle cx="20" cy="14" r="4.5" fill="#2b1e14" />
          <path d="M18 10 Q15 6 12 7 M22 10 Q25 6 28 7" stroke="#2b1e14" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case "danaus-plexippus":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <path d="M20 19 C14 9 5 9 6 18 C7 23 14 23 20 21 Z" fill="#ec6f1e" stroke="#1e1a18" strokeWidth="1.8" />
          <path d="M20 19 C26 9 35 9 34 18 C33 23 26 23 20 21 Z" fill="#ec6f1e" stroke="#1e1a18" strokeWidth="1.8" />
          <path d="M20 21 C14 23 8 27 11 32 C14 35 19 30 20 24 Z" fill="#f3862f" stroke="#1e1a18" strokeWidth="1.6" />
          <path d="M20 21 C26 23 32 27 29 32 C26 35 21 30 20 24 Z" fill="#f3862f" stroke="#1e1a18" strokeWidth="1.6" />
          <rect x="19" y="13" width="2" height="14" rx="1" fill="#1e1a18" />
          <circle cx="8" cy="15" r="0.9" fill="#fff" />
          <circle cx="32" cy="15" r="0.9" fill="#fff" />
        </svg>
      );

    case "oryctes-nasicornis":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <path d="M20 13 C20 6 24 5 26 7" stroke="#421c0c" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <ellipse cx="20" cy="24" rx="8.5" ry="10.5" fill="#6d2d12" />
          <line x1="20" y1="18" x2="20" y2="34" stroke="#3a1608" strokeWidth="1.3" />
          <ellipse cx="20" cy="15" rx="6.5" ry="4.5" fill="#4f200c" />
          <path d="M12 20 L7 18 M11 25 L6 26 M12 30 L8 33 M28 20 L33 18 M29 25 L34 26 M28 30 L32 33" stroke="#3a1608" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "pachydiplax-longipennis":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <ellipse cx="11" cy="16" rx="9" ry="2.4" transform="rotate(-8 11 16)" fill="#e3f3fa" stroke="#3b6e87" strokeWidth="1" />
          <ellipse cx="29" cy="16" rx="9" ry="2.4" transform="rotate(8 29 16)" fill="#e3f3fa" stroke="#3b6e87" strokeWidth="1" />
          <ellipse cx="12" cy="21" rx="8" ry="2.2" transform="rotate(8 12 21)" fill="#e3f3fa" stroke="#3b6e87" strokeWidth="1" />
          <ellipse cx="28" cy="21" rx="8" ry="2.2" transform="rotate(-8 28 21)" fill="#e3f3fa" stroke="#3b6e87" strokeWidth="1" />
          <rect x="18.3" y="18" width="3.4" height="17" rx="1.7" fill="#4f93bd" />
          <circle cx="20" cy="14" r="3.4" fill="#1e6b63" />
        </svg>
      );

    case "locusta-migratoria":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <ellipse cx="21" cy="22" rx="11" ry="4.5" fill="#6b8e30" />
          <path d="M18 20 L26 11 L33 27" stroke="#4f6d20" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="11" cy="19" r="3.6" fill="#5e7f28" />
          <circle cx="10" cy="18" r="1.2" fill="#7c3d1e" />
          <path d="M9 16 Q6 11 4 12" stroke="#4f6d20" strokeWidth="1.2" fill="none" />
        </svg>
      );

    case "mantis-religiosa":
    case "rhombodera-basalis":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <ellipse cx="22" cy="27" rx="8.5" ry="4.2" transform="rotate(14 22 27)" fill="#4c9132" />
          <path d="M18 24 L13 13" stroke="#4c9132" strokeWidth="3.4" strokeLinecap="round" />
          {specimenId === "rhombodera-basalis" && (
            <polygon points="15,14 20,18 15,22 10,18" fill="#5ca83d" />
          )}
          <polygon points="10,11 16,11 13,16" fill="#3f7d27" />
          <path d="M14 16 L8 19 L11 24" stroke="#3b7324" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "musca-domestica":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <ellipse cx="12" cy="18" rx="7" ry="3.5" transform="rotate(-35 12 18)" fill="#e8eef4" stroke="#525a66" strokeWidth="1" />
          <ellipse cx="28" cy="18" rx="7" ry="3.5" transform="rotate(35 28 18)" fill="#e8eef4" stroke="#525a66" strokeWidth="1" />
          <ellipse cx="20" cy="25" rx="6.5" ry="8" fill="#5e636b" />
          <circle cx="17.5" cy="14" r="3" fill="#8f241c" />
          <circle cx="22.5" cy="14" r="3" fill="#8f241c" />
        </svg>
      );

    case "magicicada-septendecim":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <ellipse cx="14" cy="24" rx="5.5" ry="11" transform="rotate(16 14 24)" fill="#fff3e3" fillOpacity="0.85" stroke="#d96622" strokeWidth="1.2" />
          <ellipse cx="26" cy="24" rx="5.5" ry="11" transform="rotate(-16 26 24)" fill="#fff3e3" fillOpacity="0.85" stroke="#d96622" strokeWidth="1.2" />
          <ellipse cx="20" cy="21" rx="6" ry="9" fill="#231f1d" />
          <circle cx="14.5" cy="13.5" r="2.2" fill="#cc2922" />
          <circle cx="25.5" cy="13.5" r="2.2" fill="#cc2922" />
        </svg>
      );

    case "aedes-aegypti":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <path d="M12 16 L4 12 M28 16 L36 12 M13 23 L5 28 M27 23 L35 28" stroke="#242228" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="20" y1="12" x2="20" y2="5" stroke="#242228" strokeWidth="1.4" strokeLinecap="round" />
          <ellipse cx="14" cy="20" rx="6.5" ry="2.2" transform="rotate(-25 14 20)" fill="#eef2f6" stroke="#475569" strokeWidth="0.9" />
          <ellipse cx="26" cy="20" rx="6.5" ry="2.2" transform="rotate(25 26 20)" fill="#eef2f6" stroke="#475569" strokeWidth="0.9" />
          <rect x="18" y="15" width="4" height="17" rx="2" fill="#1e1c21" />
          <line x1="18" y1="21" x2="22" y2="21" stroke="#fff" strokeWidth="1.4" />
          <line x1="18" y1="26" x2="22" y2="26" stroke="#fff" strokeWidth="1.4" />
        </svg>
      );

    case "lasius-niger":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <ellipse cx="20" cy="29" rx="5.5" ry="6.5" fill="#2b211a" />
          <ellipse cx="20" cy="19" rx="3.2" ry="4.5" fill="#362920" />
          <circle cx="20" cy="11.5" r="4.2" fill="#2b211a" />
          <path d="M17 8 Q13 5 11 7 M23 8 Q27 5 29 7" stroke="#2b211a" strokeWidth="1.2" fill="none" />
          <path d="M17 18 L10 15 M17 21 L9 22 M17 24 L11 29 M23 18 L30 15 M23 21 L31 22 M23 24 L29 29" stroke="#2b211a" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    case "pandinus-imperator":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <path d="M20 26 C28 28 33 21 30 14 C28 11 25 11 24 13" stroke="#1b3a34" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <circle cx="24" cy="13" r="2.2" fill="#9c2920" />
          <ellipse cx="18" cy="23" rx="6" ry="7.5" fill="#16302b" />
          <path d="M14 17 Q9 12 11 8 M22 17 Q24 12 20 8" stroke="#16302b" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );

    case "octopus-vulgaris":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <ellipse cx="20" cy="15" rx="8" ry="9" fill="#c2523a" />
          <circle cx="17" cy="17" r="1.7" fill="#f5c258" />
          <circle cx="23" cy="17" r="1.7" fill="#f5c258" />
          <path d="M14 22 Q9 28 11 33 M17 23 Q15 30 16 34 M23 23 Q25 30 24 34 M26 22 Q31 28 29 33" stroke="#b84830" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </svg>
      );

    case "aurelia-aurita":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <path d="M8 20 C8 10 32 10 32 20 Z" fill="#a8b4f0" fillOpacity="0.85" stroke="#6d7bd1" strokeWidth="1.2" />
          <circle cx="17" cy="16" r="2.2" fill="none" stroke="#d95b96" strokeWidth="1.5" />
          <circle cx="23" cy="16" r="2.2" fill="none" stroke="#d95b96" strokeWidth="1.5" />
          <path d="M13 21 Q12 28 14 34 M20 21 Q21 29 19 35 M27 21 Q28 28 26 34" stroke="#8592db" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </svg>
      );

    case "asterias-rubens":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <polygon
            points="20,5 23.8,14.8 34.5,15.5 26.2,22.2 29,32.8 20,26.8 11,32.8 13.8,22.2 5.5,15.5 16.2,14.8"
            fill="#df4e5c"
            stroke="#b53340"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="20" r="2.5" fill="#f5d9a6" />
        </svg>
      );

    case "carcharodon-carcharias":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <path d="M6 22 Q16 14 29 20 L35 14 L33 22 L35 28 L29 23 Q17 28 6 22 Z" fill="#526578" />
          <path d="M17 17 L21 9 L23 17 Z" fill="#435466" />
          <path d="M8 23 Q17 26 26 23" stroke="#f4f6f8" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </svg>
      );

    case "agalychnis-callidryas":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <ellipse cx="20" cy="23" rx="10" ry="8" fill="#3aa644" />
          <circle cx="14" cy="15" r="4" fill="#d9322b" />
          <circle cx="26" cy="15" r="4" fill="#d9322b" />
          <rect x="13.4" y="13" width="1.2" height="4" rx="0.6" fill="#111" />
          <rect x="25.4" y="13" width="1.2" height="4" rx="0.6" fill="#111" />
          <circle cx="10" cy="30" r="2.6" fill="#eb6e1e" />
          <circle cx="30" cy="30" r="2.6" fill="#eb6e1e" />
        </svg>
      );

    case "chelonia-mydas":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <ellipse cx="20" cy="22" rx="9" ry="11" fill="#557536" stroke="#2f451c" strokeWidth="1.5" />
          <polygon points="20,15 24,18 24,25 20,28 16,25 16,18" fill="#8b5d22" />
          <circle cx="20" cy="9" r="3.4" fill="#5d7d38" />
          <ellipse cx="9" cy="19" rx="5.5" ry="2.4" transform="rotate(-32 9 19)" fill="#4d6b2e" />
          <ellipse cx="31" cy="19" rx="5.5" ry="2.4" transform="rotate(32 31 19)" fill="#4d6b2e" />
        </svg>
      );

    case "ursus-arctos":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <circle cx="11" cy="12" r="4.2" fill="#6b4426" />
          <circle cx="29" cy="12" r="4.2" fill="#6b4426" />
          <circle cx="20" cy="21" r="11.5" fill="#7c4f2d" />
          <ellipse cx="20" cy="24.5" rx="5.2" ry="4" fill="#b88c62" />
          <ellipse cx="20" cy="22.8" rx="2.4" ry="1.6" fill="#211812" />
          <circle cx="15.5" cy="18.5" r="1.4" fill="#211812" />
          <circle cx="24.5" cy="18.5" r="1.4" fill="#211812" />
        </svg>
      );

    case "sagittarius-serpentarius":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <path d="M18 11 L10 7 M19 10 L13 4 M21 10 L18 3" stroke="#1e2024" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="21" cy="14" r="5" fill="#dce1e6" />
          <circle cx="23" cy="14" r="2.4" fill="#e05a28" />
          <path d="M25.5 14 L31 16 L26 17.5 Z" fill="#3a3834" />
          <path d="M19 19 L17 29 L25 29 L23 19 Z" fill="#cfd5dc" />
          <line x1="19" y1="29" x2="18" y2="36" stroke="#d49b82" strokeWidth="1.8" />
          <line x1="23" y1="29" x2="24" y2="36" stroke="#d49b82" strokeWidth="1.8" />
        </svg>
      );

    case "salvelinus-malma":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <path d="M6 20 Q16 12 28 19 L35 14 L33 20 L35 26 L28 21 Q16 28 6 20 Z" fill="#5e7865" />
          <path d="M8 22 Q17 26 26 21" stroke="#e8dfd2" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <circle cx="15" cy="19" r="1.3" fill="#e04f62" />
          <circle cx="20" cy="18.5" r="1.3" fill="#e04f62" />
          <circle cx="24" cy="20" r="1.2" fill="#f0896b" />
          <circle cx="10.5" cy="19" r="1.3" fill="#1c1e21" />
        </svg>
      );

    case "scypha-sponge":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <path d="M14 33 C12 24 12 14 16 9 L24 9 C28 14 28 24 26 33 Z" fill="#d4b886" stroke="#8c6e42" strokeWidth="1.2" />
          <ellipse cx="20" cy="9" rx="4.2" ry="1.8" fill="#6b5230" />
          <circle cx="17" cy="17" r="1.2" fill="#7a5e36" />
          <circle cx="23" cy="19" r="1.2" fill="#7a5e36" />
          <circle cx="18" cy="24" r="1.2" fill="#7a5e36" />
          <circle cx="22" cy="27" r="1.1" fill="#7a5e36" />
        </svg>
      );

    case "fasciola-hepatica":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <path d="M20 6 C23 8 23 11 27 14 C31 19 28 29 20 34 C12 29 9 19 13 14 C17 11 17 8 20 6 Z" fill="#c47260" stroke="#8c4234" strokeWidth="1.2" />
          <circle cx="20" cy="9" r="1.6" fill="#7a3226" />
          <circle cx="20" cy="16" r="2.2" fill="#8f3f32" />
        </svg>
      );

    case "ascaris-lumbricoides":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <path d="M10 12 C18 7 29 12 24 20 C19 27 10 24 14 31 C17 35 27 34 30 29" stroke="#dfa794" strokeWidth="4.2" fill="none" strokeLinecap="round" />
          <path d="M10 12 C18 7 29 12 24 20 C19 27 10 24 14 31 C17 35 27 34 30 29" stroke="#f2cfc1" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        </svg>
      );

    case "metaphire-posthuma":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <path d="M8 27 Q16 14 24 20 T33 13" stroke="#994b38" strokeWidth="5.2" fill="none" strokeLinecap="round" />
          <path d="M14 19 Q17 16 20 18" stroke="#d9aa82" strokeWidth="6.2" fill="none" strokeLinecap="round" />
          <path d="M8 27 Q16 14 24 20 T33 13" stroke="#5e2a1e" strokeWidth="1.2" strokeDasharray="1.8 2.2" fill="none" />
        </svg>
      );

    case "panthera-tigris":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <circle cx="11" cy="12" r="4" fill="#1e1915" />
          <circle cx="29" cy="12" r="4" fill="#1e1915" />
          <circle cx="11" cy="12" r="1.6" fill="#f7efe0" />
          <circle cx="29" cy="12" r="1.6" fill="#f7efe0" />
          <ellipse cx="20" cy="22" rx="11.5" ry="10.5" fill="#e27c22" />
          <ellipse cx="12" cy="24" rx="4" ry="3.2" fill="#f6ecda" />
          <ellipse cx="28" cy="24" rx="4" ry="3.2" fill="#f6ecda" />
          <path d="M17 12 L20 16 L23 12 M11 19 L15 20 M29 19 L25 20 M12 24 L15 24 M28 24 L25 24" stroke="#1b1612" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <circle cx="15.5" cy="19.5" r="1.6" fill="#f5b82e" />
          <circle cx="24.5" cy="19.5" r="1.6" fill="#f5b82e" />
          <circle cx="15.5" cy="19.5" r="0.8" fill="#111" />
          <circle cx="24.5" cy="19.5" r="0.8" fill="#111" />
          <ellipse cx="20" cy="25.5" rx="4.5" ry="3.4" fill="#f6ecda" />
          <polygon points="18,23.5 22,23.5 20,25.6" fill="#b85a52" />
        </svg>
      );

    case "ophiophagus-hannah":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <path d="M12 31 C8 28 32 28 28 31 C24 34 14 34 12 31 Z" fill="#545934" />
          <path d="M20 11 C28 13 30 22 24 27 L16 27 C10 22 12 13 20 11 Z" fill="#5e6338" stroke="#36391e" strokeWidth="1.1" />
          <ellipse cx="20" cy="20" rx="4.5" ry="6.2" fill="#e6d39a" />
          <ellipse cx="20" cy="12" rx="4.2" ry="3" fill="#4f542f" />
          <circle cx="18" cy="11.5" r="1" fill="#eab308" />
          <circle cx="22" cy="11.5" r="1" fill="#eab308" />
          <path d="M20 14 L20 17 M20 17 L18.5 19 M20 17 L21.5 19" stroke="#dc2626" strokeWidth="1" fill="none" strokeLinecap="round" />
        </svg>
      );

    case "tursiops-truncatus":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <path d="M7 22 C11 13 22 12 30 19 L35 20 L31 23 C24 25 14 27 8 24 Z" fill="#5b7388" />
          <path d="M13 23 C19 23 26 22 30 21 C25 25 17 26 13 23 Z" fill="#dbe5ee" />
          <path d="M19 15 Q21 9 25 10 Q23 13 23 16 Z" fill="#4c6276" />
          <path d="M8 23 L4 19 L6 24 L4 28 Z" fill="#4c6276" />
          <circle cx="28.5" cy="19.5" r="1" fill="#0f172a" />
        </svg>
      );

    case "macrobrachium-rosenbergii":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <path d="M16 14 Q9 8 5 15 M24 14 Q31 8 35 15" stroke="#4795ad" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M15 17 L10 10 L13 6 M25 17 L30 10 L27 6" stroke="#1b5ea8" strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="20" cy="21" rx="5.5" ry="7.5" fill="#2f7588" />
          <path d="M16 28 L20 34 L24 28 Z" fill="#215a70" />
          <circle cx="17" cy="14" r="1.4" fill="#111827" />
          <circle cx="23" cy="14" r="1.4" fill="#111827" />
        </svg>
      );

    case "hydra-vulgaris":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <path d="M19 14 Q11 8 7 12 M20 13 Q14 5 12 4 M20 13 Q26 5 28 4 M21 14 Q29 8 33 12 M20 14 Q20 6 20 3" stroke="#5d9654" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <path d="M22 24 Q28 21 30 17" stroke="#6aa360" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M17 15 L18 32 L14 34 L26 34 L22 32 L23 15 Z" fill="#77ad68" stroke="#46733f" strokeWidth="1" />
          <circle cx="20" cy="13.5" r="2.2" fill="#9bc982" />
        </svg>
      );

    case "labeo-rohita":
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <path d="M10 20 L4 13 L7 20 L4 27 Z" fill="#687a76" />
          <path d="M17 14 Q20 8 25 13 Z" fill="#687a76" />
          <path d="M9 20 C14 12 27 12 35 20 C27 28 14 28 9 20 Z" fill="#8ca8a0" stroke="#3c544e" strokeWidth="1.1" />
          <path d="M11 21 C17 24 27 24 34 20 C27 27 16 27 11 21 Z" fill="#e6ebe7" />
          <path d="M27 16 Q25 20 27 24" stroke="#4c645e" strokeWidth="1.2" fill="none" />
          <circle cx="30.5" cy="18.5" r="1.7" fill="#e0c268" />
          <circle cx="30.8" cy="18.5" r="0.9" fill="#111" />
        </svg>
      );

    default:
      // Eukaryotic Animal Cell
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <circle cx="20" cy="20" r="13" fill="#d9eef7" stroke="#2d7b9c" strokeWidth="1.8" />
          <circle cx="19" cy="19" r="5.5" fill="#7c4fd1" />
          <circle cx="20" cy="18.5" r="2.1" fill="#e89cf5" />
          <ellipse cx="27" cy="25" rx="3.2" ry="1.6" transform="rotate(-30 27 25)" fill="#e87a24" />
          <circle cx="12" cy="25" r="1.8" fill="#d94e8a" />
          <circle cx="26" cy="13" r="1.6" fill="#2e9968" />
        </svg>
      );
  }
}
