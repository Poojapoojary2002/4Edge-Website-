"use client";

import Link from "next/link";
import * as React from "react";
import RequestDemoModal from "@/src/component/requestDemoModal/RequestDemoModal";
import { useRequestDemoContext } from "@/src/component/requestDemoModal/RequestDemoContext";
import {
  Sparkles,
  Users,
  ShieldCheck,
  HeartPulse,
  Bot,
  Briefcase,
  Workflow,
  BarChart3,
  type LucideIcon,
} from "lucide-react";

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

type SolutionPageSection = {
  heading: string;
  paragraphs: string[];
  subsections?: Array<{
    title?: string;
    paragraphs?: string[];
    list?: string[];
    icon?: string;
    image?: string;
  }>;
  list?: string[];
  list1?: string[];
  icon?: string;
  images?: string[];
  paragraphAfter?: string[];
  ParagraphAfter?: string[];
  paragraphsAfter?: string[];
};

type SolutionPageFaq = {
  question: string;
  answer: string;
};

type SolutionPageContent = {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow?: string;
    headline: string;
    subheadline: string;
    trustBadge: string;
    support?: string;
    image: string;
    ctas: string[];
    secondaryCtaHref?: string;
    secondaryCtaLabel?: string;
    summary?: Array<{ title: string; text: string }>;
  };
  sections: SolutionPageSection[];
  story?: {
    heading: string;
    description: string;
    cards: string[];
  };
  useCases?: {
    heading?: string;
    description?: string;
    pills?: string[];
  };
  platform?: {
    heading?: string;
    cards?: Array<{ tag: string; title: string; text: string; imageClass?: string }>;
  };
  finalCta?: {
    eyebrow?: string;
    heading: string;
    description: string;
    primaryLabel?: string;
    primaryHref?: string;
    secondaryLabel?: string;
    secondaryHref?: string;
  };
  faqs: SolutionPageFaq[];
};

type SolutionPageProps = {
  locale: string;
  content: SolutionPageContent;
};

// ─────────────────────────────────────────────
// Icon Maps
// ─────────────────────────────────────────────

const sectionIconMap: Record<string, LucideIcon[]> = {
  "Why 4Edge for Multi-Tenant Learning Platforms": [BarChart3, Sparkles, ShieldCheck, Briefcase],
  "Why 4Edge for Workforce Learning Platforms": [Sparkles, Users, HeartPulse, Briefcase],
  "Powered by K-Nest LMS": [Bot, Users, HeartPulse, Briefcase, Workflow],
};

const fallbackCardIcons: LucideIcon[] = [Sparkles, Users, ShieldCheck, HeartPulse, Bot, Briefcase, Workflow];

const getSectionIcon = (sectionHeading: string | undefined, index: number) => {
  if (sectionHeading && sectionIconMap[sectionHeading]) {
    return sectionIconMap[sectionHeading][index % sectionIconMap[sectionHeading].length];
  }
  return fallbackCardIcons[index % fallbackCardIcons.length];
};

// ─────────────────────────────────────────────
// Utility Helpers
// ─────────────────────────────────────────────

const getParagraphAfter = (section: SolutionPageSection): string[] | undefined => {
  return section.ParagraphAfter || section.paragraphAfter || section.paragraphsAfter;
};

const getHeroCapabilities = (content: SolutionPageContent) => {
  if (content.platform?.cards && content.platform.cards.length > 0) {
    return content.platform.cards.map((card) => ({
      title: card.title || card.tag,
      text: card.text,
    }));
  }

  if (content.hero.summary && content.hero.summary.length > 0) {
    return content.hero.summary.map((item) => ({
      title: item.title,
      text: item.text,
    }));
  }

  const firstSection = content.sections[0];
  const firstSectionItems = [
    ...getVisibleParagraphs(firstSection?.paragraphs),
    ...getVisibleItems(firstSection?.list),
    ...getVisibleItems(firstSection ? getParagraphAfter(firstSection) : undefined),
  ].map((item) => item.replace(/^\*\s*/, ""));

  if (firstSectionItems.length > 1) {
    const overviewItems = firstSectionItems.slice(0, -1);
    const challengeItem = firstSectionItems[firstSectionItems.length - 1];

    return [
      {
        title: "Overview",
        text: overviewItems.join("\n"),
      },
      {
        title: "Challenge",
        text: challengeItem,
      },
    ];
  }

  return firstSectionItems.map((paragraph) => ({
    title: "Overview",
    text: paragraph,
  }));
};

const findSection = (content: SolutionPageContent, query: string) => {
  return content.sections.find((section) => section.heading.toLowerCase() === query.toLowerCase());
};

const getVisibleParagraphs = (paragraphs?: string[]) => {
  return paragraphs?.filter((paragraph) => paragraph.trim().length > 0) || [];
};

const getBulletParagraphs = (paragraphs?: string[]) => {
  return getVisibleParagraphs(paragraphs)
    .filter((paragraph) => paragraph.trim().startsWith("*"))
    .map((paragraph) => paragraph.replace(/^\*\s*/, ""));
};

const getCopyParagraphs = (paragraphs?: string[]) => {
  return getVisibleParagraphs(paragraphs).filter((paragraph) => !paragraph.trim().startsWith("*"));
};

const getVisibleItems = (items?: string[]) => {
  return items?.filter((item) => item.trim().length > 0) || [];
};

const getCardContent = (item: string) => {
  const [title, ...descriptionParts] = item.replace(/^\d+\.\s*/, "").split(" - ");
  return {
    title: title.trim(),
    description: descriptionParts.join(" - ").trim(),
  };
};

const getSectionId = (heading?: string) => {
  const id = heading?.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return id || undefined;
};

const isUseCaseSection = (section: SolutionPageSection) => {
  const heading = section.heading.toLowerCase();
  return heading === "use cases" || heading === "common use cases";
};

const isDefinitionSection = (section: SolutionPageSection) => {
  return section.heading.toLowerCase().startsWith("what is a ");
};

const isThreePointFeatureSection = (section: SolutionPageSection, items: string[]) => {
  const heading = section.heading.toLowerCase();
  return items.length === 3 && (heading.includes("k-nest") || heading.includes("powered by"));
};

const isWhySection = (section: SolutionPageSection) => {
  return section.heading.toLowerCase().startsWith("why 4edge");
};

const isCapabilityListSection = (section: SolutionPageSection) => {
  const heading = section.heading.toLowerCase();
  return heading === "designed for scalable learning ecosystems" || heading === "built for enterprise learning needs";
};

const isPlatformEngineeringSection = (section: SolutionPageSection) => {
  const heading = section.heading.toLowerCase();
  return heading === "built using platform engineering" || heading === "powered by platform engineering";
};

const isKnestLmsStripSection = (section: SolutionPageSection) => {
  const heading = section.heading.toLowerCase();
  return heading === "powered by k-nest lms" || heading.includes("workforce learning platform for enterprise training");
};

const isBusinessImpactSection = (section: SolutionPageSection) => {
  return section.heading.toLowerCase().startsWith("business impact of ");
};

const getFeatureHeading = (heading: string) => {
  return heading.replace(/^K-Nest LMS\s*[-–]\s*/i, "");
};

