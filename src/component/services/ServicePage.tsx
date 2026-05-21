"use client";

import Link from "next/link";
import * as React from "react";
import { useRequestDemo } from "@/src/component/requestDemoModal/useRequestDemo";

import { useRequestDemoContext } from "@/src/component/requestDemoModal/RequestDemoContext";

import { Bot, Users, HeartPulse, Briefcase, Workflow, Sparkles, ShieldCheck, Target, Settings, Layers } from 'lucide-react';

type ServicePageSection = {
  heading: string;
  paragraphs?: string[];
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
  image?: string;
  paragraphAfter?: string[];
  ParagraphAfter?: string[];
  paragraphsAfter?: string[];
};

type ServicePageFaq = {
  question: string;
  answer: string;
};

type ServicePageContent = {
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
  sections: ServicePageSection[];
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
  faqs: ServicePageFaq[];
};

type ServicePageProps = {
  locale: string;
  content: ServicePageContent;
};

const iconMap = {
  Bot,
  Users,
  HeartPulse,
  Briefcase,
  Workflow,
  target: Target,
  settings: Settings,
  layers: Layers,
};

const sectionIconMap: Record<string, React.ElementType[]> = {
  "Gamified Learning Solutions for Better Engagement": [Sparkles, Users, ShieldCheck, HeartPulse],
  "Ready-to-Deploy Microlearning Content Library": [Bot, Users, HeartPulse, Briefcase, Workflow],
};

const fallbackCardIcons: React.ElementType[] = [
  Sparkles,
  Users,
  ShieldCheck,
  HeartPulse,
  Bot,
  Briefcase,
  Workflow,
];

const getSectionIcon = (section: ServicePageSection, index: number) => {
  return sectionIconMap[section.heading]?.[index] || fallbackCardIcons[index % fallbackCardIcons.length];
};

const getParagraphAfter = (section: ServicePageSection): string[] | undefined => {
  return section.ParagraphAfter || section.paragraphAfter || section.paragraphsAfter;
};

const getHeroCapabilities = (content: ServicePageContent) => {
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

  const firstSectionParagraphs = getVisibleParagraphs(content.sections[0]?.paragraphs);
  const introCardOrder = [0, 2, 1];
  const fallbackTitles = ["Overview", "Approach", "Challenge"];

  return [
    ...introCardOrder
      .filter((paragraphIndex) => firstSectionParagraphs[paragraphIndex])
      .map((paragraphIndex, idx) => ({
        title: fallbackTitles[idx],
        text: firstSectionParagraphs[paragraphIndex],
      })),
    ...firstSectionParagraphs.slice(3).map((paragraph) => ({
      title: `Integration `,
      text: paragraph,
    })),
  ];
};

const findSection = (content: ServicePageContent, query: string) => {
  return content.sections.find((section) => section.heading.toLowerCase() === query.toLowerCase());
};

const getVisibleParagraphs = (paragraphs?: string[]) => {
  return paragraphs?.filter((paragraph) => paragraph.trim().length > 0) || [];
};

const getVisibleItems = (items?: string[]) => {
  return items?.filter((item) => item.trim().length > 0) || [];
};

const getSectionId = (heading?: string) => {
  const id = heading?.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return id || undefined;
};

const isUseCaseSection = (section: ServicePageSection) => {
  const heading = section.heading.toLowerCase();
  return heading === "use cases" || heading === "common use cases";
};

const darkBandHeadings = new Set([
  "custom lms development services for enterprises",
  "e-learning content development services",
  "education-based game development services",
  "web application development services",
  "odoo erp implementation services",
]);

const isDarkBandSection = (section: ServicePageSection) => {
  return darkBandHeadings.has(section.heading.toLowerCase());
};

const plainListHeadings = new Set([
  "multi-tenant lms platform solutions",
  "lms integration & migration services",
  "why 4edge for digital learning",
]);

const isPlainListSection = (section: ServicePageSection) => {
  return plainListHeadings.has(section.heading.toLowerCase());
};

const featureListHeadings = new Set([
  "what this solves",
  "what we deliver",
]);

const isFeatureListSection = (section: ServicePageSection) => {
  return featureListHeadings.has(section.heading.toLowerCase());
};

const isWhatWeDeliverSection = (section: ServicePageSection) => {
  return section.heading.toLowerCase() === "what we deliver";
};

const isGamifiedLearningSection = (section: ServicePageSection) => {
  return section.heading.toLowerCase() === "gamified learning solutions for better engagement";
};

const getSectionThemeClass = (heading: string) => {
  const normalizedHeading = heading.toLowerCase();
  if (normalizedHeading === "multi-tenant lms platform solutions") return "theme-multi-tenant";
  if (normalizedHeading === "lms integration & migration services") return "theme-lms-integration";
  if (normalizedHeading === "gamified learning solutions for better engagement") return "theme-gamified";
  return "";
};

const approachLayoutHeadings = new Set([
  "microlearning for faster training deployment",
  "built for scalable learning platforms",
  "built for platform-based learning systems",
  "built for integration & scalability",
  "built for scalable business operations",
]);

const isApproachLayoutSection = (section: ServicePageSection) => {
  return approachLayoutHeadings.has(section.heading.toLowerCase());
};

const subsectionFlipHeadings = new Set([
  "mobile app development for enterprise use cases",
  "odoo erp implementation & customization services",
  "odoo customization services",
  "odoo integration services",
]);

const isSubsectionFlipSection = (section: ServicePageSection) => {
  return subsectionFlipHeadings.has(section.heading.toLowerCase());
};

const isScenarioSimulationSection = (section: ServicePageSection) => {
  return section.heading.toLowerCase() === "scenario-based & simulation learning experiences";
};

const showcaseCardHeadings = new Set([
  "ready-to-deploy microlearning content library",
  "why 4edge for game-based learning",
  "why 4edge for custom development & erp",
  "why 4edge for odoo erp services",
]);

const isShowcaseCardSection = (section: ServicePageSection) => {
  return showcaseCardHeadings.has(section.heading.toLowerCase());
};

const getHeroCapabilityGridClass = (itemCount: number) => {
  if (itemCount === 4) return "hero-capability-grid hero-capability-grid-4";
  if (itemCount === 3) return "hero-capability-grid hero-capability-grid-3";
  if (itemCount === 2) return "hero-capability-grid hero-capability-grid-2";
  return "hero-capability-grid";
};

type DarkBandCard = {
  title?: string;
  text: string;
};

const getDarkBandCards = (section: ServicePageSection): DarkBandCard[] => {
  if (section.subsections && section.subsections.length > 0) {
    return section.subsections.map((subsection) => ({
      title: subsection.title,
      text: [
        ...getVisibleParagraphs(subsection.paragraphs),
        ...getVisibleItems(subsection.list),
      ].join("\n"),
    })).filter((item) => item.title || item.text);
  }

  const listItems = getVisibleItems(section.list);
  if (listItems.length > 0) {
    return listItems.map((item) => ({ text: item }));
  }

  return getVisibleParagraphs(section.paragraphs)
    .slice(1)
    .map((paragraph) => ({ text: paragraph }));
};

