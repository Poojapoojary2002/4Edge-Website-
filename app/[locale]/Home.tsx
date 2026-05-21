"use client";

import type { ComponentType, ReactNode, SVGProps } from "react";
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  BarChart3,
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  ChevronRight,
  ClipboardCheck,
  Cpu,
  Factory,
  FileText,
  Gamepad2,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers3,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles,
  Users,
  Waypoints,
  Workflow,
} from "lucide-react";
import { primaryCtas, resolveLocalePath } from "@/src/config/site-navigation";
import { useRequestDemoContext } from "@/src/component/requestDemoModal/RequestDemoContext";

type ContentSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  subsections?: Array<{ title: string; paragraphs?: string[]; list?: string[] }>;
};

type HomeContent = {
  hero?: { headline?: string; subheadline?: string; ctas?: string[] };
  sections?: ContentSection[];
  faqs?: Array<{ question: string; answer: string }>;
};

type HomeProps = { locale: string; content?: HomeContent };
type LegacyHomeProps = { locale: string; content?: HomeContent | any };
type IconType = ComponentType<SVGProps<SVGSVGElement> & { className?: string }>;

const services = [
  {
    title: "Learning & Training Solutions",
    text: "Design and deploy structured programs that align training delivery with business outcomes.",
    items: ["LMS Implementation & Customization", "Content Development", "Assessments & Certification", "Learning Analytics"],
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    icon: GraduationCap,
    bg: "bg-[linear-gradient(180deg,rgba(223,241,255,0.86)_0%,rgba(255,255,255,0.98)_100%)]",
  },
  {
    title: "Custom Software & Platforms",
    text: "Build internal systems teams actually use, with better visibility, automation, and operational flow.",
    items: ["Business Platforms & Dashboards", "Workflow Automation Systems", "Internal Portals for HR, Ops, and Compliance", "Reporting & Analytics Systems"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    icon: Workflow,
    bg: "bg-[linear-gradient(180deg,rgba(227,247,229,0.84)_0%,rgba(255,255,255,0.98)_100%)]",
  },
  {
    title: "Game Development & Simulations",
    text: "Increase engagement and retention with immersive, scenario-based, and decision-driven learning experiences.",
    items: ["Serious Games for Training", "Simulation-Based Learning", "Cybersecurity Games", "Sales & Leadership Simulations"],
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
    icon: Gamepad2,
    bg: "bg-[linear-gradient(180deg,rgba(239,233,255,0.9)_0%,rgba(255,255,255,0.98)_100%)]",
  },
  {
    title: "E-Learning / XR / AR / VR Solutions",
    text: "Create immersive environments for safety, equipment, technical skills, and complex role-based practice.",
    items: ["VR Safety Training", "AR Equipment Guides", "Immersive Skill Simulations", "Virtual Labs & Walkthroughs"],
    image: "https://images.unsplash.com/photo-1626379953822-baec19c3accd?auto=format&fit=crop&w=1200&q=80",
    icon: MonitorSmartphone,
    bg: "bg-[linear-gradient(180deg,rgba(255,243,226,0.86)_0%,rgba(255,255,255,0.98)_100%)]",
  },
];

const audience = [
  { title: "Enterprises & Corporates", text: "Manage compliance, onboarding, and employee development across teams, locations, and departments.", icon: Building2 },
  { title: "HR & L&D Teams", text: "Track progress, improve completion rates, and build structured learning programs that actually work.", icon: Users },
  { title: "Training & EdTech Companies", text: "Deliver scalable, trackable learning experiences to clients and learners with clearer visibility.", icon: Briefcase },
  { title: "Compliance & Operations Leaders", text: "Run high-visibility training initiatives without fragmented tools and unclear reporting.", icon: ShieldCheck },
];

const resources = [
  { tag: "Blogs", title: "Thought Leadership and Insights", text: "Publish articles on learning systems, compliance training, digital transformation, and workforce development.", image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80", icon: BookOpen },
  { tag: "Case Studies", title: "Proof of Real Business Outcomes", text: "Show client stories, implementation complexity, and measurable results for enterprise decision-makers.", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80", icon: BadgeCheck },
  { tag: "FAQs", title: "Reduce Friction Before the Call", text: "Answer common questions on pricing, implementation, support, and delivery models before the first conversation.", image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80", icon: FileText },
];

function evenItems<T>(items: T[] = []) {
  return items.length > 1 && items.length % 2 !== 0 ? items.slice(0, -1) : items;
}

function findSection(sections: ContentSection[] | undefined, needle: string) {
  return sections?.find((section) => section.heading.toLowerCase().includes(needle));
}

function cleanQuestion(question: string) {
  return question.toLowerCase().includes("platform engineering company")
    ? "What is a digital learning platform?"
    : question.replace(/\s*\([^)]*change[^)]*\)\s*/gi, "").trim();
}

function iconForLabel(label: string): IconType {
  const value = label.toLowerCase();
  if (value.includes("multi-tenant") || value.includes("architecture")) return Layers3;
  if (value.includes("custom lms") || value.includes("learning")) return GraduationCap;
  if (value.includes("mobile") || value.includes("web")) return MonitorSmartphone;
  if (value.includes("report") || value.includes("analytics")) return BarChart3;
  if (value.includes("ai")) return Bot;
  if (value.includes("manufacturing") || value.includes("automobile")) return Factory;
  if (value.includes("health")) return HeartPulse;
  if (value.includes("financial")) return Landmark;
  if (value.includes("compliance")) return ClipboardCheck;
  if (value.includes("training")) return Users;
  if (value.includes("platform")) return Workflow;
  return Sparkles;
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,rgba(29,155,232,0.1),rgba(139,92,246,0.08))] px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-sky-700">
      <span className="h-2 w-2 rounded-full bg-[linear-gradient(135deg,#3bb54a_0%,#8b5cf6_100%)]" />
      {children}
    </span>
  );
}