const hasSectionContent = (section?: SolutionPageSection) => {
  if (!section) return false;
  return Boolean(
    section.heading.trim() ||
      getVisibleParagraphs(section.paragraphs).length ||
      section.subsections?.length ||
      getVisibleItems(section.list).length ||
      getVisibleItems(section.list1).length ||
      getVisibleItems(getParagraphAfter(section)).length
  );
};

// ─────────────────────────────────────────────
// Global Styles — font sizes & weights match ServicePage exactly
// ─────────────────────────────────────────────

const globalStyles = `
  .solution-page-template {
    --container: 1180px;
    background:
      radial-gradient(circle at top left, rgba(29, 155, 232, 0.15), transparent 24%),
      radial-gradient(circle at top right, rgba(59, 181, 74, 0.1), transparent 18%),
      linear-gradient(180deg, #fbfdff 0%, #eef6ff 100%);
    color: #122235;
  }
  .solution-page-template * { box-sizing: border-box; }
  .solution-page-template :where(h1, h2, h3, h4, h5, h6, p, span, strong, li, a, button) { color: #000 !important; }
  .solution-page-template .container { width: min(var(--container), calc(100% - 40px)); margin: 0 auto; }
  .solution-page-template .section { padding: 36px 0; overflow: hidden; }
  .solution-page-template [data-reveal] { opacity: 0; transform: translateY(34px); transition: opacity 0.75s ease, transform 0.75s ease; transition-delay: var(--reveal-delay, 0ms); }
  .solution-page-template [data-reveal].is-visible { opacity: 1; transform: translateY(0); }
  .solution-page-template .eyebrow { display: inline-flex; align-items: center; gap: 10px; padding: 7px 14px; border-radius: 999px; background: linear-gradient(135deg, rgba(29, 155, 232, 0.1), rgba(139, 92, 246, 0.08)); color: #1d9be8; font-size: var(--text-xs); font-weight: var(--font-weight-heading); letter-spacing: 0.12em; text-transform: uppercase; }
  .solution-page-template .eyebrow::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: linear-gradient(135deg, #3bb54a, #8b5cf6); }
  .solution-page-template .section-head { max-width: 100%; margin-bottom: 22px; }
  .solution-page-template .section-head h2 { margin: 14px 0 10px; font-size: clamp(1.85rem, 3.1vw, 3.2rem); line-height: 1.08; letter-spacing: 0; white-space: normal; overflow-wrap: break-word; }
  .solution-page-template .section-head p { margin: 0; color: #5f7188; line-height: 1.78; font-size: 1rem; }
  .solution-page-template .section-head p + p { margin-top: 10px; }
  .solution-page-template .topbar { position: sticky; top: 0; z-index: 40; backdrop-filter: blur(14px); background: rgba(249, 252, 255, 0.95); border-bottom: 1px solid rgba(18, 34, 53, 0.05); }
  .solution-page-template .nav-shell { min-height: 82px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
  .solution-page-template .brand { display: flex; align-items: center; gap: 12px; font-weight: 800; font-size: 1.08rem; text-decoration: none; color: inherit; }
  .solution-page-template .brand-mark { width: 42px; height: 42px; border-radius: 14px; display: grid; place-items: center; color: #fff; background: linear-gradient(135deg, #1d9be8 0%, #3bb54a 100%); box-shadow: 0 14px 30px rgba(29, 155, 232, 0.22); }
  .solution-page-template .nav { display: flex; align-items: center; gap: 8px; }
  .solution-page-template .nav a { padding: 10px 12px; border-radius: 12px; color: #5f7188; font-size: 0.93rem; font-weight: 700; text-decoration: none; }
  .solution-page-template .nav a:hover, .solution-page-template .nav a.active { color: #122235; background: rgba(29, 155, 232, 0.08); }
  .solution-page-template .button { display: inline-flex; align-items: center; justify-content: center; min-height: 46px; padding: 0 20px; border-radius: 14px; border: 1px solid transparent; font-size: 0.93rem; font-weight: 800; transition: transform 0.2s ease, box-shadow 0.2s ease; text-decoration: none; }
  .solution-page-template .button:hover { transform: translateY(-2px); }
  .solution-page-template .button-primary { background: linear-gradient(135deg, #1d9be8 0%, #3bb54a 100%); color: #fff; box-shadow: 0 16px 30px rgba(29, 155, 232, 0.22); }
  .solution-page-template .button-secondary { background: rgba(255, 255, 255, 0.92); color: #122235; border-color: rgba(226, 232, 240, 1); }

  /* Hero — same padding/layout as ServicePage */
  .solution-page-template .hero { padding: 42px 0 38px; }
  .solution-page-template .hero-shell { display: grid; gap: 22px; }
  .solution-page-template .hero-main { padding: 0; }
  .solution-page-template .hero-grid { display: grid; grid-template-columns: minmax(0, 0.95fr) minmax(360px, 1.05fr); gap: 46px; align-items: center; }
  .solution-page-template .hero-copy { min-width: 0; }
  .solution-page-template .hero-meta { display: flex; align-items: center; justify-content: space-between; gap: 18px; margin-bottom: 18px; }
  .solution-page-template .hero-meta-links { display: flex; flex-wrap: wrap; gap: 10px; color: #5f7188; font-size: 0.9rem; font-weight: 700; }
  .solution-page-template .hero-meta-links a { padding: 8px 12px; border-radius: 999px; background: rgba(255, 255, 255, 0.72); border: 1px solid rgba(29, 155, 232, 0.12); text-decoration: none; color: inherit; }
  .solution-page-template .hero-main h1 { margin: 18px 0 14px; font-size: clamp(2.3rem, 4.0vw, 4.5rem); line-height: 0.97; letter-spacing: -0.04em; max-width: 760px; }
  .solution-page-template .hero-main .lead { margin: 0; max-width: 720px; color: #5f7188; line-height: 1.86; }
  .solution-page-template .hero-main .support { margin-top: 14px; color: #26415e; font-size: 0.95rem; font-weight: 700; }
  .solution-page-template .hero-actions { display: flex; flex-wrap: wrap; gap: 14px; margin: 28px 0 22px; }
  .solution-page-template .hero-summary { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(260px, 0.8fr); gap: 20px; align-items: start; }
  .solution-page-template .hero-note { padding: 18px; border-radius: 18px; background: rgba(255, 255, 255, 0.84); border: 1px solid rgba(29, 155, 232, 0.12); }
  .solution-page-template .hero-note strong { display: block; margin-bottom: 6px; font-size: 0.96rem; }
  .solution-page-template .hero-band { display: block; }
  .solution-page-template .hero-band-solo { grid-template-columns: 1fr; }
  .solution-page-template .hero-visual { min-height: 430px; border-radius: 8px; background: url("https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80") center/cover; }
  .solution-page-template .hero-visual h3 { margin: 0 0 10px; font-size: 1.18rem; }
  .solution-page-template .hero-visual p { margin: 0; max-width: 280px; line-height: 1.72; color: rgba(255, 255, 255, 0.84); }
  .solution-page-template .hero-capability-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 18px; }
  .solution-page-template .hero-capability { padding: 22px; border-radius: 26px; background: linear-gradient(180deg, rgba(255, 255, 255, 0.96) 0%, rgba(249, 252, 255, 0.94) 100%); border: 1px solid rgba(18, 34, 53, 0.08); box-shadow: 0 16px 36px rgba(13, 28, 48, 0.08); }
  .solution-page-template .hero-capability:nth-child(1) { background: linear-gradient(180deg, rgba(223, 241, 255, 0.9) 0%, rgba(255, 255, 255, 0.96) 100%); }
  .solution-page-template .hero-capability:nth-child(2) { background: linear-gradient(180deg, rgba(227, 247, 229, 0.86) 0%, rgba(255, 255, 255, 0.96) 100%); }
  .solution-page-template .hero-capability:nth-child(3) { background: linear-gradient(180deg, rgba(239, 233, 255, 0.9) 0%, rgba(255, 255, 255, 0.96) 100%); }
  .solution-page-template .hero-capability:nth-child(4) { background: linear-gradient(180deg, rgba(255, 243, 226, 0.86) 0%, rgba(255, 255, 255, 0.96) 100%); }
  .solution-page-template .hero-capability strong { display: block; margin-bottom: 6px; font-size: 1rem; font-weight: 800 !important; }
  .solution-page-template .hero-capability span { display: block; color: #5f7188; line-height: 1.72; white-space: pre-line; }

  /* Story band */
  .solution-page-template .story-band { display: grid; grid-template-columns: minmax(0, 1fr) minmax(300px, 0.8fr); gap: 26px; align-items: center; padding: 32px; border-radius: 32px; background: linear-gradient(180deg, #0f1a2a 0%, #25325d 52%, #15253c 100%); color: #fff; box-shadow: 0 28px 70px rgba(13, 28, 48, 0.12); }
  .solution-page-template .story-band h2 { margin: 0 0 12px; font-size: clamp(1.8rem, 3vw, 2.6rem); line-height: 1.1; letter-spacing: -0.04em; }
  .solution-page-template .story-band p { margin: 0; color: rgba(255, 255, 255, 0.8); line-height: 1.8; }
  .solution-page-template .story-cards { display: grid; gap: 12px; }
  .solution-page-template .story-card { padding: 18px; border-radius: 18px; background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.08); color: rgba(255, 255, 255, 0.86); }

  /* Definition band — renamed from dark-service-band to match solution page semantics */
  .solution-page-template .definition-band { display: grid; grid-template-columns: minmax(0, 1fr) minmax(320px, 0.82fr); gap: 34px; align-items: center; padding: 54px 58px; border-radius: 32px; background: linear-gradient(135deg, #102037 0%, #1f3158 100%); color: #fff; box-shadow: 0 28px 70px rgba(13, 28, 48, 0.16); }
  .solution-page-template .definition-band h2 { margin: 0 0 18px; max-width: 650px; font-size: clamp(1.85rem, 3.1vw, 3.2rem); line-height: 1.08; letter-spacing: 0; }
  .solution-page-template .definition-band p { margin: 0; color: rgba(255, 255, 255, 0.84); line-height: 1.78; font-size: 1.05rem; }
  .solution-page-template .definition-band p + p { margin-top: 12px; }
  .solution-page-template .definition-card { padding: 20px 22px; border-radius: 18px; background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.1); color: rgba(255, 255, 255, 0.9); line-height: 1.6; font-weight: 650; }
  .solution-page-template .definition-band :where(h2, h3, h4, p, li, span, strong, div) { color: #fff !important; }
  .solution-page-template .definition-band p,
  .solution-page-template .definition-card { color: #fff; }
  .solution-page-template .definition-band h2 { max-width: 650px; white-space: normal; }

  /* Capability list */
  .solution-page-template .capability-list-panel { padding: 46px 52px; border-radius: 8px; background: rgba(255, 255, 255, 0.72); border: 1px solid rgba(18, 34, 53, 0.08); }
  .solution-page-template .capability-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px 48px; margin-top: 28px; }
  .solution-page-template .capability-list-row { display: grid; grid-template-columns: 72px minmax(0, 1fr); gap: 20px; align-items: center; }
  .solution-page-template .capability-list-icon { width: 72px; height: 72px; border-radius: 10px; display: grid; place-items: center; background: #d8c8ed; }
  .solution-page-template .capability-list-row:nth-child(2) .capability-list-icon { background: #ccefe9; }
  .solution-page-template .capability-list-row:nth-child(3) .capability-list-icon { background: #f4dbe3; }
  .solution-page-template .capability-list-row:nth-child(4) .capability-list-icon { background: #dcecff; }
  .solution-page-template .capability-list-row h3 { margin: 0; font-size: clamp(0.98rem); line-height: 1.28; font-weight: 400; letter-spacing: 0; }

  /* Platform engineering layout */
  .solution-page-template .platform-engineering-layout { display: grid; grid-template-columns: minmax(320px, 0.92fr) minmax(0, 1.4fr); gap: 52px; align-items: center; }
  .solution-page-template .platform-engineering-copy { min-height: 300px; display: grid; align-content: center; gap: 22px; padding: 42px 46px; border-radius: 8px; background: rgba(255, 255, 255, 0.86); border: 1px solid rgba(18, 34, 53, 0.08); box-shadow: 0 24px 60px rgba(13, 28, 48, 0.08); }
  .solution-page-template .platform-engineering-copy p { margin: 0; font-size: clamp(0.98rem); line-height: 1.55; font-weight: 400; }
  .solution-page-template .platform-engineering-points { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 54px 72px; }
  .solution-page-template .platform-engineering-point { display: grid; grid-template-columns: 94px minmax(0, 1fr); gap: 24px; align-items: start; }
  .solution-page-template .platform-engineering-icon { width: 94px; height: 94px; border-radius: 12px; display: grid; place-items: center; background: rgba(255, 255, 255, 0.9); box-shadow: 0 18px 42px rgba(13, 28, 48, 0.08); color: #df2f35; }
  .solution-page-template .platform-engineering-icon svg { color: #df2f35; }
  .solution-page-template .platform-engineering-point h3 { margin: 4px 0 0; font-size: clamp(0.98rem); line-height: 1.2; font-weight: 400; letter-spacing: 0; }

  /* K-Nest strip */
  .solution-page-template .knest-strip-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 56px; align-items: start; margin-top: 34px; }
  .solution-page-template .knest-strip-item { display: grid; justify-items: center; gap: 22px; text-align: center; }
  .solution-page-template .knest-strip-icon { min-height: 76px; display: grid; place-items: center; }
  .solution-page-template .knest-strip-icon svg { color: #000; }
  .solution-page-template .knest-strip-line { width: 112px; height: 2px; background: #1d9be8; }
  .solution-page-template .knest-strip-item h3 { max-width: 360px; margin: 0; font-size: clamp(1.12rem); line-height: 1.28; font-weight: 400; letter-spacing: 0; }

  /* Business impact orbit */
  .solution-page-template .impact-orbit-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 46px; align-items: start; margin-top: 34px; }
  .solution-page-template .impact-orbit-item { display: grid; justify-items: center; gap: 24px; text-align: center; }
  .solution-page-template .impact-orbit-icon { width: 142px; height: 142px; border-radius: 999px; display: grid; place-items: center; border: 1px solid var(--impact-stroke); background: rgba(255, 255, 255, 0.54); }
  .solution-page-template .impact-orbit-icon-inner { width: 112px; height: 112px; border-radius: 999px; display: grid; place-items: center; background: var(--impact-fill); color: var(--impact-color); }
  .solution-page-template .impact-orbit-icon svg { color: var(--impact-color); }
  .solution-page-template .impact-orbit-item:nth-child(1) { --impact-fill: #fff0cf; --impact-color: #d97706; --impact-stroke: #f5bf52; }
  .solution-page-template .impact-orbit-item:nth-child(2) { --impact-fill: #dcf0fc; --impact-color: #1684c7; --impact-stroke: #9fd4fb; }
  .solution-page-template .impact-orbit-item:nth-child(3) { --impact-fill: #d9f4df; --impact-color: #23803d; --impact-stroke: #98ddb0; }
  .solution-page-template .impact-orbit-item:nth-child(4) { --impact-fill: #eadcfb; --impact-color: #8252d8; --impact-stroke: #c8a8ff; }
  .solution-page-template .impact-orbit-item h3 { margin: 0; font-size: clamp(0.98rem); line-height: 1.25; font-weight: 700; letter-spacing: 0; }

  /* Grids */
  .solution-page-template .grid-2, .solution-page-template .grid-3, .solution-page-template .grid-4 { display: grid; gap: 22px; }
  .solution-page-template .grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .solution-page-template .grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .solution-page-template .grid-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }

  /* Image cards */
  .solution-page-template .image-card-grid { display: grid; gap: 22px; }
  .solution-page-template .image-card-grid.count-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .solution-page-template .image-card-grid.count-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }

  /* Cards */
  .solution-page-template .card { padding: 26px; border-radius: 24px; background: linear-gradient(180deg, rgba(255, 255, 255, 0.98) 0%, rgba(249, 252, 255, 0.94) 100%); border: 1px solid rgba(18, 34, 53, 0.08); box-shadow: 0 16px 36px rgba(13, 28, 48, 0.08); }
  .solution-page-template .card h3 { margin: 14px 0 10px; font-size: 1.14rem; font-weight: 400 !important; }
  .solution-page-template .card h3:first-child { margin-top: 0; }
  .solution-page-template .card p + p { margin-top: 10px; }
  .solution-page-template .card p, .solution-page-template .card li { margin: 0; color: #5f7188; line-height: 1.74; font-size: 1rem; }
  .solution-page-template .card-blue { background: linear-gradient(180deg, rgba(223, 241, 255, 0.9) 0%, rgba(255, 255, 255, 0.96) 100%); }
  .solution-page-template .card-green { background: linear-gradient(180deg, rgba(227, 247, 229, 0.86) 0%, rgba(255, 255, 255, 0.96) 100%); }
  .solution-page-template .card-purple { background: linear-gradient(180deg, rgba(239, 233, 255, 0.9) 0%, rgba(255, 255, 255, 0.96) 100%); }
  .solution-page-template .card-amber { background: linear-gradient(180deg, rgba(255, 243, 226, 0.86) 0%, rgba(255, 255, 255, 0.96) 100%); }
  .solution-page-template .image-card { display: flex; flex-direction: column; min-height: 100%; }
  .solution-page-template .image-card .resource-tag { align-self: flex-start; display: inline-flex; margin-bottom: 18px; padding: 7px 14px; border-radius: 999px; background: linear-gradient(135deg, rgba(29, 155, 232, 0.14), rgba(139, 92, 246, 0.14)); color: #1d9be8; font-size: 0.75rem; font-weight: 900; letter-spacing: 0.08em; text-transform: uppercase; }
  .solution-page-template .image-card h3 { margin-top: 0; }
  .solution-page-template .image-card p { margin-bottom: 22px; }
  .solution-page-template .image-card-media { width: 100%; min-height: 180px; margin-top: auto; border-radius: 18px; background-size: cover; background-position: center; }

  /* Feature section */
  .solution-page-template .feature-head { max-width: 920px; margin-bottom: 22px; }
  .solution-page-template .feature-head h2 { margin: 14px 0 0; font-size: clamp(1.85rem, 3.1vw, 3.2rem); line-height: 1.08; letter-spacing: 0; }
  .solution-page-template .feature-head p { margin: 12px 0 0; color: #5f7188; line-height: 1.72; font-size: 1rem; }
  .solution-page-template .feature-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 22px; }
  .solution-page-template .feature-card { min-height: 190px; padding: 30px 32px; border-radius: 22px; }
  .solution-page-template .feature-card h3 { margin: 0 0 14px; font-size: clamp(1.32rem, 2vw, 1.72rem); line-height: 1.14; letter-spacing: -0.02em; }
  .solution-page-template .feature-card p { color: #122235; font-size: 0.96rem; line-height: 1.5; }

  /* Why section */
  .solution-page-template .why-head { max-width: 860px; margin-bottom: 22px; }
  .solution-page-template .why-head h2 { margin: 0 0 14px; font-size: clamp(1.85rem, 3.1vw, 3.2rem); line-height: 1.08; letter-spacing: 0; }
  .solution-page-template .section-head h2,
  .solution-page-template .feature-head h2,
  .solution-page-template .why-head h2,
  .solution-page-template .definition-band h2 { max-width: none; white-space: normal; font-size: clamp(1.85rem, 3.1vw, 3.2rem); }
  .solution-page-template .why-head p { margin: 0; color: #5f7188; font-size: 1.08rem; line-height: 1.72; }
  .solution-page-template .why-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 22px; }
  .solution-page-template .why-card { min-height: 220px; padding: 0; border-radius: 22px; background: transparent; border: 0; box-shadow: none; perspective: 1200px; }
  .solution-page-template .why-card-inner { position: relative; min-height: 220px; border-radius: 22px; transform-style: preserve-3d; transition: transform 0.7s ease; }
  .solution-page-template .why-card:hover .why-card-inner,
  .solution-page-template .why-card:focus-within .why-card-inner { transform: rotateY(180deg); }
  .solution-page-template .why-card-face { position: absolute; inset: 0; display: grid; align-content: center; justify-items: center; padding: 34px 30px; border-radius: 22px; border: 1px solid rgba(18, 34, 53, 0.08); box-shadow: 0 16px 36px rgba(13, 28, 48, 0.08); backface-visibility: hidden; overflow: hidden; }
  .solution-page-template .why-card-front { background: linear-gradient(180deg, rgba(255, 255, 255, 0.98) 0%, rgba(249, 252, 255, 0.94) 100%); }
  .solution-page-template .why-card-back { align-content: start; justify-items: start; background: linear-gradient(180deg, rgba(255, 255, 255, 0.98) 0%, rgba(249, 252, 255, 0.94) 100%); transform: rotateY(180deg); }
  .solution-page-template .why-card.card-blue .why-card-front, .solution-page-template .why-card.card-blue .why-card-back { background: linear-gradient(180deg, rgba(223, 241, 255, 0.9) 0%, rgba(255, 255, 255, 0.96) 100%); }
  .solution-page-template .why-card.card-green .why-card-front, .solution-page-template .why-card.card-green .why-card-back { background: linear-gradient(180deg, rgba(227, 247, 229, 0.86) 0%, rgba(255, 255, 255, 0.96) 100%); }
  .solution-page-template .why-card.card-purple .why-card-front, .solution-page-template .why-card.card-purple .why-card-back { background: linear-gradient(180deg, rgba(239, 233, 255, 0.9) 0%, rgba(255, 255, 255, 0.96) 100%); }
  .solution-page-template .why-card.card-amber .why-card-front, .solution-page-template .why-card.card-amber .why-card-back { background: linear-gradient(180deg, rgba(255, 243, 226, 0.86) 0%, rgba(255, 255, 255, 0.96) 100%); }
  .solution-page-template .why-number { width: 56px; height: 56px; display: grid; place-items: center; margin-bottom: 28px; border-radius: 18px; background: rgba(255, 255, 255, 0.5); font-size: 1.25rem; font-weight: 900; color: #0d72c5; }
  .solution-page-template .why-card:nth-child(2) .why-number { color: #23803d; }
  .solution-page-template .why-card:nth-child(3) .why-number { color: #7a4de8; }
  .solution-page-template .why-card:nth-child(4) .why-number { color: #d97706; }
  .solution-page-template .why-card h3 { margin: 0 0 18px; font-size: clamp(1.2rem, 1.7vw, 1.48rem); line-height: 1.18; letter-spacing: -0.03em; font-weight: 400 !important; }
  .solution-page-template .why-card-front h3 { margin: 0; text-align: center; font-weight: 400 !important; }
  .solution-page-template .why-card p { color: #5f7188; font-size: 1.02rem; line-height: 1.6; font-weight: 400 !important; }

  /* Icon wrapper */
  .solution-page-template .icon { width: 50px; height: 50px; border-radius: 16px; display: grid; place-items: center; font-weight: 800; margin-bottom: 6px; }

  /* List */
  .solution-page-template .list { list-style: none; margin: 0; padding: 0; }
  .solution-page-template .list li { position: relative; padding-left: 16px; line-height: 1.74; color: #5f7188; margin-top: 10px; font-size: 1rem; }
  .solution-page-template .list li:first-child { margin-top: 0; }
  .solution-page-template .list li::before { content: ""; position: absolute; left: 0; top: 10px; width: 6px; height: 6px; border-radius: 50%; background: #3bb54a; }

  /* Use cases */
  .solution-page-template .usecase-band { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(320px, 1.1fr); gap: 26px; align-items: center; }
  .solution-page-template .usecase-panel { min-height: 390px; padding: 22px; border-radius: 28px; background: linear-gradient(180deg, #1699e0 0%, #8b5cf6 42%, #123654 100%); box-shadow: 0 28px 70px rgba(13, 28, 48, 0.12); }
  .solution-page-template .usecase-frame { height: 100%; padding: 16px; border-radius: 20px; background: #fff; }
  .solution-page-template .frame-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
  .solution-page-template .dots { display: flex; gap: 8px; }
  .solution-page-template .dots span { width: 8px; height: 8px; border-radius: 50%; background: #b7c8de; }
  .solution-page-template .frame-grid { display: grid; grid-template-columns: 96px 1fr; gap: 14px; min-height: 290px; }
  .solution-page-template .frame-side { border-radius: 16px; background: #112033; }
  .solution-page-template .frame-main { border-radius: 16px; background: rgba(231, 244, 255, 0.9); padding: 14px; display: grid; gap: 12px; }
  .solution-page-template .mini-boxes { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
  .solution-page-template .box { min-height: 64px; border-radius: 14px; background: #eaf1f8; }

  /* Pills */
  .solution-page-template .pill-wrap { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 12px; }
  .solution-page-template .pill { padding: 12px 16px; border-radius: 999px; background: linear-gradient(135deg, rgba(29, 155, 232, 0.12), rgba(139, 92, 246, 0.12)); color: #1d9be8; font-size: 0.98rem; font-weight: 800; }
  .solution-page-template #use-cases .pill { font-weight: 400; }

  /* Section body/extra copy */
  .solution-page-template .section-body-stack { display: grid; gap: 22px; }
  .solution-page-template .section-extra-copy { margin-top: 28px; display: grid; gap: 10px; color: #5f7188; line-height: 1.76; }
  .solution-page-template .section-extra-copy p { margin: 0; font-size: 1rem; }
  .solution-page-template .support-list { margin-top: 22px; }

  /* FAQ */
  .solution-page-template .faq-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }

  /* Final CTA */
  .solution-page-template .final-cta { padding: 42px; border-radius: 32px; background: linear-gradient(135deg, #1699e0 0%, #3bb54a 100%); color: #fff; text-align: center; box-shadow: 0 28px 70px rgba(13, 28, 48, 0.12); }
  .solution-page-template .final-cta h2 { margin: 16px auto 14px; max-width: 760px; font-size: clamp(2rem, 4vw, 3.1rem); line-height: 1.08; letter-spacing: -0.05em; }
  .solution-page-template .final-cta p { max-width: 700px; margin: 0 auto; color: rgba(255, 255, 255, 0.86); line-height: 1.76; }

  /* Footer */
  .solution-page-template footer { padding: 28px 0 50px; }
  .solution-page-template .footer-shell { display: flex; justify-content: space-between; gap: 24px; align-items: center; padding-top: 22px; border-top: 1px solid rgba(18, 34, 53, 0.08); }
  .solution-page-template .footer-copy { max-width: 660px; color: #5f7188; line-height: 1.72; }
  .solution-page-template .footer-nav { display: flex; flex-wrap: wrap; gap: 16px; color: #5f7188; font-size: 0.92rem; }
  .solution-page-template .footer-nav a { text-decoration: none; color: inherit; }

  /* ── Typography weights — matches ServicePage exactly ── */
  .solution-page-template :where(p, li, span, strong, a, button, h3, h4, h5, h6, .brand, .nav a, .button, .pill) { font-weight: 400 !important; }
  .solution-page-template :where(h1, h2, .section-head h2, .feature-head h2, .why-head h2, .definition-band h2, .final-cta h2) { font-weight: 900 !important; }
  .solution-page-template .eyebrow { font-weight: 700 !important; color: #1d9be8 !important; }

  /* ── Responsive ── */
  @media (max-width: 1120px) {
    .solution-page-template .image-card-grid.count-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .solution-page-template .why-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .solution-page-template .hero-summary,
    .solution-page-template .hero-grid,
    .solution-page-template .story-band,
    .solution-page-template .definition-band,
    .solution-page-template .platform-engineering-layout,
    .solution-page-template .usecase-band,
    .solution-page-template .feature-grid,
    .solution-page-template .knest-strip-grid,
    .solution-page-template .grid-4,
    .solution-page-template .grid-3,
    .solution-page-template .grid-2,
    .solution-page-template .faq-grid { grid-template-columns: 1fr; }
    .solution-page-template .impact-orbit-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 820px) {
    .solution-page-template .nav { display: none; }
  }
  @media (max-width: 720px) {
    .solution-page-template .section { padding: 24px 0; }
    .solution-page-template .container { width: min(100% - 24px, var(--container)); }
    .solution-page-template .nav-shell,
    .solution-page-template .hero-actions { flex-direction: column; align-items: stretch; }
    .solution-page-template .button { width: 100%; }
    .solution-page-template .hero-main,
    .solution-page-template .card,
    .solution-page-template .story-band,
    .solution-page-template .definition-band,
    .solution-page-template .hero-capability,
    .solution-page-template .final-cta { padding: 24px; }
    .solution-page-template .image-card-grid.count-3,
    .solution-page-template .image-card-grid.count-4 { grid-template-columns: 1fr; }
    .solution-page-template .why-grid { grid-template-columns: 1fr; }
    .solution-page-template .hero-meta,
    .solution-page-template .hero-capability-grid,
    .solution-page-template .frame-grid,
    .solution-page-template .mini-boxes { grid-template-columns: 1fr; }
    .solution-page-template .hero-visual { min-height: 300px; }
    .solution-page-template .capability-list-panel { padding: 24px; }
    .solution-page-template .capability-list { grid-template-columns: 1fr; gap: 24px; }
    .solution-page-template .capability-list-row { grid-template-columns: 60px minmax(0, 1fr); gap: 16px; }
    .solution-page-template .capability-list-icon { width: 60px; height: 60px; border-radius: 8px; }
    .solution-page-template .platform-engineering-layout { gap: 24px; }
    .solution-page-template .platform-engineering-copy { min-height: auto; padding: 26px; }
    .solution-page-template .platform-engineering-points { grid-template-columns: 1fr; gap: 22px; }
    .solution-page-template .platform-engineering-point { grid-template-columns: 72px minmax(0, 1fr); gap: 16px; }
    .solution-page-template .platform-engineering-icon { width: 72px; height: 72px; }
    .solution-page-template .knest-strip-grid { gap: 34px; }
    .solution-page-template .knest-strip-item { gap: 16px; }
    .solution-page-template .impact-orbit-grid { grid-template-columns: 1fr; gap: 34px; }
    .solution-page-template .impact-orbit-icon { width: 118px; height: 118px; }
    .solution-page-template .impact-orbit-icon-inner { width: 92px; height: 92px; }
    .solution-page-template .section-head h2,
    .solution-page-template .feature-head h2,
    .solution-page-template .why-head h2,
    .solution-page-template .definition-band h2 { font-size: clamp(1.3rem, 7vw, 2rem); white-space: normal; }
  }
  @media (prefers-reduced-motion: reduce) {
    .solution-page-template [data-reveal] { opacity: 1; transform: none; transition: none; }
    .solution-page-template .why-card-inner { transform: none; transition: none; }
    .solution-page-template .why-card:hover .why-card-inner,
    .solution-page-template .why-card:focus-within .why-card-inner { transform: none; }
    .solution-page-template .why-card-face { position: static; backface-visibility: visible; }
    .solution-page-template .why-card-back { transform: none; margin-top: 12px; }
  }
`;

