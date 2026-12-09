"use client";

import {
  Activity,
  Award,
  CheckCircle2,
  ClipboardCheck,
  FlaskConical,
  GitBranch,
  Microscope,
  ShieldCheck,
  TestTube2,
  Workflow,
} from "lucide-react";

/**
 * Clean, zero-network SVG brand & scientific vector emblems for every tool,
 * language, framework, and wet-lab instrument in Sham's portfolio.
 */
export function SkillLogo({ name }: { name: string }) {
  const cls = "h-7 w-7 sm:h-10 sm:w-10 lg:h-11 lg:w-11 shrink-0";

  switch (name) {
    case "Python":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9v2h4.3v.6H5.9S3 6.2 3 10.6s2.5 4.2 2.5 4.2h1.5v-2.1s-.1-2.5 2.5-2.5h4.2s2.4 0 2.4-2.3V4.3S16.5 2 11.9 2Zm-2.4 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9v-2h-4.3v-.6h6.1s2.9.3 2.9-4.1-2.5-4.2-2.5-4.2H17v2.1s.1 2.5-2.5 2.5h-4.2s-2.4 0-2.4 2.3v3.6S7.5 22 12.1 22Zm2.4-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
          />
        </svg>
      );

    case "R / RStudio":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <ellipse cx="11.5" cy="11.5" rx="9" ry="6.8" fill="#B0B7C6" opacity="0.5" />
          <ellipse cx="12.5" cy="12" rx="6.2" ry="4.5" fill="none" stroke="#276DC3" strokeWidth="1.4" />
          <path
            fill="#276DC3"
            d="M10.5 7.5h4.7c2 0 3.3 1.1 3.3 2.7 0 1.3-.8 2.2-2 2.6l2.3 4.2h-2.5l-2-3.9h-1.6V17h-2.2V7.5Zm2.2 1.8v2.3h2.1c.9 0 1.5-.4 1.5-1.15 0-.75-.6-1.15-1.5-1.15h-2.1Z"
          />
        </svg>
      );

    case "SQL":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" fill="#06B6D4" />
          <path
            fill="none"
            stroke="#06B6D4"
            strokeWidth="1.8"
            d="M4.5 5.5v13c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-13M4.5 10c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8M4.5 14.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8"
          />
        </svg>
      );

    case "JavaScript":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
          <path
            fill="#111113"
            d="M13.2 17.6c.4.7.9 1.2 1.8 1.2.8 0 1.3-.4 1.3-.9 0-.6-.5-.9-1.4-1.3l-.5-.2c-1.4-.6-2.3-1.3-2.3-2.9 0-1.4 1.1-2.5 2.8-2.5 1.2 0 2.1.4 2.7 1.6l-1.5.9c-.3-.6-.7-.8-1.2-.8-.6 0-.9.4-.9.8 0 .6.4.8 1.2 1.2l.5.2c1.6.7 2.6 1.4 2.6 3 0 1.7-1.4 2.7-3.2 2.7-1.8 0-2.9-.8-3.5-2l1.6-1ZM7.2 17.8c.3.5.6.9 1.2.9.6 0 1-.2 1-1.2V11h1.9v6.6c0 2-1.2 2.9-2.9 2.9-1.5 0-2.4-.8-2.8-1.7l1.6-1Z"
          />
        </svg>
      );

    case "HTML5":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path fill="#E34F26" d="M3.5 2.5h17l-1.55 17.2L12 21.8l-6.95-2.1L3.5 2.5Z" />
          <path fill="#EF652A" d="M12 4v16.3l5.6-1.65L18.9 4H12Z" />
          <path
            fill="#FFFFFF"
            d="M7.3 7.2h9.4l-.2 2.1H9.6l.2 2.2h6.5l-.55 5.6L12 18.2l-3.75-1.1-.25-2.8h2.1l.13 1.4 1.77.5 1.78-.5.2-2.2H7.88L7.3 7.2Z"
          />
        </svg>
      );

    case "LangChain":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path
            fill="none"
            stroke="#10B981"
            strokeWidth="2.1"
            strokeLinecap="round"
            d="M9.5 14.5 7 17a3.2 3.2 0 0 1-4.5-4.5l3-3a3.2 3.2 0 0 1 4.6.1M14.5 9.5 17 7a3.2 3.2 0 0 1 4.5 4.5l-3 3a3.2 3.2 0 0 1-4.6-.1"
          />
          <circle cx="12" cy="12" r="2.1" fill="#34D399" />
        </svg>
      );

    case "LangGraph":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path
            fill="none"
            stroke="#8B5CF6"
            strokeWidth="1.9"
            d="M6.5 6.5 17.5 6.5M6.5 6.5 12 17.5M17.5 6.5 12 17.5"
          />
          <circle cx="6.5" cy="6.5" r="2.8" fill="#8B5CF6" />
          <circle cx="17.5" cy="6.5" r="2.8" fill="#A78BFA" />
          <circle cx="12" cy="17.5" r="2.8" fill="#7C3AED" />
        </svg>
      );

    case "LangSmith":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path
            fill="#6366F1"
            d="M12 2.5 21 8v8l-9 5.5L3 16V8l9-5.5Zm0 2.5L5.5 9v6L12 19l6.5-4V9L12 5Z"
          />
          <path fill="#818CF8" d="M12 7.5 16.5 12 12 16.5 7.5 12 12 7.5Z" />
        </svg>
      );

    case "n8n":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path
            fill="none"
            stroke="#FF6D5A"
            strokeWidth="2"
            strokeLinecap="round"
            d="M5.5 12h4.2l2.6-4.5h3.5M9.7 12l2.6 4.5h3.5"
          />
          <circle cx="4.5" cy="12" r="2.4" fill="#FF6D5A" />
          <circle cx="10.2" cy="12" r="2.1" fill="#EA4B71" />
          <circle cx="18.2" cy="7.5" r="2.4" fill="#FF6D5A" />
          <circle cx="18.2" cy="16.5" r="2.4" fill="#FF6D5A" />
        </svg>
      );

    case "RAG Pipelines":
      return <Workflow className={`${cls} text-violet-500`} />;

    case "Human-in-the-Loop (HITL)":
      return <ShieldCheck className={`${cls} text-purple-500`} />;

    case "Supabase Vector DB":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path
            fill="#3ECF8E"
            d="M13.3 21.3c-.5.6-1.5.3-1.5-.5v-7.5H20c1.2 0 1.8 1.4 1 2.3l-7.7 5.7Z"
          />
          <path
            fill="#24B47E"
            d="M10.7 2.7c.5-.6 1.5-.3 1.5.5v7.5H4c-1.2 0-1.8-1.4-1-2.3l7.7-5.7Z"
          />
        </svg>
      );

    case "Firebase":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path fill="#FFA000" d="m4.5 18.2 2.4-15c.1-.7 1-.9 1.4-.3l2.6 4.9-6.4 10.4Z" />
          <path fill="#F57C00" d="m4.5 18.2 9.4-9.1-3-5.6-6.4 14.7Z" />
          <path fill="#FFCA28" d="m16.7 6.8 2.8 11.4-7.5 4.2-7.5-4.2 12.2-11.4Z" />
        </svg>
      );

    case "AWS":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <text
            x="12"
            y="13.5"
            textAnchor="middle"
            fontSize="9.2"
            fontWeight="800"
            letterSpacing="-0.3"
            fill="currentColor"
          >
            aws
          </text>
          <path
            fill="#FF9900"
            d="M3.8 16.3c4.6 2.7 11.1 2.8 15.6.4.4-.2.8.2.5.6-4.8 3.4-12 3.2-16.5.1-.3-.3 0-.8.4-.7Zm15.9-.7c.5-.1 1.1-.2 1.4 0 .3.2.2 1-.1 1.6-.2.4-.5.4-.4.1.2-.5.2-.9.1-1.1-.2-.2-.6-.2-1-.2-.3 0-.3-.3 0-.4Z"
          />
        </svg>
      );

    case "Jupyter":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path
            fill="none"
            stroke="#F37626"
            strokeWidth="2.1"
            strokeLinecap="round"
            d="M5 8.5c2.2-2.6 11.8-2.6 14 0M5 15.5c2.2 2.6 11.8 2.6 14 0"
          />
          <circle cx="17.5" cy="4.8" r="1.7" fill="#767677" />
          <circle cx="6.2" cy="19" r="1.4" fill="#9E9E9E" />
          <circle cx="17.5" cy="19.3" r="1.2" fill="#F37626" />
        </svg>
      );

    case "Anaconda":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="8" fill="none" stroke="#44A833" strokeWidth="3.2" strokeDasharray="38 12" />
          <circle cx="12" cy="12" r="3.2" fill="none" stroke="#44A833" strokeWidth="1.6" />
        </svg>
      );

    case "Kaggle":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path
            fill="#20BEFF"
            d="M7.5 3.5h2.7v9.6l4.9-5h3.2l-5 4.8 5.2 7.6h-3.2l-3.9-5.8-1.2 1.1v4.7H7.5V3.5Z"
          />
        </svg>
      );

    case "Arduino":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path
            fill="none"
            stroke="#00979D"
            strokeWidth="2.1"
            d="M7 16.2a4.2 4.2 0 1 1 0-8.4c2.6 0 4.1 2.2 5 4.2.9 2 2.4 4.2 5 4.2a4.2 4.2 0 1 0 0-8.4c-2.6 0-4.1 2.2-5 4.2-.9 2-2.4 4.2-5 4.2Z"
          />
          <path stroke="#00979D" strokeWidth="1.6" strokeLinecap="round" d="M5.5 12h3M15.5 12h3M17 10.5v3" />
        </svg>
      );

    case "Raspberry Pi":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path
            fill="#6CC04A"
            d="M12 6.8C9.8 6.4 8.2 4.9 8 3c1.9.2 3.5 1.6 4 3.8Zm0 0c2.2-.4 3.8-1.9 4-3.8-1.9.2-3.5 1.6-4 3.8Z"
          />
          <circle cx="12" cy="14" r="6.3" fill="#A22846" />
          <circle cx="10" cy="11.8" r="1.4" fill="#E11D48" />
          <circle cx="14" cy="11.8" r="1.4" fill="#E11D48" />
          <circle cx="12" cy="14.5" r="1.5" fill="#E11D48" />
          <circle cx="9.6" cy="15.8" r="1.3" fill="#E11D48" />
          <circle cx="14.4" cy="15.8" r="1.3" fill="#E11D48" />
        </svg>
      );

    case "ML Models":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path
            fill="none"
            stroke="#EC4899"
            strokeWidth="1.7"
            d="M5.5 7 12 5M5.5 7 12 12M5.5 17 12 12M5.5 17 12 19M12 5l6.5 7M12 12h6.5M12 19l6.5-7"
          />
          <circle cx="5.5" cy="7" r="2" fill="#EC4899" />
          <circle cx="5.5" cy="17" r="2" fill="#EC4899" />
          <circle cx="12" cy="5" r="2" fill="#F472B6" />
          <circle cx="12" cy="12" r="2.1" fill="#EC4899" />
          <circle cx="12" cy="19" r="2" fill="#F472B6" />
          <circle cx="18.5" cy="12" r="2.2" fill="#DB2777" />
        </svg>
      );

    case "ESP32":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" rx="2" fill="#E7352C" />
          <rect x="9" y="9" width="6" height="6" rx="1" fill="#18181C" />
          <path
            stroke="#E7352C"
            strokeWidth="1.6"
            strokeLinecap="round"
            d="M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3"
          />
        </svg>
      );

    case "Android Studio":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path
            fill="#3DDC84"
            d="M15.8 7.4 17 5.3a.4.4 0 1 0-.7-.4l-1.2 2.1a7.4 7.4 0 0 0-6.2 0L7.7 4.9a.4.4 0 1 0-.7.4l1.2 2.1A6.6 6.6 0 0 0 5 13h14a6.6 6.6 0 0 0-3.2-5.6ZM9.3 10.8a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Zm5.4 0a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
          />
          <rect x="5" y="14" width="14" height="5" rx="2" fill="#073042" />
        </svg>
      );

    case "Gradle":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path
            fill="#06B6D4"
            d="M18.2 5.4a5.2 5.2 0 0 0-4.9 1.6C11.9 8.4 11 9.5 8.5 9.5 5.4 9.5 3.5 11.8 3.5 15c0 2.5 1.8 4.2 4 4.2 1.6 0 2.7-.8 3.3-2h2.4c.5 1.2 1.4 2 2.8 2 2.5 0 4.5-2.1 4.5-5.3 0-3.4-1.2-6.8-2.3-8.5Z"
          />
        </svg>
      );

    case "3D CAD & ANSYS":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path fill="#FFB71B" d="M12 2.5 20.5 7v10L12 21.5 3.5 17V7L12 2.5Z" opacity="0.22" />
          <path
            fill="none"
            stroke="#F59E0B"
            strokeWidth="1.8"
            strokeLinejoin="round"
            d="M12 2.8 20 7.2v9.6l-8 4.4-8-4.4V7.2l8-4.4Zm0 8.8L20 7.2M12 11.6 4 7.2M12 11.6v9.6"
          />
        </svg>
      );

    case "Blender":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <circle cx="13.5" cy="13.5" r="6.2" fill="#EA7600" />
          <circle cx="13.5" cy="13.5" r="3" fill="#FFFFFF" />
          <circle cx="13.5" cy="13.5" r="1.7" fill="#265787" />
          <path
            fill="none"
            stroke="#EA7600"
            strokeWidth="2.3"
            strokeLinecap="round"
            d="M4.5 12h6.5M6.8 6.5l4.5 3.4M6 17l3.5-2"
          />
        </svg>
      );

    case "Figma":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path fill="#F24E1E" d="M8.5 3h3.5v6H8.5a3 3 0 0 1 0-6Z" />
          <path fill="#FF7262" d="M12 3h3.5a3 3 0 0 1 0 6H12V3Z" />
          <path fill="#A259FF" d="M8.5 9H12v6H8.5a3 3 0 0 1 0-6Z" />
          <path fill="#1ABCFE" d="M12 9h3.5a3 3 0 1 1 0 6H12V9Z" />
          <path fill="#0ACF83" d="M8.5 15H12v3a3 3 0 1 1-3.5-3Z" />
        </svg>
      );

    case "Git":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path
            fill="#F05032"
            d="M21.4 10.9 13.1 2.6a1.5 1.5 0 0 0-2.2 0L9.1 4.4l2.2 2.2a1.8 1.8 0 0 1 2.3 2.3l2.1 2.1a1.8 1.8 0 1 1-1.1 1.1l-2-2v5.1a1.8 1.8 0 1 1-1.5 0v-5.2a1.8 1.8 0 0 1-1-2.4L8 5.5 2.6 10.9a1.5 1.5 0 0 0 0 2.2l8.3 8.3a1.5 1.5 0 0 0 2.2 0l8.3-8.3a1.5 1.5 0 0 0 0-2.2Z"
          />
        </svg>
      );

    case "Logistic Regression":
    case "EDA & ROC Analysis":
    case "Bioreactor Telemetry":
    case "Bioreactor Operations":
      return <Activity className={`${cls} text-pink-500`} />;

    case "Confusion Matrix":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <rect x="3.5" y="3.5" width="7.5" height="7.5" rx="1.8" fill="#EC4899" />
          <rect x="13" y="3.5" width="7.5" height="7.5" rx="1.8" fill="#EC4899" opacity="0.28" />
          <rect x="3.5" y="13" width="7.5" height="7.5" rx="1.8" fill="#EC4899" opacity="0.28" />
          <rect x="13" y="13" width="7.5" height="7.5" rx="1.8" fill="#EC4899" />
        </svg>
      );

    case "GRADE Framework":
      return <Award className={`${cls} text-pink-500`} />;

    case "FDA / EU IVDR / CDSCO":
      return <ShieldCheck className={`${cls} text-pink-500`} />;

    case "LAF Aseptic Culturing":
    case "Media Formulation":
      return <FlaskConical className={`${cls} text-emerald-500`} />;

    case "Animal Cell Culture":
      return <Microscope className={`${cls} text-emerald-500`} />;

    case "SDS-PAGE":
    case "Spectrophotometry":
    case "UV-Vis Spectrophotometry":
      return <TestTube2 className={`${cls} text-emerald-500`} />;

    case "PCR & Gel Electrophoresis":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <rect
            x="4"
            y="3"
            width="16"
            height="18"
            rx="2.5"
            fill="none"
            stroke="#10B981"
            strokeWidth="1.7"
          />
          <path
            stroke="#10B981"
            strokeWidth="2"
            strokeLinecap="round"
            d="M7.5 7.5h3M13.5 7.5h3M7.5 11.5h3M13.5 13.5h3M7.5 16h3M13.5 17h3"
          />
        </svg>
      );

    case "Downstream Processing":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path
            fill="none"
            stroke="#EC4899"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 3h8v12l-4 5.5L8 15V3Zm0 4.5h8M8 11.5h8"
          />
          <circle cx="12" cy="21" r="1.1" fill="#EC4899" />
        </svg>
      );

    case "Biostatistics":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path
            fill="none"
            stroke="#EC4899"
            strokeWidth="1.9"
            strokeLinecap="round"
            d="M3 18.5c3.2 0 4.8-12 9-12s5.8 12 9 12"
          />
          <line x1="3" y1="18.5" x2="21" y2="18.5" stroke="#EC4899" strokeOpacity="0.45" strokeWidth="1.4" />
          <line x1="12" y1="6.5" x2="12" y2="18.5" stroke="#EC4899" strokeDasharray="2 2" strokeWidth="1.2" />
        </svg>
      );

    case "BMR / SOP":
      return <ClipboardCheck className={`${cls} text-emerald-500`} />;

    case "QA / QC":
      return <CheckCircle2 className={`${cls} text-emerald-500`} />;

    default:
      return <GitBranch className={`${cls} text-[var(--ink-muted)]`} />;
  }
}