function Heading({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text: string; light?: boolean }) {
  return (
    <div className="max-w-4xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className={`mt-5 text-4xl font-bold tracking-[-0.06em] sm:text-5xl lg:text-[3.35rem] ${light ? "text-white" : "text-slate-950"}`}>{title}</h2>
      <p className={`mt-4 max-w-3xl text-lg leading-8 ${light ? "text-white" : "text-slate-950"}`}>{text}</p>
    </div>
  );
}

export default function Home({ locale, content }: LegacyHomeProps) {
  const sections = content?.sections ?? [];
  const [openFaq, setOpenFaq] = useState(0);
  const hero = content?.hero;
  const why = findSection(sections, "why 4edge");
  const problem = findSection(sections, "fail to scale");
  const approach = findSection(sections, "platform engineering approach");
  const knest = findSection(sections, "k-nest");
  const capabilities = findSection(sections, "core platform engineering capabilities");
  const industries = findSection(sections, "industries we serve");
  const useCases = findSection(sections, "enterprise use cases");
  const impact = findSection(sections, "platform impact");
  const mission = findSection(sections, "our mission");
  const problemItems = evenItems(problem?.list ?? []);
  const capabilityItems = evenItems(capabilities?.subsections ?? []);
  const industryItems = evenItems(industries?.list ?? []);
  const impactItems = evenItems(impact?.list ?? []).slice(0, 4);
  const faqs = useMemo(
    () =>
      ((content?.faqs ?? []) as Array<{ question: string; answer: string }>)
        .slice(0, 10)
        .map((faq) => ({ ...faq, question: cleanQuestion(faq.question) })),
    [content?.faqs],
  );
  const demo = useRequestDemoContext();

  return (
    <div className="pb-4">
      <section className="px-4 pb-14 pt-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-4xl border border-white/80 bg-[radial-gradient(circle_at_top_right,rgba(59,181,74,0.1),transparent_22%),radial-gradient(circle_at_bottom_left,rgba(236,72,153,0.08),transparent_20%),linear-gradient(135deg,rgba(255,255,255,0.98)_0%,rgba(231,244,255,0.96)_100%)] p-6 shadow-[0_28px_70px_rgba(13,28,48,0.12)] sm:p-8 lg:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(360px,0.92fr)]">
            <div>
              <Eyebrow>Services-Led Learning Infrastructure</Eyebrow>
              <h1 className="mt-6 max-w-5xl text-5xl font-bold leading-[0.95] tracking-[-0.07em] text-slate-950 sm:text-6xl lg:text-[4.8rem]">{hero?.headline ?? content?.hero?.headline}</h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-950">{hero?.subheadline ?? content?.hero?.subheadline}</p>
              <p className="mt-4 max-w-3xl text-lg font-bold leading-8 text-slate-950">{content?.sections?.[0]?.paragraphs?.[0] ?? why?.paragraphs?.[0] ?? "From onboarding to compliance to leadership training, 4Edge brings strategy, services, platforms, and delivery together in one scalable system."}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <button onClick={() => demo.open()} className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#1d9be8_0%,#3bb54a_100%)] px-6 text-base font-black text-white shadow-[0_16px_30px_rgba(29,155,232,0.22)] transition-transform hover:-translate-y-0.5">{hero?.ctas?.[0] ?? "Request a Demo"}</button>
                <button onClick={() => demo.open("expert")} className="inline-flex min-h-12 items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 text-base font-black text-slate-950 transition-transform hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(139,92,246,0.14)]">{hero?.ctas?.[1] ?? "Talk to an Expert"}</button>
              </div>
              <p className="mt-6 text-lg text-slate-950">Trusted by growing enterprises, training teams, and global organizations.</p>
            </div>

            <div className="grid gap-4">
              <div className="overflow-hidden rounded-[1.6rem] shadow-[0_16px_36px_rgba(13,28,48,0.14)] h-80">
                <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80" alt="Enterprise training collaboration" className="h-full w-full object-cover rounded-[1.6rem]" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {impactItems.slice(0, 2).map((item, index) => (
                  <div key={item} className={`rounded-[1.4rem] border border-slate-200 p-5 shadow-[0_16px_36px_rgba(13,28,48,0.08)] ${index === 0 ? "bg-[linear-gradient(135deg,rgba(29,155,232,0.12),rgba(255,255,255,0.94))]" : "bg-[linear-gradient(135deg,rgba(59,181,74,0.14),rgba(255,255,255,0.94))]"}`}>
                    <strong className="block text-2xl font-black tracking-[-0.04em] text-slate-950">{item.split(" ").shift()}</strong>
                    <p className="mt-2 text-lg leading-7 text-slate-950">{item.replace(/^[^\s]+\s*/, "")}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Heading eyebrow="Who This Is For" title="Built for Teams That Cannot Afford Inefficient Training" text="4Edge is designed for organizations that need more than a platform. We help companies build structured learning systems that improve execution, compliance, and scale." />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {audience.map((card, index) => {
              const Icon = card.icon;
              const tone = ["text-sky-700 bg-[linear-gradient(135deg,rgba(29,155,232,0.14),rgba(255,255,255,0.9))]", "text-green-700 bg-[linear-gradient(135deg,rgba(59,181,74,0.14),rgba(255,255,255,0.9))]", "text-violet-700 bg-[linear-gradient(135deg,rgba(139,92,246,0.14),rgba(255,255,255,0.9))]", "text-amber-700 bg-[linear-gradient(135deg,rgba(245,158,11,0.16),rgba(255,255,255,0.9))]"][index];
              return (
                <article key={card.title} className="rounded-[1.75rem] border border-slate-200 bg-[linear-gradient(180deg,rgba(255,255,255,0.98)_0%,rgba(249,252,255,0.94)_100%)] p-7 shadow-[0_16px_36px_rgba(13,28,48,0.08)]">
                  <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${tone}`}><Icon className="h-7 w-7" /></div>
                  <h3 className="mt-5 text-2xl font-bold tracking-[-0.04em] text-slate-950">{card.title}</h3>
                  <p className="mt-3 text-lg leading-8 text-slate-950">{card.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-4xl bg-[linear-gradient(180deg,#0f1a2a_0%,#25325d_52%,#15253c_100%)] p-8 text-white shadow-[0_28px_70px_rgba(13,28,48,0.12)] sm:p-10">
          <Heading eyebrow="The Problem" title="Most Training Systems Do Not Fail Because of Content. They Fail Because of Structure." text={problem?.paragraphs?.[0] ?? "Disconnected platforms, manual reporting, and inconsistent delivery create friction for both learners and leaders."} light />
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {problemItems.map((item, index) => (
              <div key={item} className={`rounded-3xl border border-white/10 p-5 ${["bg-[linear-gradient(135deg,rgba(29,155,232,0.16),rgba(255,255,255,0.04))]", "bg-[linear-gradient(135deg,rgba(59,181,74,0.16),rgba(255,255,255,0.04))]", "bg-[linear-gradient(135deg,rgba(139,92,246,0.16),rgba(255,255,255,0.04))]", "bg-[linear-gradient(135deg,rgba(245,158,11,0.16),rgba(255,255,255,0.04))]"][index]}`}>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10"><ChevronRight className="h-5 w-5 text-white" /></div>
                <p className="mt-4 text-lg leading-8 text-white">{item}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-2xl font-black tracking-[-0.04em] text-white">You do not need more tools. You need a system.</p>
        </div>
      </section>

      <section id="services" className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Heading eyebrow="Services" title="Everything You Need to Build and Scale Learning" text={approach?.paragraphs?.[0] ?? "4Edge combines services, implementation, and delivery into a broader business story that supports real execution."} />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {services.map((card) => {
              return (
                <article key={card.title} className={`flex flex-col overflow-hidden rounded-[1.75rem] border border-slate-200 shadow-[0_16px_36px_rgba(13,28,48,0.08)] ${card.bg}`}>
                  <div className="relative overflow-hidden rounded-t-[1.75rem] border-b border-white/60">
                    <img src={card.image} alt={card.title} className="h-52 w-full object-cover" />
                    <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(12,23,37,0.16),rgba(12,23,37,0.04))]" />
                  </div>
                  <div className="p-7">
                    <h3 className="text-2xl font-bold tracking-[-0.04em] text-slate-950">{card.title}</h3>
                    <p className="mt-3 text-lg leading-8 text-slate-950">{card.text}</p>
                    <ul className="mt-5 grid gap-3">
                      {card.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-lg leading-8 text-slate-950"><span className="mt-2 h-2.5 w-2.5 rounded-full bg-[#3bb54a]" /><span>{item}</span></li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Heading eyebrow="Capabilities" title="Core Platform Engineering Capabilities" text={capabilities?.paragraphs?.[0] ?? "Our platform engineering expertise enables enterprise-grade digital systems that scale cleanly."} />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {capabilityItems.map((item, index) => {
              const Icon = iconForLabel(item.title);
              const tone = ["bg-[linear-gradient(180deg,rgba(223,241,255,0.88)_0%,rgba(255,255,255,0.96)_100%)]", "bg-[linear-gradient(180deg,rgba(227,247,229,0.84)_0%,rgba(255,255,255,0.96)_100%)]", "bg-[linear-gradient(180deg,rgba(239,233,255,0.9)_0%,rgba(255,255,255,0.96)_100%)]", "bg-[linear-gradient(180deg,rgba(255,244,214,0.88)_0%,rgba(255,255,255,0.96)_100%)]"][index];
              return (
                <article key={item.title} className={`rounded-[1.75rem] border border-slate-200 p-7 shadow-[0_16px_36px_rgba(13,28,48,0.08)] ${tone}`}>
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-slate-950 shadow-[0_8px_20px_rgba(13,28,48,0.08)]"><Icon className="h-7 w-7" /></div>
                  <h3 className="mt-5 text-2xl font-bold tracking-[-0.04em] text-slate-950">{item.title}</h3>
                  <p className="mt-3 text-lg leading-8 text-slate-950">{item.paragraphs?.[0]}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="compliance" className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-8 rounded-4xl border border-slate-200 bg-[linear-gradient(135deg,#ffffff_0%,#e8f5ff_45%,#f3ebff_72%,#eefce8_100%)] p-8 shadow-[0_16px_36px_rgba(13,28,48,0.08)] lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.9fr)]">
          <div>
            <Eyebrow>Compliance</Eyebrow>
            <h2 className="mt-5 text-4xl font-bold tracking-[-0.06em] text-slate-950 sm:text-5xl">Compliance Training That Stays Structured, Visible, and Audit-Ready</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-950">{useCases?.subsections?.find((item) => item.title.toLowerCase().includes("compliance"))?.paragraphs?.[0] ?? "4Edge helps organizations manage compliance learning with clear tracking, certification workflows, reporting visibility, and scalable delivery across teams and locations."}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {["Compliance Training", "Certification Tracking", "Audit Readiness", "Policy Rollouts"].map((pill) => (
                <span key={pill} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-black text-slate-950 shadow-[0_8px_20px_rgba(13,28,48,0.06)]">{pill}</span>
              ))}
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[1.7rem]">
            <img src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80" alt="Compliance training dashboard" className="h-88 w-full object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(12,23,37,0.22),rgba(12,23,37,0.08))]" />
            <div className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-slate-950/65 px-4 py-2 text-sm font-black text-white"><ShieldCheck className="h-4 w-4" />Compliance training systems</div>
          </div>
        </div>
      </section>

      <section id="products" className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(320px,1.05fr)]">
          <div>
            <Heading eyebrow="Products" title="K-Nest LMS Supports the Broader 4Edge Service Ecosystem" text={knest?.paragraphs?.[0] ?? "K-Nest LMS supports delivery, tracking, compliance, and scale inside larger client solutions."} />
            <div className="mt-6 flex flex-wrap gap-3">
              {evenItems(knest?.list ?? []).map((item) => (
                <span key={item} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-black text-slate-950 shadow-[0_8px_20px_rgba(13,28,48,0.06)]">{item}</span>
              ))}
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {impactItems.map((item) => (
                <div key={item} className="rounded-[1.4rem] border border-slate-200 bg-white p-5 shadow-[0_16px_36px_rgba(13,28,48,0.08)]">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(29,155,232,0.12),rgba(59,181,74,0.14))] text-slate-950"><BadgeCheck className="h-5 w-5" /></div>
                  <p className="mt-4 text-lg font-bold leading-8 text-slate-950">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[1.8rem] bg-[linear-gradient(180deg,#1699e0_0%,#8b5cf6_42%,#123654_100%)] p-5 shadow-[0_28px_70px_rgba(13,28,48,0.12)]">
            <div className="rounded-[1.4rem] bg-white p-5">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex gap-2"><span className="h-3 w-3 rounded-full bg-[#ff5f57]" /><span className="h-3 w-3 rounded-full bg-[#febc2e]" /><span className="h-3 w-3 rounded-full bg-[#28c840]" /></div>
                <div className="inline-flex items-center gap-2 text-base font-black text-slate-950"><Layers3 className="h-4 w-4" />K-Nest LMS</div>
              </div>
              <div className="grid gap-4 lg:grid-cols-[90px_minmax(0,1fr)]">
                <div className="rounded-[1.2rem] bg-[linear-gradient(180deg,#f2f9ff_0%,#eef3ff_100%)] p-3">
                  <div className="space-y-3">
                    {[Users, BookOpen, BarChart3, ShieldCheck].map((Icon, index) => (
                      <div key={index} className="flex h-12 items-center justify-center rounded-2xl bg-white text-slate-950 shadow-[0_6px_14px_rgba(13,28,48,0.08)]"><Icon className="h-5 w-5" /></div>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-3">
                    {[{ label: "Programs", value: "84" }, { label: "Active Learners", value: "12.4k" }, { label: "Completion Rate", value: "93%" }].map((stat) => (
                      <div key={stat.label} className="rounded-[1.2rem] bg-[linear-gradient(180deg,#f7fbff_0%,#eef6ff_100%)] p-4">
                        <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-950">{stat.label}</p>
                        <p className="mt-2 text-2xl font-black tracking-[-0.04em] text-slate-950">{stat.value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="overflow-hidden rounded-[1.2rem] border border-slate-200">
                    <img src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80" alt="K-Nest LMS analytics dashboard" className="h-56 w-full object-cover" />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {["Custom learning paths and role-based training", "Advanced reporting and analytics"].map((feature) => (
                      <div key={feature} className="rounded-[1.2rem] border border-slate-200 bg-white p-4">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(29,155,232,0.12),rgba(139,92,246,0.12))] text-slate-950"><Cpu className="h-5 w-5" /></div>
                        <p className="mt-3 text-lg font-bold leading-7 text-slate-950">{feature}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="solutions" className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Heading eyebrow="Solutions" title="Solutions Built for Real-World Training Needs" text={industries?.paragraphs?.[0] ?? "Position 4Edge by industry and use case so buyers can quickly recognize the fit."} />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="rounded-[1.75rem] border border-slate-200 bg-[linear-gradient(180deg,rgba(223,241,255,0.88)_0%,rgba(255,255,255,0.96)_100%)] p-7 shadow-[0_16px_36px_rgba(13,28,48,0.08)]">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-slate-950 shadow-[0_8px_20px_rgba(13,28,48,0.08)]"><Factory className="h-7 w-7" /></div>
              <h3 className="mt-5 text-2xl font-bold tracking-[-0.04em] text-slate-950">Industry Solutions</h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {industryItems.map((item) => {
                  const Icon = iconForLabel(item);
                  return <div key={item} className="flex items-start gap-3 rounded-[1.2rem] bg-white/80 p-4"><Icon className="mt-1 h-5 w-5 shrink-0 text-slate-950" /><span className="text-lg leading-7 text-slate-950">{item}</span></div>;
                })}
              </div>
            </article>
            <article className="rounded-[1.75rem] border border-slate-200 bg-[linear-gradient(180deg,rgba(227,247,229,0.84)_0%,rgba(255,255,255,0.96)_100%)] p-7 shadow-[0_16px_36px_rgba(13,28,48,0.08)]">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-slate-950 shadow-[0_8px_20px_rgba(13,28,48,0.08)]"><Waypoints className="h-7 w-7" /></div>
              <h3 className="mt-5 text-2xl font-bold tracking-[-0.04em] text-slate-950">Enterprise Use Cases</h3>
              <div className="mt-5 grid gap-4">
                {evenItems(useCases?.subsections ?? []).map((item) => {
                  const Icon = iconForLabel(item.title);
                  return (
                    <div key={item.title} className="rounded-[1.2rem] bg-white/85 p-5">
                      <div className="flex items-start gap-3">
                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(29,155,232,0.12),rgba(59,181,74,0.14))] text-slate-950"><Icon className="h-5 w-5" /></div>
                        <div>
                          <h4 className="text-xl font-semibold tracking-[-0.04em] text-slate-950">{item.title}</h4>
                          <p className="mt-2 text-lg leading-8 text-slate-950">{item.paragraphs?.[0]}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="resources" className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Heading eyebrow="Resources" title="Build Trust with Content, Proof, and Expertise" text="A strong homepage should make space for authority-building assets that support conversion and help enterprise buyers move forward with confidence." />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {resources.map((card, index) => {
              const tone = ["bg-[linear-gradient(180deg,rgba(223,241,255,0.88)_0%,rgba(255,255,255,0.96)_100%)]", "bg-[linear-gradient(180deg,rgba(227,247,229,0.84)_0%,rgba(255,255,255,0.96)_100%)]", "bg-[linear-gradient(180deg,rgba(239,233,255,0.9)_0%,rgba(255,255,255,0.96)_100%)]"][index];
              return (
                <article key={card.tag} className={`flex flex-col overflow-hidden rounded-[1.75rem] border border-slate-200 shadow-[0_16px_36px_rgba(13,28,48,0.08)] ${tone}`}>
                  <div className="relative overflow-hidden rounded-t-[1.75rem] border-b border-white/60">
                    <img src={card.image} alt={card.title} className="h-52 w-full object-cover" />
                    <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(12,23,37,0.14),rgba(12,23,37,0.03))]" />
                  </div>
                  <div className="p-7">
                    <div className="inline-flex items-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 shadow-[0_8px_20px_rgba(13,28,48,0.06)]">{card.tag}</div>
                    <h3 className="mt-5 text-2xl font-bold tracking-[-0.04em] text-slate-950">{card.title}</h3>
                    <p className="mt-3 text-lg leading-8 text-slate-950">{card.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="faq" className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-4xl bg-[linear-gradient(180deg,#e9f5ff_0%,#f5fbff_100%)] p-8 sm:p-10">
          <Heading eyebrow="FAQs" title="Answers That Reduce Friction Before the First Conversation" text="Clear answers help teams understand platform fit, implementation scope, and what scalable delivery actually looks like." />
          <div className="mt-10 grid gap-3 sm:gap-4">
            {faqs.map((faq, index) => (
              <div key={faq.question} className="overflow-hidden rounded-2xl bg-white shadow-[0_10px_24px_rgba(13,28,48,0.08)]">
                <button type="button" className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6" onClick={() => setOpenFaq((current) => (current === index ? -1 : index))} aria-expanded={openFaq === index}>
                  <span className="text-lg font-black leading-8 text-slate-950 sm:text-xl">{faq.question}</span>
                  <ChevronRight className={`h-5 w-5 shrink-0 text-slate-950 transition-transform ${openFaq === index ? "rotate-90" : ""}`} />
                </button>
                {openFaq === index ? <div className="px-5 pb-5 sm:px-6 sm:pb-6"><p className="border-t border-slate-200 pt-4 text-lg leading-8 text-slate-950">{faq.answer}</p></div> : null}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