const hasSectionContent = (section?: ServicePageSection) => {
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

const globalStyles = `
  .service-page-template {
    --container: 1180px;
    background:
      radial-gradient(circle at top left, rgba(29, 155, 232, 0.15), transparent 24%),
      radial-gradient(circle at top right, rgba(59, 181, 74, 0.1), transparent 18%),
      linear-gradient(180deg, #fbfdff 0%, #eef6ff 100%);
    color: #122235;
  }
  .service-page-template * { box-sizing: border-box; }
  .service-page-template :where(h1, h2, h3, h4, h5, h6, p, span, strong, li, a, button) { color: #000 !important; }
  .service-page-template .container { width: min(var(--container), calc(100% - 40px)); margin: 0 auto; }
  .service-page-template .section { padding: 36px 0; overflow: hidden; }
  .service-page-template [data-reveal] { opacity: 0; transform: translateY(34px); transition: opacity 0.75s ease, transform 0.75s ease; transition-delay: var(--reveal-delay, 0ms); }
  .service-page-template [data-reveal].is-visible { opacity: 1; transform: translateY(0); }
  .service-page-template .eyebrow { display: inline-flex; align-items: center; gap: 10px; padding: 7px 14px; border-radius: 999px; background: linear-gradient(135deg, rgba(29, 155, 232, 0.1), rgba(139, 92, 246, 0.08)); color: #1d9be8; font-size: var(--text-xs); font-weight: var(--font-weight-heading); letter-spacing: 0.12em; text-transform: uppercase; }
  .service-page-template .eyebrow::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: linear-gradient(135deg, #3bb54a, #8b5cf6); }
  .service-page-template .section-head { max-width: 100%; margin-bottom: 22px; }
  .service-page-template .section-head h2 { margin: 14px 0 10px; font-size: clamp(1.85rem, 3.1vw, 3.2rem); line-height: 1.08; letter-spacing: 0; white-space: nowrap; overflow-wrap: normal; }
  .service-page-template .section-head p { margin: 0; color: #5f7188; line-height: 1.78; font-size: 1rem; }
  .service-page-template .section-head p + p { margin-top: 10px; }
  .service-page-template .topbar { position: sticky; top: 0; z-index: 40; backdrop-filter: blur(14px); background: rgba(249, 252, 255, 0.95); border-bottom: 1px solid rgba(18, 34, 53, 0.05); }
  .service-page-template .nav-shell { min-height: 82px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
  .service-page-template .brand { display: flex; align-items: center; gap: 12px; font-weight: 800; font-size: 1.08rem; text-decoration: none; color: inherit; }
  .service-page-template .brand-mark { width: 42px; height: 42px; border-radius: 14px; display: grid; place-items: center; color: #fff; background: linear-gradient(135deg, #1d9be8 0%, #3bb54a 100%); box-shadow: 0 14px 30px rgba(29, 155, 232, 0.22); }
  .service-page-template .nav { display: flex; align-items: center; gap: 8px; }
  .service-page-template .nav a { padding: 10px 12px; border-radius: 12px; color: #5f7188; font-size: 0.93rem; font-weight: 700; text-decoration: none; }
  .service-page-template .nav a:hover, .service-page-template .nav a.active { color: #122235; background: rgba(29, 155, 232, 0.08); }
  .service-page-template .button { display: inline-flex; align-items: center; justify-content: center; min-height: 46px; padding: 0 20px; border-radius: 14px; border: 1px solid transparent; font-size: 0.93rem; font-weight: 800; transition: transform 0.2s ease, box-shadow 0.2s ease; text-decoration: none; }
  .service-page-template .button:hover { transform: translateY(-2px); }
  .service-page-template .button-primary { background: linear-gradient(135deg, #1d9be8 0%, #3bb54a 100%); color: #fff; box-shadow: 0 16px 30px rgba(29, 155, 232, 0.22); }
  .service-page-template .button-secondary { background: rgba(255, 255, 255, 0.92); color: #122235; border-color: rgba(226, 232, 240, 1); }
  .service-page-template .hero { padding: 42px 0 38px; }
  .service-page-template .hero-shell { display: grid; gap: 22px; }
  .service-page-template .hero-main { padding: 0; }
  .service-page-template .hero-grid { display: grid; grid-template-columns: minmax(0, 0.95fr) minmax(360px, 1.05fr); gap: 46px; align-items: center; }
  .service-page-template .hero-copy { min-width: 0; }
  .service-page-template .hero-meta { display: flex; align-items: center; justify-content: space-between; gap: 18px; margin-bottom: 18px; }
  .service-page-template .hero-meta-links { display: flex; flex-wrap: wrap; gap: 10px; color: #5f7188; font-size: 0.9rem; font-weight: 700; }
  .service-page-template .hero-meta-links a { padding: 8px 12px; border-radius: 999px; background: rgba(255, 255, 255, 0.72); border: 1px solid rgba(29, 155, 232, 0.12); text-decoration: none; color: inherit; }
  .service-page-template .hero-main h1 { margin: 18px 0 14px; font-size: clamp(2.7rem, 5vw, 4.8rem); line-height: 0.97; letter-spacing: -0.04em; max-width: 760px; }
  .service-page-template .hero-main .lead { margin: 0; max-width: 720px; color: #5f7188; line-height: 1.86; }
  .service-page-template .hero-main .support { margin-top: 14px; color: #26415e; font-size: 0.95rem; font-weight: 700; }
  .service-page-template .hero-actions { display: flex; flex-wrap: wrap; gap: 14px; margin: 28px 0 22px; }
  .service-page-template .hero-summary { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(260px, 0.8fr); gap: 20px; align-items: start; }
  .service-page-template .hero-note { padding: 18px; border-radius: 18px; background: rgba(255, 255, 255, 0.84); border: 1px solid rgba(29, 155, 232, 0.12); }
  .service-page-template .hero-note strong { display: block; margin-bottom: 6px; font-size: 0.96rem; }
  .service-page-template .hero-band { display: block; }
  .service-page-template .hero-band-solo { grid-template-columns: 1fr; }
  .service-page-template .hero-visual { min-height: 430px; border-radius: 8px; background: url("https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80") center/cover; }
  .service-page-template .hero-visual h3 { margin: 0 0 10px; font-size: 1.18rem; }
  .service-page-template .hero-visual p { margin: 0; max-width: 280px; line-height: 1.72; color: rgba(255, 255, 255, 0.84); }
  .service-page-template .hero-capability-grid { display: grid; gap: 22px; }
  .service-page-template .hero-capability-grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .service-page-template .hero-capability-grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .service-page-template .hero-capability-grid-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .service-page-template .hero-capability { padding: 24px; border-radius: 8px; background: linear-gradient(180deg, rgba(255, 255, 255, 0.96) 0%, rgba(249, 252, 255, 0.94) 100%); border: 1px solid rgba(18, 34, 53, 0.08); box-shadow: 0 16px 36px rgba(13, 28, 48, 0.08); min-height: 178px; }
  .service-page-template .hero-capability:nth-child(1) { background: linear-gradient(180deg, rgba(223, 241, 255, 0.9) 0%, rgba(255, 255, 255, 0.96) 100%); }
  .service-page-template .hero-capability:nth-child(2) { background: linear-gradient(180deg, rgba(227, 247, 229, 0.86) 0%, rgba(255, 255, 255, 0.96) 100%); }
  .service-page-template .hero-capability:nth-child(3) { background: linear-gradient(180deg, rgba(239, 233, 255, 0.9) 0%, rgba(255, 255, 255, 0.96) 100%); }
  .service-page-template .hero-capability strong { display: block; margin-bottom: 6px; font-size: 1rem; }
  .service-page-template .hero-capability strong { font-weight: 800 !important; }
  .service-page-template .dark-service-card strong { font-weight: 800 !important; }
  .service-page-template .story-band { display: grid; grid-template-columns: minmax(0, 1fr) minmax(300px, 0.8fr); gap: 26px; align-items: center; padding: 32px; border-radius: 32px; background: linear-gradient(180deg, #0f1a2a 0%, #25325d 52%, #15253c 100%); color: #fff; box-shadow: 0 28px 70px rgba(13, 28, 48, 0.12); }
  .service-page-template .story-band h2 { margin: 0 0 12px; font-size: clamp(1.8rem, 3vw, 2.6rem); line-height: 1.1; letter-spacing: -0.04em; }
  .service-page-template .story-band p { margin: 0; color: rgba(255, 255, 255, 0.8); line-height: 1.8; }
  .service-page-template .story-cards { display: grid; gap: 12px; }
  .service-page-template .story-card { padding: 18px; border-radius: 18px; background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.08); color: rgba(255, 255, 255, 0.86); }
  .service-page-template .dark-service-band { display: grid; grid-template-columns: minmax(0, 1fr) minmax(320px, 0.86fr); gap: 34px; align-items: center; padding: 54px 58px; border-radius: 32px; background: linear-gradient(135deg, #102037 0%, #1f3158 100%); color: #fff; box-shadow: 0 28px 70px rgba(13, 28, 48, 0.16); }
  .service-page-template .dark-service-band h2 { margin: 0 0 18px; max-width: 760px; font-size: clamp(1.85rem, 3vw, 3.2rem); line-height: 1.08; letter-spacing: 0; white-space: normal; overflow-wrap: normal; }
  .service-page-template .dark-service-band p { margin: 0; color: rgba(255, 255, 255, 0.84); line-height: 1.78; font-size: 1.05rem; }
  .service-page-template .dark-service-band p + p { margin-top: 12px; }
  .service-page-template .dark-service-cards { display: grid; gap: 14px; }
  .service-page-template .dark-service-card { padding: 20px 22px; border-radius: 18px; background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.1); color: rgba(255, 255, 255, 0.9); line-height: 1.6; white-space: pre-line; }
  .service-page-template .dark-service-card strong { display: block; margin-bottom: 8px; color: #fff; font-size: 1rem; }
  .service-page-template .dark-service-band :where(h1, h2, h3, h4, h5, h6, p, span, strong, li, a, button),
  .service-page-template .dark-service-card,
  .service-page-template .dark-service-card :where(h1, h2, h3, h4, h5, h6, p, span, strong, li, a, button) { color: #fff !important; }
  .service-page-template .grid-2, .service-page-template .grid-3, .service-page-template .grid-4 { display: grid; gap: 22px; }
  .service-page-template .grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .service-page-template .grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .service-page-template .grid-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .service-page-template .grid-5 { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 22px; }
  .service-page-template .card { padding: 26px; border-radius: 24px; background: linear-gradient(180deg, rgba(255, 255, 255, 0.98) 0%, rgba(249, 252, 255, 0.94) 100%); border: 1px solid rgba(18, 34, 53, 0.08); box-shadow: 0 16px 36px rgba(13, 28, 48, 0.08); }
  .service-page-template .card h3 { margin: 14px 0 10px; font-size: 1.14rem; }
  .service-page-template .card h3:first-child { margin-top: 0; }
  .service-page-template .card p + p { margin-top: 10px; }
  .service-page-template .card p, .service-page-template .card li { margin: 0; color: #5f7188; line-height: 1.74; }
  .service-page-template .card-blue { background: linear-gradient(180deg, rgba(223, 241, 255, 0.9) 0%, rgba(255, 255, 255, 0.96) 100%); }
  .service-page-template .card-green { background: linear-gradient(180deg, rgba(227, 247, 229, 0.86) 0%, rgba(255, 255, 255, 0.96) 100%); }
  .service-page-template .card-purple { background: linear-gradient(180deg, rgba(239, 233, 255, 0.9) 0%, rgba(255, 255, 255, 0.96) 100%); }
  .service-page-template .card-amber { background: linear-gradient(180deg, rgba(255, 243, 226, 0.86) 0%, rgba(255, 255, 255, 0.96) 100%); }
  .service-page-template .icon { width: 50px; height: 50px; border-radius: 16px; display: grid; place-items: center; font-weight: 800; margin-bottom: 6px; }
  .service-page-template .list { list-style: none; margin: 0; padding: 0; }
  /* Ensure wrapped lines align with the first line of text */
  .service-page-template .list li { position: relative; padding-left: 28px; line-height: 1.74; color: #5f7188; margin-top: 10px; display: block; }
  .service-page-template .list li:first-child { margin-top: 0; }
  .service-page-template .list li::before { content: ""; position: absolute; left: 6px; top: 10px; width: 6px; height: 6px; border-radius: 50%; background: #3bb54a; }
  .service-page-template .plain-list-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 42px 28px; margin-top: 30px; }
  .service-page-template .plain-list-item { display: grid; justify-items: center; gap: 18px; text-align: center; align-content: start; }
  .service-page-template .plain-list-icon { width: 92px; height: 92px; border-radius: 50%; display: grid; place-items: center; background: #e6e8ed; border: 1px solid #cfd3da; box-shadow: inset 0 0 0 10px #fff; }
  .service-page-template .plain-list-icon svg { color: #000; }
  .service-page-template .plain-list-item p { margin: 0; line-height: 1.45; font-weight: 700; color: #000; }
  .service-page-template .feature-list-panel { padding: 32px 38px; border-radius: 0; background: rgba(255, 255, 255, 0.58); border: 1px solid rgba(18, 34, 53, 0.06); }
  .service-page-template .feature-list-grid { display: grid; grid-template-columns: 1fr; gap: 18px; }
  .service-page-template .feature-list-grid.grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px 48px; }
  .service-page-template .feature-list-item { display: grid; grid-template-columns: 88px minmax(0, 1fr); gap: 20px; align-items: center; min-height: 88px; }
  .service-page-template .feature-list-grid.grid-2 .feature-list-item { grid-template-columns: 72px minmax(0, 1fr); gap: 16px; min-height: auto; }
  .service-page-template .feature-list-icon { width: 88px; min-height: 88px; border-radius: 10px; display: grid; place-items: center; background: #d8cdec; }
  .service-page-template .feature-list-grid.grid-2 .feature-list-icon { width: 72px; min-height: 72px; border-radius: 8px; }
  .service-page-template .feature-list-item:nth-child(2n) .feature-list-icon { background: #d4f3ef; }
  .service-page-template .feature-list-item:nth-child(3n) .feature-list-icon { background: #f7dde4; }
  .service-page-template .feature-list-item:nth-child(4n) .feature-list-icon { background: #e3edcf; }
  .service-page-template .feature-list-item:nth-child(5n) .feature-list-icon { background: #efebce; }
  .service-page-template .feature-list-icon svg { color: #000; }
  /* Color icons differently per item so each card / subsection shows a distinct accent */
  .service-page-template .grid-2 article:nth-child(1) .icon svg,
  .service-page-template .grid-4 article:nth-child(1) .icon svg,
  .service-page-template .plain-list-grid .plain-list-item:nth-child(1) .plain-list-icon svg,
  .service-page-template .feature-list-grid .feature-list-item:nth-child(1) .feature-list-icon svg,
  .service-page-template .subsection-flip-grid .subsection-flip-card:nth-child(1) .subsection-flip-front svg,
  .service-page-template .flip-card-grid .flip-card:nth-child(1) .flip-card-front svg,
  .service-page-template .gamified-benefit-grid .gamified-benefit:nth-child(1) .gamified-benefit-icon svg { color: #147fc4; }

  .service-page-template .grid-2 article:nth-child(2) .icon svg,
  .service-page-template .grid-4 article:nth-child(2) .icon svg,
  .service-page-template .plain-list-grid .plain-list-item:nth-child(2) .plain-list-icon svg,
  .service-page-template .feature-list-grid .feature-list-item:nth-child(2) .feature-list-icon svg,
  .service-page-template .subsection-flip-grid .subsection-flip-card:nth-child(2) .subsection-flip-front svg,
  .service-page-template .flip-card-grid .flip-card:nth-child(2) .flip-card-front svg,
  .service-page-template .gamified-benefit-grid .gamified-benefit:nth-child(2) .gamified-benefit-icon svg { color: #238446; }

  .service-page-template .grid-2 article:nth-child(3) .icon svg,
  .service-page-template .grid-4 article:nth-child(3) .icon svg,
  .service-page-template .plain-list-grid .plain-list-item:nth-child(3) .plain-list-icon svg,
  .service-page-template .feature-list-grid .feature-list-item:nth-child(3) .feature-list-icon svg,
  .service-page-template .subsection-flip-grid .subsection-flip-card:nth-child(3) .subsection-flip-front svg,
  .service-page-template .flip-card-grid .flip-card:nth-child(3) .flip-card-front svg,
  .service-page-template .gamified-benefit-grid .gamified-benefit:nth-child(3) .gamified-benefit-icon svg { color: #7b4bd4; }

  .service-page-template .grid-2 article:nth-child(4) .icon svg,
  .service-page-template .grid-4 article:nth-child(4) .icon svg,
  .service-page-template .plain-list-grid .plain-list-item:nth-child(4) .plain-list-icon svg,
  .service-page-template .feature-list-grid .feature-list-item:nth-child(4) .feature-list-icon svg,
  .service-page-template .subsection-flip-grid .subsection-flip-card:nth-child(4) .subsection-flip-front svg,
  .service-page-template .flip-card-grid .flip-card:nth-child(4) .flip-card-front svg,
  .service-page-template .gamified-benefit-grid .gamified-benefit:nth-child(4) .gamified-benefit-icon svg { color: #c87500; }

  .service-page-template .grid-2 article:nth-child(5) .icon svg,
  .service-page-template .grid-4 article:nth-child(5) .icon svg,
  .service-page-template .plain-list-grid .plain-list-item:nth-child(5) .plain-list-icon svg,
  .service-page-template .feature-list-grid .feature-list-item:nth-child(5) .feature-list-icon svg,
  .service-page-template .subsection-flip-grid .subsection-flip-card:nth-child(5) .subsection-flip-front svg,
  .service-page-template .flip-card-grid .flip-card:nth-child(5) .flip-card-front svg,
  .service-page-template .gamified-benefit-grid .gamified-benefit:nth-child(5) .gamified-benefit-icon svg { color: #d19b00; }
  .service-page-template .feature-list-item h3 { margin: 0; font-size: clamp(0.98rem, 1.25vw, 1.12rem); line-height: 1.35; letter-spacing: 0; }
  .service-page-template .approach-panel { display: grid; grid-template-columns: minmax(280px, 0.68fr) minmax(0, 1fr); gap: 58px; align-items: center; padding: 34px 0; }
  .service-page-template .approach-copy-card { min-height: 230px; display: grid; align-content: center; gap: 12px; padding: 34px; border-radius: 8px; background: rgba(255, 255, 255, 0.92); box-shadow: 0 18px 42px rgba(13, 28, 48, 0.08); border: 1px solid rgba(18, 34, 53, 0.06); }
  .service-page-template .approach-copy-card p { margin: 0; font-size: 0.98rem; line-height: 1.55; font-weight: 400 !important; }
  .service-page-template .approach-feature-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 42px 54px; }
  .service-page-template .approach-feature { display: grid; grid-template-columns: 70px minmax(0, 1fr); gap: 18px; align-items: start; }
  .service-page-template .approach-icon { width: 70px; height: 70px; border-radius: 10px; display: grid; place-items: center; background: rgba(255, 255, 255, 0.94); box-shadow: 0 12px 26px rgba(13, 28, 48, 0.06); }
  .service-page-template .approach-icon svg { color: #d33131; }
  .service-page-template .approach-feature h3 { margin: 2px 0 8px; font-size: 0.98rem; line-height: 1.25; letter-spacing: 0; }
  .service-page-template .approach-feature p { margin: 0; line-height: 1.58; font-size: 0.96rem; color: #000; }
  .service-page-template .gamified-benefit-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 54px 30px; margin-top: 26px; }
  .service-page-template .gamified-benefit { display: grid; justify-items: center; gap: 18px; text-align: center; }
  .service-page-template .gamified-benefit-icon { width: 104px; height: 104px; border-radius: 50%; display: grid; place-items: center; background: #e5e7ec; border: 1px solid #cfd3da; box-shadow: inset 0 0 0 10px #fff; }
  .service-page-template .gamified-benefit-icon svg { color: #000; }
  .service-page-template .gamified-benefit h3 { margin: 0; font-size: 0.98rem; line-height: 1.3; letter-spacing: 0; font-weight: 700; }
  .service-page-template .theme-multi-tenant .plain-list-icon { background: #e2f3ff; border-color: #b7ddf8; }
  .service-page-template .theme-multi-tenant .plain-list-icon svg { color: #147fc4; }
  .service-page-template .theme-lms-integration .plain-list-icon { background: #e2f7e7; border-color: #b9e5c3; }
  .service-page-template .theme-lms-integration .plain-list-icon svg { color: #238446; }
  .service-page-template .theme-gamified .gamified-benefit:nth-child(1) .gamified-benefit-icon { background: #fff2d8; border-color: #f3cf89; }
  .service-page-template .theme-gamified .gamified-benefit:nth-child(1) .gamified-benefit-icon svg { color: #c87500; }
  .service-page-template .theme-gamified .gamified-benefit:nth-child(2) .gamified-benefit-icon { background: #e2f3ff; border-color: #b7ddf8; }
  .service-page-template .theme-gamified .gamified-benefit:nth-child(2) .gamified-benefit-icon svg { color: #147fc4; }
  .service-page-template .theme-gamified .gamified-benefit:nth-child(3) .gamified-benefit-icon { background: #e2f7e7; border-color: #b9e5c3; }
  .service-page-template .theme-gamified .gamified-benefit:nth-child(3) .gamified-benefit-icon svg { color: #238446; }
  .service-page-template .theme-gamified .gamified-benefit:nth-child(4) .gamified-benefit-icon { background: #f1e8ff; border-color: #d8c1ff; }
  .service-page-template .theme-gamified .gamified-benefit:nth-child(4) .gamified-benefit-icon svg { color: #7b4bd4; }
  .service-page-template .flip-card-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px; margin-top: 28px; }
  .service-page-template .flip-card { min-height: 220px; perspective: 1000px; }
  .service-page-template .flip-card-inner { position: relative; width: 100%; height: 100%; min-height: 220px; transform-style: preserve-3d; transition: transform 0.65s ease; }
  .service-page-template .flip-card:hover .flip-card-inner,
  .service-page-template .flip-card:focus-within .flip-card-inner { transform: rotateY(180deg); }
  .service-page-template .flip-card-face { position: absolute; inset: 0; display: grid; align-content: center; justify-items: start; gap: 18px; padding: 28px; border-radius: 8px 64px 8px 8px; backface-visibility: hidden; border: 1px solid rgba(29, 155, 232, 0.16); box-shadow: 0 18px 42px rgba(13, 28, 48, 0.09); text-align: left; overflow: hidden; }
  .service-page-template .flip-card-face::after { content: ""; position: absolute; right: -38px; top: -38px; width: 126px; height: 126px; border-radius: 50%; background: rgba(255, 255, 255, 0.62); }
  .service-page-template .flip-card-front { place-items: center; justify-items: center; }
  .service-page-template .flip-card-front { background: linear-gradient(180deg, rgba(224, 243, 255, 0.96) 0%, rgba(248, 253, 255, 0.98) 100%); }
  .service-page-template .flip-card-back { transform: rotateY(180deg); background: linear-gradient(180deg, rgba(226, 248, 231, 0.96) 0%, rgba(249, 255, 250, 0.98) 100%); }
  .service-page-template .flip-card:nth-child(even) .flip-card-front { background: linear-gradient(180deg, rgba(226, 248, 231, 0.96) 0%, rgba(249, 255, 250, 0.98) 100%); }
  .service-page-template .flip-card:nth-child(even) .flip-card-back { background: linear-gradient(180deg, rgba(224, 243, 255, 0.96) 0%, rgba(248, 253, 255, 0.98) 100%); }
  .service-page-template .flip-card-face svg,
  .service-page-template .flip-card p { position: relative; z-index: 1; }
  .service-page-template .flip-card-front svg { width: 64px; height: 64px; }
  .service-page-template .flip-card p { margin: 0; line-height: 1.5; font-size: 1rem; font-weight: 800; }
  .service-page-template .subsection-flip-grid { display: grid; grid-template-columns: repeat(2, minmax(220px, 360px)); justify-content: center; gap: 20px; }
  .service-page-template .subsection-flip-card { min-height: 165px; perspective: 1000px; }
  .service-page-template .subsection-flip-inner { position: relative; width: 100%; height: 100%; min-height: 165px; transform-style: preserve-3d; transition: transform 0.65s ease; }
  .service-page-template .subsection-flip-card:hover .subsection-flip-inner,
  .service-page-template .subsection-flip-card:focus-within .subsection-flip-inner { transform: rotateY(180deg); }
  .service-page-template .subsection-flip-face { position: absolute; inset: 0; display: grid; align-content: center; justify-items: center; gap: 12px; padding: 18px; border-radius: 18px; backface-visibility: hidden; border: 1px solid rgba(18, 34, 53, 0.08); box-shadow: 0 16px 36px rgba(13, 28, 48, 0.08); text-align: center; overflow: hidden; }
  .service-page-template .subsection-flip-front { background: linear-gradient(180deg, rgba(223, 241, 255, 0.96) 0%, rgba(255, 255, 255, 0.98) 100%); }
  .service-page-template .subsection-flip-card:nth-child(even) .subsection-flip-front { background: linear-gradient(180deg, rgba(227, 247, 229, 0.96) 0%, rgba(255, 255, 255, 0.98) 100%); }
  .service-page-template .subsection-flip-back { transform: rotateY(180deg); align-content: start; justify-items: stretch; text-align: left; background: #fff; }
  .service-page-template .subsection-flip-front svg { width: 42px; height: 42px; }
  .service-page-template .subsection-flip-front h3 { margin: 0; font-size: 1rem; line-height: 1.25; letter-spacing: 0; }
  .service-page-template .subsection-flip-back .list li { color: #000; font-weight: 500; }
  .service-page-template .subsection-flip-back p { margin: 0; line-height: 1.6; font-weight: 500; }
  .service-page-template .scenario-point-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 34px; margin-top: 28px; }
  .service-page-template .scenario-point { display: grid; justify-items: center; align-content: start; gap: 14px; text-align: center; padding: 12px 18px; }
  .service-page-template .scenario-point-icon { width: 82px; height: 82px; display: grid; place-items: center; border-bottom: 2px solid #1d9be8; }
  .service-page-template .scenario-point-icon svg { color: #000; }
  .service-page-template .scenario-point h3 { margin: 0; font-size: 1.18rem; line-height: 1.25; letter-spacing: 0; }
  .service-page-template .showcase-card-grid { display: grid; grid-template-columns: repeat(var(--showcase-count, 4), minmax(0, 1fr)); gap: 18px; }
  .service-page-template .showcase-card { display: grid; grid-template-rows: auto 1fr; gap: 18px; min-height: 260px; padding: 20px; border-radius: 22px; border: 1px solid rgba(29, 155, 232, 0.14); box-shadow: 0 18px 42px rgba(13, 28, 48, 0.08); background: linear-gradient(180deg, rgba(223, 241, 255, 0.92) 0%, rgba(255, 255, 255, 0.98) 100%); }
  .service-page-template .showcase-card:nth-child(2n) { background: linear-gradient(180deg, rgba(227, 247, 229, 0.9) 0%, rgba(255, 255, 255, 0.98) 100%); }
  .service-page-template .showcase-card:nth-child(3n) { background: linear-gradient(180deg, rgba(239, 233, 255, 0.9) 0%, rgba(255, 255, 255, 0.98) 100%); }
  .service-page-template .showcase-card h3 { margin: 0; align-self: start; font-size: clamp(1.2rem); line-height: 1.32; letter-spacing: 0; }
  .service-page-template .showcase-card-visual { min-height: 150px; border-radius: 18px; background-position: center; background-size: cover; background-color: rgba(255, 255, 255, 0.76); }
  .service-page-template .usecase-band { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(320px, 1.1fr); gap: 26px; align-items: center; }
  .service-page-template .usecase-panel { min-height: 390px; padding: 22px; border-radius: 28px; background: linear-gradient(180deg, #1699e0 0%, #8b5cf6 42%, #123654 100%); box-shadow: 0 28px 70px rgba(13, 28, 48, 0.12); }
  .service-page-template .usecase-frame { height: 100%; padding: 16px; border-radius: 20px; background: #fff; }
  .service-page-template .frame-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
  .service-page-template .dots { display: flex; gap: 8px; }
  .service-page-template .dots span { width: 8px; height: 8px; border-radius: 50%; background: #b7c8de; }
  .service-page-template .frame-grid { display: grid; grid-template-columns: 96px 1fr; gap: 14px; min-height: 290px; }
  .service-page-template .frame-side { border-radius: 16px; background: #112033; }
  .service-page-template .frame-main { border-radius: 16px; background: rgba(231, 244, 255, 0.9); padding: 14px; display: grid; gap: 12px; }
  .service-page-template .mini-boxes { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
  .service-page-template .box { min-height: 64px; border-radius: 14px; background: #eaf1f8; }
  .service-page-template .pill-wrap { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 12px; }
  .service-page-template .pill { padding: 12px 16px; border-radius: 999px; background: linear-gradient(135deg, rgba(29, 155, 232, 0.12), rgba(139, 92, 246, 0.12)); color: #1d9be8; font-size: 0.9rem; font-weight: 800; }
  .service-page-template .section-body-stack { display: grid; gap: 22px; }
  .service-page-template .section-extra-copy { margin-top: 28px; display: grid; gap: 10px; color: #5f7188; line-height: 1.76; }
  .service-page-template .section-extra-copy p { margin: 0; }
  .service-page-template .support-list { margin-top: 22px; }
  .service-page-template .faq-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
  .service-page-template .final-cta { padding: 42px; border-radius: 32px; background: linear-gradient(135deg, #1699e0 0%, #3bb54a 100%); color: #fff; text-align: center; box-shadow: 0 28px 70px rgba(13, 28, 48, 0.12); }
  .service-page-template .final-cta h2 { margin: 16px auto 14px; max-width: 760px; font-size: clamp(2rem, 4vw, 3.1rem); line-height: 1.08; letter-spacing: -0.05em; }
  .service-page-template .final-cta p { max-width: 700px; margin: 0 auto; color: rgba(255, 255, 255, 0.86); line-height: 1.76; }
  .service-page-template footer { padding: 28px 0 50px; }
  .service-page-template .footer-shell { display: flex; justify-content: space-between; gap: 24px; align-items: center; padding-top: 22px; border-top: 1px solid rgba(18, 34, 53, 0.08); }
  .service-page-template .footer-copy { max-width: 660px; color: #5f7188; line-height: 1.72; }
  .service-page-template .footer-nav { display: flex; flex-wrap: wrap; gap: 16px; color: #5f7188; font-size: 0.92rem; }
  .service-page-template .footer-nav a { text-decoration: none; color: inherit; }
  .service-page-template :where(p, li, span, strong, a, button, h3, h4, h5, h6, .brand, .nav a, .button, .pill) { font-weight: 400 !important; }
  .service-page-template :where(h1, h2, .section-head h2, .dark-service-band h2, .final-cta h2) { font-weight: 900 !important; }
  .service-page-template .eyebrow { font-weight: 700 !important; color: #1d9be8 !important; }
  @media (max-width: 1120px) {
    .service-page-template .hero-summary, .service-page-template .hero-grid, .service-page-template .story-band, .service-page-template .dark-service-band, .service-page-template .usecase-band, .service-page-template .grid-4, .service-page-template .grid-3, .service-page-template .grid-2, .service-page-template .faq-grid { grid-template-columns: 1fr; }
    .service-page-template .plain-list-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .service-page-template .feature-list-grid { grid-template-columns: 1fr; }
    .service-page-template .feature-list-grid.grid-2 { grid-template-columns: 1fr; gap: 18px; }
    .service-page-template .approach-panel { grid-template-columns: 1fr; gap: 28px; }
    .service-page-template .gamified-benefit-grid,
    .service-page-template .flip-card-grid,
    .service-page-template .subsection-flip-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .service-page-template .scenario-point-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
    .service-page-template .showcase-card-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .service-page-template .hero-capability-grid,
    .service-page-template .hero-capability-grid-2,
    .service-page-template .hero-capability-grid-3,
    .service-page-template .hero-capability-grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 820px) { .service-page-template .nav { display: none; } }
  @media (max-width: 720px) {
    .service-page-template .section { padding: 24px 0; }
    .service-page-template .container { width: min(100% - 24px, var(--container)); }
    .service-page-template .nav-shell, .service-page-template .hero-actions { flex-direction: column; align-items: stretch; }
    .service-page-template .button { width: 100%; }
    .service-page-template .card, .service-page-template .story-band, .service-page-template .dark-service-band, .service-page-template .hero-capability, .service-page-template .final-cta { padding: 24px; }
    .service-page-template .hero-meta,
    .service-page-template .hero-capability-grid,
    .service-page-template .hero-capability-grid-2,
    .service-page-template .hero-capability-grid-3,
    .service-page-template .hero-capability-grid-4,
    .service-page-template .frame-grid,
    .service-page-template .mini-boxes { grid-template-columns: 1fr; }
    .service-page-template .hero-visual { min-height: 300px; }
    .service-page-template .plain-list-grid { grid-template-columns: 1fr; }
    .service-page-template .section-head h2,
    .service-page-template .dark-service-band h2 { font-size: clamp(1.3rem, 7vw, 2rem); white-space: normal; }
    .service-page-template .approach-feature-grid { grid-template-columns: 1fr; }
    .service-page-template .approach-feature { grid-template-columns: 58px minmax(0, 1fr); gap: 14px; }
    .service-page-template .approach-icon { width: 58px; height: 58px; }
    .service-page-template .approach-copy-card { min-height: auto; padding: 24px; }
    .service-page-template .gamified-benefit-grid,
    .service-page-template .flip-card-grid,
    .service-page-template .subsection-flip-grid,
    .service-page-template .scenario-point-grid { grid-template-columns: 1fr; }
    .service-page-template .showcase-card-grid { grid-template-columns: 1fr; }
    .service-page-template .showcase-card { min-height: 300px; padding: 18px; }
    .service-page-template .feature-list-panel { padding: 22px; }
    .service-page-template .feature-list-item { grid-template-columns: 72px minmax(0, 1fr); gap: 14px; min-height: 72px; }
    .service-page-template .feature-list-grid.grid-2 .feature-list-item { grid-template-columns: 60px minmax(0, 1fr); gap: 12px; }
    .service-page-template .feature-list-icon { width: 72px; min-height: 72px; }
    .service-page-template .feature-list-grid.grid-2 .feature-list-icon { width: 60px; min-height: 60px; }
    .service-page-template .flip-card,
    .service-page-template .flip-card-inner { min-height: 170px; }
    .service-page-template .subsection-flip-card,
    .service-page-template .subsection-flip-inner { min-height: 165px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .service-page-template [data-reveal] { opacity: 1; transform: none; transition: none; }
  }
`;

export default function ServicePage(props: ServicePageProps) {
  const { content, locale } = props;
  //const demo = useRequestDemo();
  const demo = useRequestDemoContext();
  const heroCapabilities = getHeroCapabilities(content);
  const useCaseSection = findSection(content, "use cases") || findSection(content, "common use cases");
  const genericSections = content.sections.slice(1).filter((section) => hasSectionContent(section) && !isUseCaseSection(section));

  React.useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>(".service-page-template [data-reveal]"));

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
    <main className="service-page-template">
      <style jsx global>{globalStyles}</style>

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
                    {/* <a href="#final-cta" className="button button-primary">{content.hero.ctas?.[0] || "Talk to an Expert"}</a> */}
                    <Link href={`/${locale}/product/K-Nest-LMS/`}className="button button-secondary">{content.hero.ctas?.[1] || "Back to Services"}</Link>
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
                <div className={getHeroCapabilityGridClass(heroCapabilities.length)}>
                  {heroCapabilities.map((item, idx) => (
                    <div key={idx} className="hero-capability" data-reveal style={{ "--reveal-delay": `${idx * 90}ms` } as React.CSSProperties}>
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

      {genericSections.map((section, sectionIndex) => {
        const sectionParagraphs = getVisibleParagraphs(section.paragraphs);
        const sectionList = getVisibleItems(section.list);
        const sectionList1 = getVisibleItems(section.list1);
        const afterParagraphs = getVisibleItems(getParagraphAfter(section));
        const darkBandCards = getDarkBandCards(section);
        const isGamifiedSection = isGamifiedLearningSection(section);
        const isApproachSection = isApproachLayoutSection(section);
        const isSubsectionFlip = isSubsectionFlipSection(section);
        const isScenarioSection = isScenarioSimulationSection(section);
        const isShowcaseSection = isShowcaseCardSection(section);
        const gamifiedBenefitItems = isGamifiedSection
          ? sectionList.length > 0
            ? sectionList
            : sectionParagraphs.slice(2)
          : [];
        const visibleSectionParagraphs = isGamifiedSection && sectionList.length === 0
          ? sectionParagraphs.slice(0, 2)
          : isApproachSection
            ? []
          : isScenarioSection
            ? sectionParagraphs.slice(0, 2)
          : sectionParagraphs;
        const approachCopy = isApproachSection ? sectionParagraphs.slice(0, 2) : [];
        const approachItems = isApproachSection
          ? [
              ...sectionParagraphs.slice(2),
              ...sectionList,
            ]
          : [];
        const scenarioItems = isScenarioSection
          ? sectionList.length > 0
            ? sectionList
            : sectionParagraphs.slice(2)
          : [];
        const showcaseItems = isShowcaseSection
          ? section.subsections && section.subsections.length > 0
            ? section.subsections.map((subsection) => ({
                title: subsection.title,
                image: subsection.image || section.image || content.hero.image,
              })).filter((item) => item.title)
            : sectionList.map((item) => ({
                title: item,
                image: section.image || content.hero.image,
              }))
          : [];

        if (isDarkBandSection(section)) {
          return (
            <section key={sectionIndex} className="section" id={getSectionId(section.heading)} data-reveal>
              <div className="container">
                <div className="dark-service-band">
                  <div>
                    <h2>{section.heading}</h2>
                    {sectionParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  {darkBandCards.length > 0 && (
                    <div className="dark-service-cards">
                      {darkBandCards.map((item, idx) => (
                        <div key={idx} className="dark-service-card" data-reveal style={{ "--reveal-delay": `${idx * 80}ms` } as React.CSSProperties}>
                          {item.title && <strong>{item.title}</strong>}
                          {item.text}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {afterParagraphs.length > 0 && (
                  <div className="section-extra-copy">
                    {afterParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        }

        return (
        <section key={sectionIndex} className={`section ${getSectionThemeClass(section.heading)}`} id={getSectionId(section.heading)} data-reveal>
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">{section.heading}</span>
              <h2>{section.heading}</h2>
              {visibleSectionParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="section-body-stack">
            {isApproachSection ? (
              <>
                <div className="approach-panel">
                  <div className="approach-copy-card" data-reveal>
                    {approachCopy.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  {approachItems.length > 0 && (
                    <div className="approach-feature-grid">
                      {approachItems.map((item, itemIndex) => {
                        const IconComponent = getSectionIcon(section, itemIndex);
                        return (
                          <div key={itemIndex} className="approach-feature" data-reveal style={{ "--reveal-delay": `${itemIndex * 90}ms` } as React.CSSProperties}>
                            <div className="approach-icon">
                              <IconComponent size={28} strokeWidth={1.8} />
                            </div>
                            <div>
                              <h3>{item}</h3>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </>
            ) : isShowcaseSection ? (
              <>
                {showcaseItems.length > 0 && (
                  <div
                    className="showcase-card-grid"
                    style={{ "--showcase-count": showcaseItems.length } as React.CSSProperties}
                  >
                    {showcaseItems.map((item, itemIndex) => (
                      <article key={itemIndex} className="showcase-card" data-reveal style={{ "--reveal-delay": `${itemIndex * 90}ms` } as React.CSSProperties}>
                        <div
                          className="showcase-card-visual"
                          style={{ backgroundImage: `url("${item.image}")` }}
                          role="img"
                          aria-label={item.title}
                        />
                        <h3>{item.title}</h3>
                      </article>
                    ))}
                  </div>
                )}
              </>
            ) : isFeatureListSection(section) ? (
              <>
                {sectionList.length > 0 && (
                  <div className="feature-list-panel">
                    <div className={`feature-list-grid ${isWhatWeDeliverSection(section) ? 'grid-2' : ''}`}>
                      {sectionList.map((item, itemIndex) => {
                        const IconComponent = getSectionIcon(section, itemIndex);
                        const iconSize = isWhatWeDeliverSection(section) ? 26 : 34;
                        return (
                          <div key={itemIndex} className="feature-list-item" data-reveal style={{ "--reveal-delay": `${itemIndex * 90}ms` } as React.CSSProperties}>
                            <div className="feature-list-icon">
                              <IconComponent size={iconSize} strokeWidth={1.8} />
                            </div>
                            <h3>{item}</h3>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </>
            ) : isPlainListSection(section) ? (
              <>
                {section.subsections && section.subsections.length > 0 && (
                  <div className="plain-list-grid">
                    {section.subsections.map((subsection, idx) => {
                      const IconComponent = subsection.icon && iconMap[subsection.icon as keyof typeof iconMap]
                        ? iconMap[subsection.icon as keyof typeof iconMap]
                        : getSectionIcon(section, idx);
                      return (
                        <div key={idx} className="plain-list-item" data-reveal style={{ "--reveal-delay": `${idx * 90}ms` } as React.CSSProperties}>
                          <div className="plain-list-icon">
                            <IconComponent size={34} strokeWidth={1.8} />
                          </div>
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
                        </div>
                      );
                    })}
                  </div>
                )}

                {sectionList.length > 0 && (
                  <div className="plain-list-grid">
                    {sectionList.map((item, itemIndex) => {
                      const IconComponent = getSectionIcon(section, itemIndex);
                      return (
                        <div key={itemIndex} className="plain-list-item" data-reveal style={{ "--reveal-delay": `${itemIndex * 90}ms` } as React.CSSProperties}>
                          <div className="plain-list-icon">
                            <IconComponent size={34} strokeWidth={1.8} />
                          </div>
                          <p>{item}</p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            ) : isScenarioSection ? (
              <>
                {scenarioItems.length > 0 && (
                  <div className="scenario-point-grid">
                    {scenarioItems.map((item, itemIndex) => {
                      const IconComponent = getSectionIcon(section, itemIndex);
                      return (
                        <article key={itemIndex} className="scenario-point" data-reveal style={{ "--reveal-delay": `${itemIndex * 90}ms` } as React.CSSProperties}>
                          <div className="scenario-point-icon">
                            <IconComponent size={48} strokeWidth={1.7} />
                          </div>
                          <h3>{item}</h3>
                        </article>
                      );
                    })}
                  </div>
                )}
              </>
            ) : isSubsectionFlip ? (
              <>
                {section.subsections && section.subsections.length > 0 && (
                  <div className="subsection-flip-grid">
                    {section.subsections.map((subsection, idx) => {
                      const IconComponent = subsection.icon && iconMap[subsection.icon as keyof typeof iconMap]
                        ? iconMap[subsection.icon as keyof typeof iconMap]
                        : getSectionIcon(section, idx);
                      return (
                        <article key={idx} className="subsection-flip-card" data-reveal style={{ "--reveal-delay": `${idx * 90}ms` } as React.CSSProperties}>
                          <div className="subsection-flip-inner">
                            <div className="subsection-flip-face subsection-flip-front">
                              <IconComponent size={58} strokeWidth={1.7} />
                              {subsection.title && <h3>{subsection.title}</h3>}
                            </div>
                            <div className="subsection-flip-face subsection-flip-back">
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
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </>
            ) : isGamifiedSection ? (
              <>
                {gamifiedBenefitItems.length > 0 && (
                  <div className="gamified-benefit-grid">
                    {gamifiedBenefitItems.map((item, itemIndex) => {
                      const IconComponent = getSectionIcon(section, itemIndex);
                      return (
                        <article key={itemIndex} className="gamified-benefit" data-reveal style={{ "--reveal-delay": `${itemIndex * 80}ms` } as React.CSSProperties}>
                          <div className="gamified-benefit-icon">
                            <IconComponent size={34} strokeWidth={1.8} />
                          </div>
                          <h3>{item}</h3>
                        </article>
                      );
                    })}
                  </div>
                )}

                {section.subsections && section.subsections.length > 0 && (
                  <div className="flip-card-grid">
                    {section.subsections.map((subsection, idx) => {
                      const IconComponent = getSectionIcon(section, idx);
                      const subsectionText = [
                        ...getVisibleParagraphs(subsection.paragraphs),
                        ...getVisibleItems(subsection.list),
                      ].join(" ");
                      return (
                        <article key={idx} className="flip-card" data-reveal style={{ "--reveal-delay": `${idx * 80}ms` } as React.CSSProperties}>
                          <div className="flip-card-inner">
                            <div className="flip-card-face flip-card-front">
                              <IconComponent size={64} strokeWidth={1.7} />
                            </div>
                            <div className="flip-card-face flip-card-back">
                              <p>{subsectionText}</p>
                            </div>
                          </div>
                      </article>
                    );
                    })}
                  </div>
                )}
              </>
            ) : (
              <>
                {section.subsections && section.subsections.length > 0 && (
                  <div className={section.heading === "Ready-to-Deploy Microlearning Content Library" ? "grid-5" : "grid-2"}>
                    {section.subsections.map((subsection, idx) => {
                      const IconComponent = subsection.icon && iconMap[subsection.icon as keyof typeof iconMap]
                        ? iconMap[subsection.icon as keyof typeof iconMap]
                        : getSectionIcon(section, idx);
                      return (
                        <article key={idx} className={`card ${getCardColor(idx)}`} data-reveal style={{ "--reveal-delay": `${idx * 80}ms` } as React.CSSProperties}>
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

                {sectionList.length > 0 && (
                  <div className="grid-4">
                    {sectionList.map((item, itemIndex) => {
                      const IconComponent = getSectionIcon(section, itemIndex);
                      return (
                        <article key={itemIndex} className={`card ${getCardColor(itemIndex)}`} data-reveal style={{ "--reveal-delay": `${itemIndex * 80}ms` } as React.CSSProperties}>
                          <div className="icon">
                            <IconComponent size={24} />
                          </div>
                          <h3>{item}</h3>
                        </article>
                      );
                    })}
                  </div>
                )}
              </>
            )}

            {sectionList1.length > 0 && (
              <div className="pill-wrap support-list">
                {sectionList1.map((item, idx) => (
                  <span key={idx} className="pill">{item}</span>
                ))}
              </div>
            )}
            </div>

            {afterParagraphs.length > 0 && (
              <div className="section-extra-copy">
                {afterParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            )}
          </div>
        </section>
      );
      })}

     {useCaseSection && (
        <section className="section" id="use-cases" data-reveal>
          <div className="container">
            <div className="usecase-band">
              <div className="section-head">
                <span className="eyebrow">Use Cases</span>
                <h2>Common Use Cases</h2>
                {getVisibleParagraphs(useCaseSection.paragraphs).map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
                {getVisibleItems(useCaseSection.list).length > 0 && (
                  <div className="pill-wrap">
                    {getVisibleItems(useCaseSection.list).map((item, idx) => (
                      <span key={idx} className="pill">{item}</span>
                    ))}
                  </div>
                )}
              </div>
              <div className="usecase-panel">
                <div className="usecase-frame">
                  <div className="frame-top">
                    <div className="dots"><span></span><span></span><span></span></div>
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

      <section className="section" id="faq" data-reveal>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="faq-grid">
            {content.faqs.map((faq, idx) => (
              <article key={idx} className={`card ${getCardColor(idx)}`} data-reveal style={{ "--reveal-delay": `${idx * 70}ms` } as React.CSSProperties}>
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