// ─────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────

export function SolutionPage(props: SolutionPageProps) {
  const { content, locale } = props;
  const demo = useRequestDemoContext();

  const heroCapabilities = getHeroCapabilities(content);
  const useCaseSection = findSection(content, "use cases") || findSection(content, "common use cases");
  const genericSections = content.sections
    .slice(1)
    .filter((section) => hasSectionContent(section) && !isUseCaseSection(section));

  React.useEffect(() => {
    const revealItems = Array.from(
      document.querySelectorAll<HTMLElement>(".solution-page-template [data-reveal]")
    );

    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, [content]);

  const getCardColor = (index: number) => {
    const colors = ["card-blue", "card-green", "card-purple", "card-amber"];
    return colors[index % colors.length];
  };

  return (
    <main className="solution-page-template">
      <style jsx global>{globalStyles}</style>

      {/* ── Hero ── */}
      <section className="hero" id="overview" data-reveal>
        <div className="container">
          <div className="hero-shell">
            <div className="hero-main">
              <div className="hero-grid">
                <div className="hero-copy" data-reveal style={{ "--reveal-delay": "80ms" } as React.CSSProperties}>
                  <div className="hero-meta">
                    <span className="eyebrow">{content.hero.headline || "Solution 01"}</span>
                  </div>
                  <h1>{content.hero.headline}</h1>
                  <p className="lead">{content.hero.subheadline}</p>
                  {content.hero.trustBadge && <p className="support">{content.hero.trustBadge}</p>}
                  <div className="hero-actions">

                    <button onClick={() => demo.open(content.hero.headline)} className="button button-primary" style={{ color: "#ffffff" }}>
                      {content.hero.ctas?.[0] || "Talk to an Expert"}
                    </button>
                    <Link href={`/${locale}/product/K-Nest-LMS/`} className="button button-secondary">
                      {content.hero.ctas?.[1] || "Back to Solutions"}
                    </Link>
                  </div>
                </div>
                <div
                  className="hero-visual"
                  data-reveal
                  style={{
                    "--reveal-delay": "180ms",
                    backgroundImage: `url("${content.hero.image}")`,
                  } as React.CSSProperties}
                  aria-label={content.hero.headline}
                  role="img"
                />
              </div>
            </div>

            <div className={heroCapabilities.length > 0 ? "hero-band" : "hero-band hero-band-solo"}>
              {heroCapabilities.length > 0 && (
                <div className="hero-capability-grid">
                  {heroCapabilities.map((item, idx) => (
                    <div
                      key={idx}
                      className="hero-capability"
                      data-reveal
                      style={{ "--reveal-delay": `${idx * 90}ms` } as React.CSSProperties}
                    >
                      <strong>{item.title}</strong>
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Generic sections ── */}
      {genericSections.map((section, sectionIndex) => {
        const sectionCopyParagraphs = getCopyParagraphs(section.paragraphs);
        const sectionBulletParagraphs = getBulletParagraphs(section.paragraphs);
        const sectionList = getVisibleItems(section.list);
        const sectionList1 = getVisibleItems(section.list1);
        const afterParagraphs = getVisibleItems(getParagraphAfter(section));
        const definitionItems = sectionList.length > 0 ? sectionList : sectionBulletParagraphs;
        const sectionImages = getVisibleItems(section.images);
        const visualCardItems = sectionList.length > 0 ? sectionList : sectionBulletParagraphs;
        const hasImageCards = sectionImages.length > 0 && visualCardItems.length > 0;
        const whyMarkerIndex = sectionCopyParagraphs.findIndex((paragraph) =>
          paragraph.toLowerCase().includes("with 4edge")
        );
        const paragraphWhyItems =
          whyMarkerIndex >= 0 ? sectionCopyParagraphs.slice(whyMarkerIndex + 1) : [];
        const whyIntroParagraphs =
          whyMarkerIndex >= 0
            ? sectionCopyParagraphs.slice(0, whyMarkerIndex)
            : sectionCopyParagraphs;
        const whyItems = definitionItems.length > 0 ? definitionItems : paragraphWhyItems;

        // Definition band (dark)
        if (isDefinitionSection(section)) {
          return (
            <section
              key={sectionIndex}
              className="section"
              id={getSectionId(section.heading)}
              data-reveal
            >
              <div className="container">
                <div className="definition-band" data-reveal>
                  <div>
                    <h2>{section.heading}</h2>
                    {sectionCopyParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  {definitionItems.length > 0 && (
                    <div className="story-cards">
                      {definitionItems.map((item, idx) => (
                        <div
                          key={idx}
                          className="definition-card"
                          data-reveal
                          style={{ "--reveal-delay": `${idx * 80}ms` } as React.CSSProperties}
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {afterParagraphs.length > 0 && (
                  <div className="section-extra-copy" data-reveal>
                    {afterParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        }

        // K-Nest LMS strip
        if (isKnestLmsStripSection(section) && definitionItems.length > 0) {
          return (
            <section
              key={sectionIndex}
              className="section"
              id={getSectionId(section.heading)}
              data-reveal
            >
              <div className="container">
                <div className="feature-head" data-reveal>
                  <span className="eyebrow">{section.heading}</span>
                  <h2>{getFeatureHeading(section.heading)}</h2>
                  {sectionCopyParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="knest-strip-grid">
                  {definitionItems.map((item, itemIndex) => {
                    const IconComponent = getSectionIcon(section.heading, itemIndex);
                    return (
                      <article
                        key={itemIndex}
                        className="knest-strip-item"
                        data-reveal
                        style={{ "--reveal-delay": `${itemIndex * 90}ms` } as React.CSSProperties}
                      >
                        <div className="knest-strip-icon">
                          <IconComponent size={58} strokeWidth={1.9} />
                        </div>
                        <span className="knest-strip-line" aria-hidden="true"></span>
                        <h3>{item}</h3>
                      </article>
                    );
                  })}
                </div>

                {afterParagraphs.length > 0 && (
                  <div className="section-extra-copy" data-reveal>
                    {afterParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        }

        // Three-point feature section
        if (isThreePointFeatureSection(section, definitionItems)) {
          return (
            <section
              key={sectionIndex}
              className="section"
              id={getSectionId(section.heading)}
              data-reveal
            >
              <div className="container">
                <div className="feature-head" data-reveal>
                  <span className="eyebrow">{section.heading}</span>
                  <h2>{getFeatureHeading(section.heading)}</h2>
                  {sectionCopyParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="feature-grid">
                  {definitionItems.map((item, itemIndex) => {
                    const card = getCardContent(item);
                    return (
                      <article
                        key={itemIndex}
                        className={`card feature-card ${getCardColor(itemIndex)}`}
                        data-reveal
                        style={{ "--reveal-delay": `${itemIndex * 90}ms` } as React.CSSProperties}
                      >
                        <h3>{card.title}</h3>
                        {card.description && <p>{card.description}</p>}
                      </article>
                    );
                  })}
                </div>

                {afterParagraphs.length > 0 && (
                  <div className="section-extra-copy" data-reveal>
                    {afterParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        }

        // Why 4Edge section
        if (isWhySection(section) && whyItems.length > 0) {
          return (
            <section
              key={sectionIndex}
              className="section"
              id={getSectionId(section.heading)}
              data-reveal
            >
              <div className="container">
                <div className="why-head" data-reveal>
                  <span className="eyebrow">{section.heading}</span>
                  <h2>{section.heading}</h2>
                  {whyIntroParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="why-grid">
                  {whyItems.slice(0, 4).map((item, itemIndex) => {
                    const card = getCardContent(item);
                    const IconComponent = getSectionIcon(section.heading, itemIndex);
                    return (
                      <article
                        key={itemIndex}
                        className={`why-card ${getCardColor(itemIndex)}`}
                        data-reveal
                        style={{ "--reveal-delay": `${itemIndex * 90}ms` } as React.CSSProperties}
                      >
                        <div className="why-card-inner" tabIndex={0}>
                          <div className="why-card-face why-card-front">
                            <div className="why-number">
                              <IconComponent size={34} />
                            </div>
                          </div>
                          <div className="why-card-face why-card-back">
                            <h3>{card.title}</h3>
                            {card.description && <p>{card.description}</p>}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        }

        // Capability list section
        if (isCapabilityListSection(section) && sectionList.length > 0) {
          return (
            <section
              key={sectionIndex}
              className="section"
              id={getSectionId(section.heading)}
              data-reveal
            >
              <div className="container">
                <div className="capability-list-panel" data-reveal>
                  <div className="section-head">
                    <span className="eyebrow">{section.heading}</span>
                    <h2>{section.heading}</h2>
                    {sectionCopyParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="capability-list">
                    {sectionList.map((item, itemIndex) => {
                      const IconComponent = getSectionIcon(section.heading, itemIndex);
                      return (
                        <article
                          key={itemIndex}
                          className="capability-list-row"
                          data-reveal
                          style={{ "--reveal-delay": `${itemIndex * 90}ms` } as React.CSSProperties}
                        >
                          <div className="capability-list-icon">
                            <IconComponent size={26} strokeWidth={2.2} />
                          </div>
                          <h3>{item}</h3>
                        </article>
                      );
                    })}
                  </div>
                </div>

                {afterParagraphs.length > 0 && (
                  <div className="section-extra-copy" data-reveal>
                    {afterParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        }

        // Platform engineering section
        if (isPlatformEngineeringSection(section) && sectionCopyParagraphs.length > 2) {
          const introParagraphs = sectionCopyParagraphs.slice(0, 2);
          const pointParagraphs = sectionCopyParagraphs.slice(2);

          return (
            <section
              key={sectionIndex}
              className="section"
              id={getSectionId(section.heading)}
              data-reveal
            >
              <div className="container">
                <div className="section-head" data-reveal>
                  <span className="eyebrow">{section.heading}</span>
                  <h2>{section.heading}</h2>
                </div>

                <div className="platform-engineering-layout">
                  <div className="platform-engineering-copy" data-reveal>
                    {introParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="platform-engineering-points">
                    {pointParagraphs.map((paragraph, itemIndex) => {
                      const IconComponent = getSectionIcon(section.heading, itemIndex);
                      return (
                        <article
                          key={itemIndex}
                          className="platform-engineering-point"
                          data-reveal
                          style={{ "--reveal-delay": `${itemIndex * 90}ms` } as React.CSSProperties}
                        >
                          <div className="platform-engineering-icon">
                            <IconComponent size={32} strokeWidth={2.2} />
                          </div>
                          <h3>{paragraph}</h3>
                        </article>
                      );
                    })}
                  </div>
                </div>

                {afterParagraphs.length > 0 && (
                  <div className="section-extra-copy" data-reveal>
                    {afterParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        }

        // Business impact section
        if (isBusinessImpactSection(section) && sectionList.length > 0) {
          return (
            <section
              key={sectionIndex}
              className="section"
              id={getSectionId(section.heading)}
              data-reveal
            >
              <div className="container">
                <div className="section-head" data-reveal>
                  <span className="eyebrow">{section.heading}</span>
                  <h2>{section.heading}</h2>
                  {sectionCopyParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="impact-orbit-grid">
                  {sectionList.map((item, itemIndex) => {
                    const IconComponent = getSectionIcon(section.heading, itemIndex);
                    return (
                      <article
                        key={itemIndex}
                        className="impact-orbit-item"
                        data-reveal
                        style={{ "--reveal-delay": `${itemIndex * 90}ms` } as React.CSSProperties}
                      >
                        <div className="impact-orbit-icon">
                          <div className="impact-orbit-icon-inner">
                            <IconComponent size={42} strokeWidth={2.2} />
                          </div>
                        </div>
                        <h3>{item}</h3>
                      </article>
                    );
                  })}
                </div>

                {afterParagraphs.length > 0 && (
                  <div className="section-extra-copy" data-reveal>
                    {afterParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        }

        // ── Default generic section ──
        return (
          <section
            key={sectionIndex}
            className="section"
            id={getSectionId(section.heading)}
            data-reveal
          >
            <div className="container">
              <div className="section-head" data-reveal>
                <span className="eyebrow">{section.heading}</span>
                <h2>{section.heading}</h2>
                {sectionCopyParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="section-body-stack">
                {hasImageCards ? (
                  <div className={`image-card-grid count-${Math.min(visualCardItems.length, 4)}`}>
                    {visualCardItems.slice(0, 4).map((item, itemIndex) => {
                      const card = getCardContent(item);
                      return (
                        <article
                          key={itemIndex}
                          className={`card image-card ${getCardColor(itemIndex)}`}
                          data-reveal
                          style={{ "--reveal-delay": `${itemIndex * 90}ms` } as React.CSSProperties}
                        >
                          <h3>{card.title}</h3>
                          {card.description && <p>{card.description}</p>}
                          <div
                            className="image-card-media"
                            style={{
                              backgroundImage: `url("${sectionImages[itemIndex] || sectionImages[0]}")`,
                            }}
                          />
                        </article>
                      );
                    })}
                  </div>
                ) : section.heading === "Gamified Learning Solutions for Better Engagement" ? (
                  <>
                    {(sectionList.length > 0 || sectionBulletParagraphs.length > 0) && (
                      <div className="grid-4">
                        {(sectionList.length > 0 ? sectionList : sectionBulletParagraphs).map(
                          (item, itemIndex) => {
                            const IconComponent = getSectionIcon(section.heading, itemIndex);
                            return (
                              <article
                                key={itemIndex}
                                className={`card ${getCardColor(itemIndex)}`}
                                data-reveal
                                style={{ "--reveal-delay": `${itemIndex * 90}ms` } as React.CSSProperties}
                              >
                                <div className="icon">
                                  <IconComponent size={24} />
                                </div>
                                <h3>{item}</h3>
                              </article>
                            );
                          }
                        )}
                      </div>
                    )}

                    {section.subsections && section.subsections.length > 0 && (
                      <div className="grid-2">
                        {section.subsections.map((subsection, idx) => {
                          const IconComponent = getSectionIcon(section.heading, idx);
                          return (
                            <article
                              key={idx}
                              className={`card ${getCardColor(idx)}`}
                              data-reveal
                              style={{ "--reveal-delay": `${idx * 90}ms` } as React.CSSProperties}
                            >
                              <div className="icon">
                                <IconComponent size={24} />
                              </div>
                              {subsection.title && <h3>{subsection.title}</h3>}
                              {getVisibleParagraphs(subsection.paragraphs).map((paragraph, pIndex) => (
                                <p key={pIndex}>{paragraph}</p>
                              ))}
                              {getVisibleItems(subsection.list).length > 0 && (
                                <ul className="list">
                                  {getVisibleItems(subsection.list).map((item, itemIndex) => (
                                    <li key={itemIndex}>{item}</li>
                                  ))}
                                </ul>
                              )}
                            </article>
                          );
                        })}
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    {section.subsections && section.subsections.length > 0 && (
                      <div className="grid-2">
                        {section.subsections.map((subsection, idx) => {
                          const IconComponent = getSectionIcon(section.heading, idx);
                          return (
                            <article
                              key={idx}
                              className={`card ${getCardColor(idx)}`}
                              data-reveal
                              style={{ "--reveal-delay": `${idx * 90}ms` } as React.CSSProperties}
                            >
                              <div className="icon">
                                <IconComponent size={24} />
                              </div>
                              {subsection.title && <h3>{subsection.title}</h3>}
                              {getVisibleParagraphs(subsection.paragraphs).map((paragraph, pIndex) => (
                                <p key={pIndex}>{paragraph}</p>
                              ))}
                              {getVisibleItems(subsection.list).length > 0 && (
                                <ul className="list">
                                  {getVisibleItems(subsection.list).map((item, itemIndex) => (
                                    <li key={itemIndex}>{item}</li>
                                  ))}
                                </ul>
                              )}
                            </article>
                          );
                        })}
                      </div>
                    )}

                    {(sectionList.length > 0 || sectionBulletParagraphs.length > 0) && (
                      <div className="grid-4">
                        {(sectionList.length > 0 ? sectionList : sectionBulletParagraphs).map(
                          (item, itemIndex) => {
                            const IconComponent = getSectionIcon(section.heading, itemIndex);
                            return (
                              <article
                                key={itemIndex}
                                className={`card ${getCardColor(itemIndex)}`}
                                data-reveal
                                style={{ "--reveal-delay": `${itemIndex * 90}ms` } as React.CSSProperties}
                              >
                                <div className="icon">
                                  <IconComponent size={24} />
                                </div>
                                <h3>{item}</h3>
                              </article>
                            );
                          }
                        )}
                      </div>
                    )}
                  </>
                )}

                {sectionList1.length > 0 && (
                  <div className="pill-wrap support-list" data-reveal>
                    {sectionList1.map((item, idx) => (
                      <span key={idx} className="pill">
                        {item}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {afterParagraphs.length > 0 && (
                <div className="section-extra-copy" data-reveal>
                  {afterParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}

      {/* ── Use Cases ── */}
      {useCaseSection && (
        <section className="section" id="use-cases" data-reveal>
          <div className="container">
            <div className="usecase-band">
              <div className="section-head" data-reveal>
                <span className="eyebrow">Use Cases</span>
                <h2>Common Use Cases</h2>
                {getVisibleParagraphs(useCaseSection.paragraphs).map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
                {getVisibleItems(useCaseSection.list).length > 0 && (
                  <div className="pill-wrap">
                    {getVisibleItems(useCaseSection.list).map((item, idx) => (
                      <span key={idx} className="pill">
                        {item}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div
                className="usecase-panel"
                data-reveal
                style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
              >
                <div className="usecase-frame">
                  <div className="frame-top">
                    <div className="dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                    <strong>{content.hero.headline} view</strong>
                  </div>
                  <div className="frame-grid">
                    <div className="frame-side"></div>
                    <div className="frame-main">
                      <div className="mini-boxes">
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                      </div>
                      <div className="box"></div>
                      <div className="box"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── FAQ ── */}
      <section className="section" id="faq" data-reveal>
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">FAQ</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="faq-grid">
            {content.faqs.map((faq, idx) => (
              <article
                key={idx}
                className={`card ${getCardColor(idx)}`}
                data-reveal
                style={{ "--reveal-delay": `${idx * 90}ms` } as React.CSSProperties}
              >
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default SolutionPage;