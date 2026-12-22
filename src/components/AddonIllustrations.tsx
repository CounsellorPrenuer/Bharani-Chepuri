import React from 'react';

interface AddonIllustrationProps {
  iconKey?: string;
}

export const AddonIllustration: React.FC<AddonIllustrationProps> = ({ iconKey }) => {
  switch (iconKey) {
    case 'linkedin':
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" aria-hidden="true">
          <rect x="10" y="10" width="100" height="100" rx="22" fill="#0077B5" />
          <circle cx="38" cy="40" r="7" fill="#FFFFFF" />
          <rect x="31" y="53" width="14" height="39" rx="3" fill="#FFFFFF" />
          <path
            d="M55 53h13v5.5c2.4-3.7 7-6.5 13-6.5 11.5 0 16 7.4 16 18.2V92H83V72.8c0-5.4-1.8-9.2-6.8-9.2-4.4 0-7.2 3.2-7.2 9.2V92H55V53z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'briefcase':
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" aria-hidden="true">
          <path
            d="M44 34v-7a6 6 0 0 1 6-6h20a6 6 0 0 1 6 6v7"
            fill="none"
            stroke="#EA8C44"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <rect x="16" y="34" width="88" height="64" rx="14" fill="#3B6283" />
          <path d="M16 48c0 12 20 18 44 18s44-6 44-18v-6H16v6z" fill="#467296" />
          <rect x="54" y="56" width="12" height="16" rx="6" fill="#F4C542" />
        </svg>
      );
    case 'report':
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" aria-hidden="true">
          <rect x="22" y="18" width="76" height="90" rx="10" fill="#D98A4E" />
          <rect x="30" y="26" width="60" height="74" rx="5" fill="#F3F4F6" />
          <rect x="44" y="12" width="32" height="16" rx="5" fill="#F7D560" />
          <circle cx="60" cy="44" r="10" fill="#3F4E63" />
          <rect x="44" y="72" width="8" height="18" rx="3" fill="#E86F5C" />
          <rect x="57" y="64" width="8" height="26" rx="3" fill="#F5B727" />
          <rect x="70" y="78" width="8" height="12" rx="3" fill="#2CB5B5" />
        </svg>
      );
    case 'counselling':
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" aria-hidden="true">
          <path d="M22 16h52l14 14v74H22V16z" fill="#E5E7EB" />
          <path d="M74 16v14h14L74 16z" fill="#CBD5E1" />
          <rect x="30" y="34" width="12" height="12" rx="2" fill="none" stroke="#475569" strokeWidth="2.5" />
          <path d="M32 40l3 3 6-6" fill="none" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="48" y="38" width="30" height="4" rx="2" fill="#64748B" />
          <rect x="30" y="54" width="12" height="12" rx="2" fill="none" stroke="#475569" strokeWidth="2.5" />
          <path d="M32 60l3 3 6-6" fill="none" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="48" y="58" width="26" height="4" rx="2" fill="#64748B" />
          <rect x="30" y="74" width="12" height="12" rx="2" fill="none" stroke="#475569" strokeWidth="2.5" />
          <rect x="48" y="78" width="22" height="4" rx="2" fill="#64748B" />
          <g transform="rotate(28 90 66)">
            <rect x="85" y="42" width="10" height="42" rx="2" fill="#EF4444" />
            <polygon points="85,84 95,84 90,94" fill="#FDE68A" />
            <rect x="85" y="36" width="10" height="6" rx="2" fill="#334155" />
          </g>
        </svg>
      );
    case 'gateway':
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" aria-hidden="true">
          <rect x="14" y="16" width="46" height="36" rx="6" fill="#6B7280" />
          <polygon points="33,26 33,40 45,33" fill="#E5E7EB" />
          <rect x="20" y="44" width="34" height="3" rx="1.5" fill="#9CA3AF" />
          <circle cx="30" cy="45.5" r="3" fill="#3B82F6" />
          <rect x="66" y="14" width="40" height="46" rx="6" fill="#F3C669" />
          <rect x="74" y="24" width="24" height="4" rx="2" fill="#374151" />
          <rect x="74" y="34" width="18" height="4" rx="2" fill="#374151" />
          <rect x="74" y="44" width="22" height="4" rx="2" fill="#374151" />
          <rect x="12" y="58" width="42" height="34" rx="8" fill="#FB7185" />
          <rect x="20" y="68" width="26" height="3.5" rx="2" fill="#FDE047" />
          <rect x="20" y="76" width="20" height="3.5" rx="2" fill="#FDE047" />
          <rect x="60" y="66" width="46" height="38" rx="6" fill="#06B6D4" />
          <circle cx="88" cy="77" r="5" fill="#FACC15" />
          <path d="M62 104l16-18 12 12 14-10v16H62z" fill="#16A34A" />
        </svg>
      );
    case 'chat':
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" aria-hidden="true">
          <rect x="14" y="22" width="56" height="44" rx="20" fill="#BEF264" />
          <polygon points="24,62 18,76 38,65" fill="#BEF264" />
          <rect x="30" y="36" width="10" height="16" rx="2" fill="#38BDF8" />
          <path d="M40 38h9a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-9V38z" fill="#FDBA74" />
          <rect x="50" y="46" width="54" height="42" rx="18" fill="#FDE047" />
          <polygon points="90,85 98,98 78,87" fill="#FDE047" />
          <circle cx="67" cy="67" r="3.5" fill="#FFFFFF" />
          <circle cx="78" cy="67" r="3.5" fill="#FFFFFF" />
          <circle cx="89" cy="67" r="3.5" fill="#FFFFFF" />
        </svg>
      );
    case 'globe':
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" aria-hidden="true">
          <circle cx="60" cy="62" r="44" fill="#38BDF8" />
          <path
            d="M36 32c10 4 14 14 8 22s-16 8-20 16c-3 8 4 18 14 20 8 2 14-6 20-4s10 14 22 10c10-4 14-18 12-28s-10-12-10-22 8-14 2-20c-8-8-34-4-48 6z"
            fill="#10B981"
          />
          {/* Red pin */}
          <path
            d="M34 14c-8 0-14 6-14 14 0 10 14 24 14 24s14-14 14-24c0-8-6-14-14-14z"
            fill="#EF4444"
          />
          <circle cx="34" cy="28" r="5" fill="#FFFFFF" />
          {/* Yellow pin */}
          <path
            d="M84 48c-8 0-14 6-14 14 0 10 14 24 14 24s14-14 14-24c0-8-6-14-14-14z"
            fill="#FACC15"
          />
          <circle cx="84" cy="62" r="5" fill="#FFFFFF" />
        </svg>
      );
    case 'interview':
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" aria-hidden="true">
          <rect x="20" y="24" width="68" height="62" rx="8" fill="#DBEAFE" />
          <circle cx="54" cy="44" r="13" fill="#FDE68A" />
          <path d="M40 38c0-10 28-10 28 0-4-4-24-4-28 0z" fill="#D97706" />
          <path d="M32 86c0-14 10-22 22-22s22 8 22 22H32z" fill="#2563EB" />
          <polygon points="54,66 50,82 54,86 58,82" fill="#EF4444" />
          <rect x="74" y="14" width="32" height="22" rx="6" fill="#EF4444" />
          <polygon points="82,36 78,44 90,36" fill="#EF4444" />
          <rect x="14" y="86" width="80" height="8" rx="4" fill="#CBD5E1" />
        </svg>
      );
    case 'cv':
    default:
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" aria-hidden="true">
          <rect x="22" y="14" width="76" height="92" rx="6" fill="#3B4D7A" />
          <rect x="22" y="14" width="24" height="92" rx="4" fill="#7C9BFF" />
          <circle cx="72" cy="36" r="14" fill="#FFFFFF" />
          <circle cx="72" cy="33" r="6" fill="#FACC15" />
          <path d="M62 46c2-5 18-5 20 0" fill="#FACC15" />
          <rect x="28" y="24" width="12" height="4" rx="2" fill="#1E293B" />
          <rect x="28" y="33" width="12" height="4" rx="2" fill="#1E293B" />
          <rect x="28" y="42" width="12" height="4" rx="2" fill="#1E293B" />
          <rect x="28" y="64" width="12" height="5" rx="2.5" fill="#FACC15" />
          <rect x="28" y="75" width="12" height="5" rx="2.5" fill="#86EFAC" />
          <rect x="54" y="58" width="36" height="4" rx="2" fill="#7C9BFF" />
          <rect x="54" y="68" width="30" height="4" rx="2" fill="#7C9BFF" />
          <rect x="54" y="78" width="34" height="4" rx="2" fill="#7C9BFF" />
          <rect x="54" y="88" width="26" height="4" rx="2" fill="#7C9BFF" />
        </svg>
      );
  }
};
