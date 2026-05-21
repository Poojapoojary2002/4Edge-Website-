"use client";

import * as React from "react";
import RequestDemoModal from "@/src/component/requestDemoModal/RequestDemoModal";
import { useRequestDemoContext } from "@/src/component/requestDemoModal/RequestDemoContext";
import {
  BarChart3,
  FileCheck,
  Layers3,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles,
  Users,
  Waypoints,
  Workflow,
} from "@/src/lib/lucide-react";

type ProductSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  list1?: string[];
  subsections?: Array<{
    title?: string;
    paragraphs?: string[];
    list?: string[];
  }>;
  paragraphAfter?: string[];
  ParagraphAfter?: string[];
  paragraphsAfter?: string[];
};

type ProductContent = {
  meta: {
    title: string;
    description: string;
    url?: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    trustBadge: string;
    image: string;
    ctas: string[];
  };
  sections: ProductSection[];
  faqs: Array<{
    question: string;
    answer: string;
  }>;
};

type ProductPageProps = {
  locale: string;
  content: ProductContent;
};

const cardColors = ["card-blue", "card-green", "card-purple", "card-amber"];
const asIcon = (icon: unknown) => icon as React.ElementType;
const hoverCardIcons: React.ElementType[] = [
  asIcon(Layers3),
  asIcon(Workflow),
  asIcon(MonitorSmartphone),
  asIcon(Sparkles),
  asIcon(BarChart3),
  asIcon(Waypoints),
  asIcon(Users),
  asIcon(FileCheck),
  asIcon(ShieldCheck),
];

const getCardColor = (index: number) => cardColors[index % cardColors.length];

const normalize = (value: string) => value.toLowerCase().replace(/\s+/g, " ").trim();

const getItems = (items?: string[]) => items?.filter((item) => item.trim().length > 0) || [];

const getParagraphs = (paragraphs?: string[]) =>
  paragraphs?.filter((paragraph) => paragraph.trim().length > 0) || [];

const getParagraphAfter = (section: ProductSection) =>
  getParagraphs(section.ParagraphAfter || section.paragraphAfter || section.paragraphsAfter);

const getInitials = (value?: string) => {
  if (!value) return "";
  return value
    .replace(/[^\w\s&+-]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
};

const hasContent = (section?: ProductSection) => {
  if (!section) return false;
  return Boolean(
    section.heading.trim() ||
      getParagraphs(section.paragraphs).length ||
      getItems(section.list).length ||
      getItems(section.list1).length ||
      getParagraphAfter(section).length ||
      section.subsections?.length
  );
};

const isFinalCta = (section: ProductSection) =>
  normalize(section.heading) === "ready to launch a scalable enterprise lms?";

const isProblem = (section: ProductSection) =>
  normalize(section.heading) === "the problem with traditional lms platforms";

const isStory = (section: ProductSection) =>
  normalize(section.heading) === "a scalable, platform-driven approach to enterprise learning";

const isFeatureSection = (section: ProductSection) =>
  normalize(section.heading) === "key features of k-nest lms platform";

const isUseCaseSection = (section: ProductSection) =>
  normalize(section.heading) === "enterprise use cases of k-nest lms";

const isDeploymentSection = (section: ProductSection) =>
  normalize(section.heading) === "flexible deployment options:";

const isContentIntroSection = (section: ProductSection) =>
  normalize(section.heading) === "launch learning faster with ready-to-deploy microlearning content";

const isLearningCategoriesSection = (section: ProductSection) =>
  normalize(section.heading) === "available learning categories";

const isContentBenefitsSection = (section: ProductSection) =>
  normalize(section.heading) === "key benefits";

const isFlexibleUsageSection = (section: ProductSection) =>
  normalize(section.heading) === "flexible usage";

const isIndustriesSection = (section: ProductSection) =>
  normalize(section.heading) === "industries we serve";

const isTechnologySection = (section: ProductSection) =>
  normalize(section.heading) === "enterprise-grade technology & security";

const isEnterpriseProofSection = (section: ProductSection) =>
  normalize(section.heading) === "real enterprise use cases";

const isWhyChooseSection = (section: ProductSection) =>
  normalize(section.heading) === "why choose k-nest lms";

const isScaleSection = (section: ProductSection) =>
  normalize(section.heading) === "built to scale with your business";

const makeId = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

function SectionHead({ section }: { section: ProductSection }) {
  const paragraphs = getParagraphs(section.paragraphs);

  return (
    <div className="product-section-head">
      {section.heading && <span className="product-eyebrow">{section.heading}</span>}
      {section.heading && <h2>{section.heading}</h2>}
      {paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>
  );
}

function List({ items }: { items?: string[] }) {
  const visibleItems = getItems(items);
  if (!visibleItems.length) return null;

  return (
    <ul className="product-list">
      {visibleItems.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

function CardGrid({
  section,
  columns = 4,
  hoverReveal = false,
  compact = false,
}: {
  section: ProductSection;
  columns?: 2 | 3 | 4;
  hoverReveal?: boolean;
  compact?: boolean;
}) {
  const listItems = getItems(section.list);
  const subsections = section.subsections || [];
  const gridItems =
    subsections.length > 0
      ? subsections.map((subsection) => ({
          title: subsection.title,
          paragraphs: getParagraphs(subsection.paragraphs),
          list: getItems(subsection.list),
        }))
      : listItems.map((item) => ({
          title: item,
          paragraphs: [],
          list: [],
        }));

  if (!gridItems.length) return null;

  return (
    <div className={`product-grid product-grid-${columns}`}>
      {gridItems.map((item, index) => {
        const IconComponent = hoverCardIcons[index % hoverCardIcons.length];

        return (
          <article
            key={`${item.title || "item"}-${index}`}
            className={`product-card ${getCardColor(index)} ${hoverReveal ? "product-hover-card" : ""} ${
              compact ? "product-hover-card-compact" : ""
            }`}
            tabIndex={hoverReveal ? 0 : undefined}
          >
            <div className="product-hover-front">
              <div className="product-icon" aria-hidden="true">
                {hoverReveal ? <IconComponent size={46} strokeWidth={1.8} /> : getInitials(item.title) || index + 1}
              </div>
              {item.title && <h3>{item.title}</h3>}
            </div>

            <div className="product-hover-back">
              {item.paragraphs.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex}>{paragraph}</p>
              ))}
              <List items={item.list} />
            </div>
          </article>
        );
      })}
    </div>
  );
}

function GenericSection({ section }: { section: ProductSection }) {
  const after = getParagraphAfter(section);

  return (
    <section className="product-section" id={section.heading ? makeId(section.heading) : undefined}>
      <div className="product-container">
        <SectionHead section={section} />
        <CardGrid section={section} columns={section.subsections && section.subsections.length <= 2 ? 2 : 4} />
        {!section.subsections?.length && <List items={section.list} />}
        {after.length > 0 && (
          <div className="product-extra-copy">
            {after.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default function ProductPage({ locale, content }: ProductPageProps) {
   const demo = useRequestDemoContext();
  const [dashboardCounts, setDashboardCounts] = React.useState({ deployment: 0, modules: 0 });

  React.useEffect(() => {
    const revealItems = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".product-page-template .product-hero-shell, .product-page-template .product-section, .product-page-template .product-card, .product-page-template .product-panel, .product-page-template .product-faq-item"
      )
    );

    revealItems.forEach((item) => item.classList.add("product-reveal"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    let animationFrame = 0;
    const duration = 1200;
    const startedAt = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setDashboardCounts({
        deployment: Math.round(48 * easedProgress),
        modules: Math.round(400 * easedProgress),
      });

      if (progress < 1) {
        animationFrame = requestAnimationFrame(tick);
      }
    };

    animationFrame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(animationFrame);
  }, []);

  const intro = content.sections.find((section) => normalize(section.heading) === "intro section");
  const heroBenefits = content.sections.find((section) => normalize(section.heading).includes("key benefits"));
  const problem = content.sections.find(isProblem);
  const story = content.sections.find(isStory);
  const features = content.sections.find(isFeatureSection);
  const useCases = content.sections.find(isUseCaseSection);
  const deployment = content.sections.find(isDeploymentSection);
  const contentIntro = content.sections.find(isContentIntroSection);
  const learningCategories = content.sections.find(isLearningCategoriesSection);
  const contentBenefits = content.sections.filter(isContentBenefitsSection)[1];
  const flexibleUsage = content.sections.find(isFlexibleUsageSection);
  const industries = content.sections.find(isIndustriesSection);
  const technology = content.sections.find(isTechnologySection);
  const enterpriseProof = content.sections.find(isEnterpriseProofSection);
  const whyChoose = content.sections.find(isWhyChooseSection);
  const scale = content.sections.find(isScaleSection);
  const finalCta = content.sections.find(isFinalCta);

  const renderedSections = new Set(
    [
      intro,
      heroBenefits,
      problem,
      story,
      features,
      useCases,
      deployment,
      contentIntro,
      learningCategories,
      contentBenefits,
      flexibleUsage,
      industries,
      technology,
      enterpriseProof,
      whyChoose,
      scale,
      finalCta,
    ]
      .filter(Boolean)
      .map((section) => section as ProductSection)
  );

  const remainingSections = content.sections.filter((section) => hasContent(section) && !renderedSections.has(section));
  const heroBenefitItems = getItems(heroBenefits?.list).slice(0, 4);
  const introParagraphs = getParagraphs(intro?.paragraphs);

  return (
    <main className="product-page-template">
      <section className="product-hero">
        <div className="product-container">
          <div className="product-hero-shell">
            <div className="product-hero-grid">
              <div className="product-hero-copy">
                <span className="product-eyebrow">{content.hero.subheadline}</span>
                <h1>{content.hero.headline}</h1>
                {content.hero.trustBadge && <p className="product-lead">{content.hero.trustBadge}</p>}
                {introParagraphs.slice(2).map((paragraph, index) => (
                  <p key={index} className="product-support">
                    {paragraph}
                  </p>
                ))}

                <div className="product-hero-actions">
                  {content.hero.ctas[0] && (
                      <button onClick={() => demo.open(content.hero.headline)} className="product-button product-button-primary" style={{ color: "#ffffff" , fontWeight: "400"}}>
                      {content.hero.ctas?.[0] || "Talk to an Expert"}
                    </button>
                  )}
                  {content.hero.ctas[1] && (
                    <a className="product-button product-button-secondary" href="#key-features-of-k-nest-lms-platform"style={{ fontWeight: "400" }}>
                      {content.hero.ctas[1]}
                    </a>
                  )}
                </div>

                {heroBenefitItems.length > 0 && (
                  <div className="product-hero-benefits">
                    {heroBenefitItems.map((item, index) => (
                      <div key={index} className="product-hero-benefit">
                        <strong>{item}</strong>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="product-hero-visual" aria-hidden="true">
                <div className="product-dashboard-card">
                  <h3>Enterprise learning dashboard</h3>
                  <p>
                    Built for organizations that need one platform for onboarding, compliance, role-based learning, and partner training.
                  </p>
                  <div className="product-dashboard-shell">
                    <div className="product-dashboard-top">
                      <span>Learning adoption</span>
                      <span>Live analytics</span>
                    </div>
                    <div className="product-dashboard-bars">
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                    <div className="product-dashboard-meta">
                      <div className="product-dashboard-metric">
                        <strong>{dashboardCounts.deployment} hrs</strong>
                        <span>deployment readiness</span>
                      </div>
                      <div className="product-dashboard-metric">
                        <strong>{dashboardCounts.modules}+</strong>
                        <span>microlearning modules</span>
                      </div>
                      <div className="product-dashboard-metric">
                        <strong>ISO</strong>
                        <span>27001 certified platform signal</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {problem && (
        <section className="product-section product-problem-section" id={makeId(problem.heading)}>
          <div className="product-container product-problem-band">
            <div className="product-problem-panel">
              <span className="product-eyebrow">{problem.heading}</span>
              <h2>{problem.heading}</h2>
              {getParagraphs(problem.paragraphs).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              {getParagraphAfter(problem).map((paragraph, index) => (
                <div key={index} className="product-problem-note">
                  {paragraph}
                </div>
              ))}
            </div>
            <div className="product-grid product-grid-2">
              {getItems(problem.list).map((item, index) => (
                <article key={index} className={`product-card ${getCardColor(index)}`}>
                  <h3>{item}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {story && (
        <section className="product-section product-story-section" id={makeId(story.heading)}>
          <div className="product-container">
            <div className="product-story-band">
              <div>
                <span className="product-eyebrow">{story.heading}</span>
                <h2>{story.heading}</h2>
                {getParagraphs(story.paragraphs).map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              <div className="product-story-cards">
                {getItems(story.list).map((item, index) => (
                  <div key={index} className="product-story-card">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {features && (
        <section className="product-section" id={makeId(features.heading)}>
          <div className="product-container">
            <SectionHead section={features} />
            <CardGrid section={features} columns={3} hoverReveal />
          </div>
        </section>
      )}

      {(useCases || deployment) && (
        <section className="product-section product-usecase-section" id={useCases ? makeId(useCases.heading) : undefined}>
          <div className="product-container">
            {useCases && <SectionHead section={useCases} />}
            {useCases && (
              <div className="product-usecase-grid">
                {getItems(useCases.list).map((item, index) => (
                  <article key={index} className="product-card product-usecase-card">
                    <div className="product-image-card">
                      <div className="product-image-copy">
                        <strong>{item}</strong>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
            {deployment && getItems(deployment.list).length > 0 && (
              <div className="product-pill-row">
                {getItems(deployment.list).map((item, index) => (
                  <span key={index} className="product-pill">
                    {item}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {(contentIntro || learningCategories || contentBenefits || flexibleUsage) && (
        <section className="product-section" id={contentIntro ? makeId(contentIntro.heading) : undefined}>
          <div className="product-container">
            {contentIntro && <SectionHead section={contentIntro} />}
            <div className="product-grid product-grid-2">
              {learningCategories && (
                <article className="product-card card-blue">
                  <h3 className="font-bold">{learningCategories.heading}</h3>
                  <List items={learningCategories.list} />
                </article>
              )}
              {contentBenefits && (
                <article className="product-card card-green">
                  <h3 className="font-bold">{contentBenefits.heading}</h3>
                  <List items={contentBenefits.list} />
                </article>
              )}
            </div>
            {flexibleUsage && (
              <>
                <div className="product-section-head product-compact-head">
                  <span className="product-eyebrow">{flexibleUsage.heading}</span>
                  <h2>{flexibleUsage.heading}</h2>
                  {getParagraphs(flexibleUsage.paragraphs).map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
                <div className="product-pill-row">
                  {getItems(flexibleUsage.list).map((item, index) => (
                    <span key={index} className="product-pill">
                      {item}
                    </span>
                  ))}
                </div>
                {getParagraphAfter(flexibleUsage).map((paragraph, index) => (
                  <div key={index} className="product-extra-copy">
                    <p>{paragraph}</p>
                  </div>
                ))}
              </>
            )}
          </div>
        </section>
      )}

      {(industries || technology) && (
        <section className="product-section product-industry-tech-section">
          <div className="product-container">
            {industries && (
              <div className="product-industry-showcase">
                <div className="product-section-head">
                  <span className="product-eyebrow">{industries.heading}</span>
                  <h2>{industries.heading}</h2>
                </div>
                <div className="product-industry-shell">
                  {getParagraphs(industries.paragraphs).map((paragraph, index) => (
                    <div key={index} className="product-insight-line">
                      {paragraph}
                    </div>
                  ))}
                 <div
                className="product-industry-cloud"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                {getItems(industries.list).map((item, index) => {
                  const IconComponent =
                    hoverCardIcons[index % hoverCardIcons.length];

                  return (
                    <div key={index} className="product-industry-chip">
                      <IconComponent size={24} strokeWidth={1.8} />
                      <span>{item}</span>
                    </div>
                  );
                })}
              </div>
                </div>
              </div>
            )}
            {technology && (
              <div className="product-tech-showcase">
                <div className="product-section-head">
                  <span className="product-eyebrow">{technology.heading}</span>
                  <h2>{technology.heading}</h2>
                </div>
                {getParagraphs(technology.paragraphs).map((paragraph, index) => (
                  <div key={index} className="product-insight-line product-tech-insight">
                    {paragraph}
                  </div>
                ))}
                <div className="product-tech-lanes">
                  {technology.subsections?.map((subsection, index) => (
                    <div key={index} className="product-tech-lane">
                      {subsection.title && <h3>{subsection.title}</h3>}
                      <div className="product-tech-points">
                        {getItems(subsection.list).map((item, itemIndex) => {
                          const IconComponent = hoverCardIcons[(index + itemIndex) % hoverCardIcons.length];
                          return (
                            <div key={itemIndex} className="product-tech-point">
                              <IconComponent size={20} strokeWidth={1.8} />
                              <span>{item}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {enterpriseProof && (
        <section className="product-section" id={makeId(enterpriseProof.heading)}>
          <div className="product-container">
            <SectionHead section={enterpriseProof} />
            <CardGrid section={enterpriseProof} columns={2} hoverReveal compact />
          </div>
        </section>
      )}

      {(whyChoose || scale) && (
        <section className="product-section">
          <div className="product-container">
            {whyChoose && <SectionHead section={whyChoose} />}
            <div className="product-grid product-grid-2">
              {whyChoose && (
                <article className="product-card">
                  <h3 className="font-bold">{whyChoose.heading}</h3>
                  <List items={whyChoose.list} />
                </article>
              )}
              {scale && (
                <article className="product-card">
                  <h3 className="font-bold">{scale.heading}</h3>
                  {getParagraphs(scale.paragraphs).map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                  <List items={scale.list} />
                </article>
              )}
            </div>
          </div>
        </section>
      )}

      {remainingSections.map((section, index) => (
        <GenericSection key={`${section.heading || "section"}-${index}`} section={section} />
      ))}

      {content.faqs.length > 0 && (
        <section className="product-section" id="faq">
          <div className="product-container">
            <div className="product-faq-grid">
              {content.faqs.map((faq, index) => (
                <details key={index} className="product-faq-item">
                  <summary>{faq.question}</summary>
                  <div className="product-faq-answer">
                    {faq.answer.split("\n\n").map((paragraph, paragraphIndex) => (
                      <p key={paragraphIndex}>{paragraph}</p>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}



      <RequestDemoModal isOpen={demo.isOpen} onClose={demo.close} pageTitle={content.hero.headline} />
      <style>{productStyles}</style>
    </main>
  );
}

const productStyles = `
  .product-page-template {
    --product-bg: #eef6ff;
    --product-surface: #ffffff;
    --product-text: #122235;
    --product-muted: #5f7188;
    --product-line: rgba(18, 34, 53, 0.08);
    --product-primary: #1d9be8;
    --product-primary-dark: #0d72c5;
    --product-accent: #3bb54a;
    --product-purple: #8b5cf6;
    --product-purple-soft: rgba(139, 92, 246, 0.14);
    --product-teal-soft: rgba(29, 155, 232, 0.14);
    --product-green-soft: rgba(59, 181, 74, 0.14);
    --product-amber-soft: rgba(245, 158, 11, 0.16);
    --product-peach-soft: rgba(255, 159, 67, 0.16);
    --product-shadow-lg: 0 28px 70px rgba(13, 28, 48, 0.12);
    --product-shadow-md: 0 16px 36px rgba(13, 28, 48, 0.08);
    --product-container: 1180px;
    color: var(--product-text);
    background:
      radial-gradient(circle at top left, rgba(29, 155, 232, 0.15), transparent 24%),
      radial-gradient(circle at top right, rgba(59, 181, 74, 0.1), transparent 18%),
      linear-gradient(180deg, #fbfdff 0%, var(--product-bg) 100%);
  }

  .product-page-template * {
    box-sizing: border-box;
  }

  .product-container {
    width: min(var(--product-container), calc(100% - 40px));
    margin: 0 auto;
  }

  .product-reveal {
    opacity: 0;
    transform: translateY(34px);
    transition: opacity 0.72s ease, transform 0.72s ease;
  }

  .product-reveal.is-visible {
    opacity: 1;
    transform: translateY(0);
  }

  @media (prefers-reduced-motion: reduce) {
    .product-reveal {
      opacity: 1;
      transform: none;
      transition: none;
    }
  }

  .product-section {
    padding: 46px 0;
  }

  .product-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    max-width: 100%;
    padding: 7px 14px;
    border-radius: 999px;
    background: linear-gradient(135deg, rgba(29, 155, 232, 0.1), rgba(139, 92, 246, 0.08));
    color: var(--product-primary);
    font-size: 0.75rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    line-height: 1.4;
  }

  .product-eyebrow::before {
    content: "";
    width: 7px;
    height: 7px;
    flex: 0 0 auto;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--product-accent), var(--product-purple));
  }

  .product-section-head {
    max-width: 860px;
    margin-bottom: 24px;
  }

  .product-section-head h2 {
    margin: 16px 0 12px;
    font-size: clamp(2rem, 3.8vw, 3.2rem);
    line-height: 1.08;
    letter-spacing: 0;
  }

  .product-section-head p,
  .product-card p,
  .product-card li,
  .product-panel p,
  .product-panel li,
  .product-extra-copy p,
  .product-faq-answer p,
  .product-cta-band p {
    margin: 0;
    color: var(--product-muted);
    line-height: 1.78;
    font-size: 1rem;
  }

  .product-section-head p + p,
  .product-card p + p,
  .product-panel p + p,
  .product-faq-answer p + p {
    margin-top: 10px;
  }

  .product-compact-head {
    margin-top: 24px;
    margin-bottom: 12px;
  }

  .product-hero {
    padding: 28px 0 38px;
  }

  .product-hero-shell {
    padding: 34px;
    border-radius: 32px;
    background:
      radial-gradient(circle at top right, rgba(59, 181, 74, 0.1), transparent 22%),
      radial-gradient(circle at bottom left, rgba(139, 92, 246, 0.08), transparent 20%),
      linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(231, 244, 255, 0.96) 100%);
    border: 1px solid rgba(255, 255, 255, 0.9);
    box-shadow: var(--product-shadow-lg);
  }

  .product-hero-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.08fr) minmax(340px, 0.92fr);
    gap: 28px;
    align-items: center;
  }

  .product-hero-subheadline {
    margin: 0;
    color: #000;
    font-size: 1.04rem;
    font-weight: 600;
    line-height: 1.55;
  }

  .product-hero-copy h1 {
    margin: 18px 0 14px;
    font-size: clamp(2.3rem, 4.3vw, 3.6rem);
    line-height: 1;
    letter-spacing: 0;
    max-width: 820px;
    font-weight: 900 !important;
  }

  .product-lead {
    margin: 0;
    max-width: 720px;
    color: var(--product-muted);
    line-height: 1.84;
    font-size: 1rem;
  }

  .product-support {
    margin: 14px 0 0;
    color: #26415e;
    line-height: 1.78;
    font-size: 0.95rem;
    font-weight: 700;
  }

  .product-hero-actions,
  .product-cta-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    margin-top: 26px;
  }

  .product-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 46px;
    padding: 0 20px;
    border-radius: 14px;
    border: 1px solid transparent;
    font-size: 0.93rem;
    font-weight: 800;
    cursor: pointer;
    text-decoration: none;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .product-button:hover {
    transform: translateY(-2px);
  }

  .product-button-primary {
    background: linear-gradient(135deg, var(--product-primary) 0%, var(--product-accent) 100%);
    color: #fff;
    box-shadow: 0 16px 30px rgba(29, 155, 232, 0.22);
  }

  .product-button-secondary {
    background: rgba(255, 255, 255, 0.92);
    color: var(--product-text);
    border-color: var(--product-line);
  }

  .product-hero-benefits {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
    margin-top: 26px;
  }

  .product-hero-benefit {
    min-height: 76px;
    padding: 16px 18px;
    border-radius: 20px;
    background: rgba(255, 255, 255, 0.74);
    border: 1px solid rgba(29, 155, 232, 0.08);
  }

  .product-hero-benefit strong {
    display: block;
    color: var(--product-text);
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.55;
  }

  .product-hero-visual {
    display: grid;
    gap: 16px;
  }

  .product-dashboard-card,
  .product-mini-stat {
    border-radius: 24px;
    overflow: hidden;
    box-shadow: var(--product-shadow-md);
  }

  .product-dashboard-card {
    min-height: 360px;
    padding: 24px;
    background: linear-gradient(180deg, #1699e0 0%, #8b5cf6 45%, #123654 100%);
    color: #fff;
  }

  .product-dashboard-card h3 {
    margin: 0 0 10px;
    font-size: 1.24rem;
    line-height: 1.3;
  }

  .product-dashboard-card p {
    margin: 0 0 18px;
    line-height: 1.68;
    font-size: 0.95rem;
  }

  .product-dashboard-shell {
    min-height: 220px;
    padding: 18px;
    border-radius: 18px;
    background: rgba(8, 16, 28, 0.24);
    border: 1px solid rgba(255, 255, 255, 0.14);
  }

  .product-dashboard-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    margin-bottom: 18px;
    font-size: 0.82rem;
    color: rgba(255, 255, 255, 0.78);
  }

  .product-dashboard-top span {
    overflow-wrap: anywhere;
  }

  .product-dashboard-bars {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    align-items: end;
    gap: 10px;
    min-height: 120px;
  }

  .product-dashboard-bars span {
    border-radius: 999px 999px 18px 18px;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.94), rgba(59, 181, 74, 0.82));
  }

  .product-dashboard-bars span:nth-child(1) { height: 42%; }
  .product-dashboard-bars span:nth-child(2) { height: 58%; }
  .product-dashboard-bars span:nth-child(3) { height: 72%; }
  .product-dashboard-bars span:nth-child(4) { height: 86%; }
  .product-dashboard-bars span:nth-child(5) { height: 96%; }

  .product-dashboard-meta {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
    margin-top: 16px;
  }

  .product-dashboard-metric {
    padding: 14px;
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.12);
    min-width: 0;
  }

  .product-dashboard-metric strong,
  .product-dashboard-metric span {
    display: block;
    color: #fff;
  }

  .product-dashboard-metric strong {
    margin-bottom: 4px;
    font-size: 1.2rem;
  }

  .product-dashboard-metric span {
    color: rgba(255, 255, 255, 0.8);
    font-size: 0.78rem;
    line-height: 1.45;
  }

  .product-mini-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }

  .product-mini-stat {
    min-height: 128px;
    padding: 18px;
    background: linear-gradient(135deg, rgba(29, 155, 232, 0.12), rgba(255, 255, 255, 0.94));
    border: 1px solid var(--product-line);
  }

  .product-mini-stat:nth-child(2) {
    background: linear-gradient(135deg, rgba(59, 181, 74, 0.14), rgba(255, 255, 255, 0.94));
  }

  .product-mini-stat strong {
    display: block;
    color: var(--product-text);
    font-size: 1.02rem;
    line-height: 1.55;
  }

  .product-grid {
    display: grid;
    gap: 22px;
  }

  .product-grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .product-grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .product-grid-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }

  .product-card,
  .product-panel {
    padding: 26px;
    border-radius: 24px;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.98) 0%, rgba(249, 252, 255, 0.94) 100%);
    border: 1px solid var(--product-line);
    box-shadow: var(--product-shadow-md);
    min-width: 0;
  }

  .product-card h3,
  .product-panel h3 {
    margin: 14px 0 10px;
    color: var(--product-text);
    font-size: 1.15rem;
    line-height: 1.28;
  }

  .product-icon {
    width: 50px;
    height: 50px;
    border-radius: 16px;
    display: grid;
    place-items: center;
    color: var(--product-primary);
    background: linear-gradient(135deg, rgba(29, 155, 232, 0.14), rgba(59, 181, 74, 0.14));
    font-size: 0.82rem;
    font-weight: 800;
  }

  .product-hover-front,
  .product-hover-back {
    min-width: 0;
  }

  .product-hover-card {
    position: relative;
    min-height: 210px;
    padding: 22px;
    display: grid;
    align-items: center;
    overflow: hidden;
    text-align: center;
    transition: transform 0.24s ease, box-shadow 0.24s ease, border-color 0.24s ease;
  }

  .product-hover-card:hover,
  .product-hover-card:focus-visible,
  .product-hover-card:focus-within {
    transform: translateY(-4px);
    border-color: rgba(29, 155, 232, 0.28);
    box-shadow: 0 22px 48px rgba(13, 28, 48, 0.13);
  }

  .product-hover-card .product-hover-front,
  .product-hover-card .product-hover-back {
    width: 90%;
    transition: opacity 0.24s ease, transform 0.24s ease;
  }

  .product-hover-card .product-hover-front {
    display: grid;
    justify-items: center;
    gap: 10px;
    align-self: center;
    transform: translateY(0);
  }

  .product-hover-card .product-icon {
    width: 68px;
    height: 68px;
    border-radius: 20px;
    color: var(--product-primary-dark);
  }

  .product-hover-card h3 {
    margin: 0;
    font-size: 1.05rem;
    line-height: 1.35;
  }

  .product-hover-card .product-hover-back p,
  .product-hover-card .product-hover-back li {
    font-size: 0.93rem;
    line-height: 1.62;
  }

  .product-hover-card .product-hover-back {
    opacity: 0;
    max-height: 0;
    overflow: hidden;
    transform: translateY(10px);
    pointer-events: none;
  }

  .product-hover-card:hover .product-hover-front,
  .product-hover-card:focus-visible .product-hover-front,
  .product-hover-card:focus-within .product-hover-front {
    opacity: 1;
    transform: translateY(-10px);
  }

  .product-hover-card:hover .product-hover-back,
  .product-hover-card:focus-visible .product-hover-back,
  .product-hover-card:focus-within .product-hover-back {
    opacity: 1;
    max-height: 160px;
    transform: translateY(0);
  }

  .product-hover-card .product-hover-back p,
  .product-hover-card .product-hover-back li {
    color: #000 !important;
  }

  .product-hover-card-compact {
    min-height: 185px;
    padding: 18px;
  }

  .product-hover-card-compact .product-icon {
    width: 58px;
    height: 58px;
    border-radius: 18px;
  }

  .product-hover-card-compact .product-hover-front {
    gap: 12px;
  }

  .product-hover-card-compact h3 {
    font-size: 1rem;
  }

  .product-hover-card-compact .product-hover-back p,
  .product-hover-card-compact .product-hover-back li {
    font-size: 0.88rem;
    line-height: 1.55;
  }

  .card-blue {
    background: linear-gradient(180deg, rgba(223, 241, 255, 0.88) 0%, rgba(255, 255, 255, 0.96) 100%);
  }

  .card-green {
    background: linear-gradient(180deg, rgba(227, 247, 229, 0.84) 0%, rgba(255, 255, 255, 0.96) 100%);
  }

  .card-purple {
    background: linear-gradient(180deg, rgba(239, 233, 255, 0.9) 0%, rgba(255, 255, 255, 0.96) 100%);
  }

  .card-amber {
    background: linear-gradient(180deg, rgba(255, 244, 214, 0.88) 0%, rgba(255, 255, 255, 0.96) 100%);
  }

  .product-list {
    list-style: none;
    margin: 16px 0 0;
    padding: 0;
  }

  .product-list li {
    position: relative;
    padding-left: 18px;
  }

  .product-list li + li {
    margin-top: 10px;
  }

  .product-list li::before {
    content: "";
    position: absolute;
    left: 0;
    top: 10px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--product-accent);
  }

  .product-problem-band {
    display: grid;
    grid-template-columns: minmax(0, 0.88fr) minmax(320px, 1.12fr);
    gap: 24px;
    align-items: start;
  }

  .product-problem-panel,
  .product-story-band,
  .product-cta-band {
    border-radius: 32px;
    box-shadow: var(--product-shadow-lg);
  }

  .product-problem-panel {
    padding: 30px;
    background: linear-gradient(180deg, #0f1a2a 0%, #25325d 52%, #15253c 100%);
    color: #fff;
  }

  .product-problem-panel h2,
  .product-story-band h2,
  .product-cta-band h2 {
    margin: 16px 0 14px;
    font-size: clamp(1.85rem, 3vw, 2.7rem);
    line-height: 1.12;
    letter-spacing: 0;
  }

  .product-problem-panel p,
  .product-story-band p,
  .product-problem-note {
    margin: 0;
    color: rgba(255, 255, 255, 0.82);
    line-height: 1.78;
  }

  .product-problem-note {
    margin-top: 18px;
    padding: 16px 18px;
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.08);
  }

  .product-story-band {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(300px, 0.8fr);
    gap: 26px;
    align-items: start;
    padding: 32px;
    background: linear-gradient(180deg, #0f1a2a 0%, #25325d 52%, #15253c 100%);
    color: #fff;
  }

  .product-story-cards {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .product-story-card {
    padding: 18px;
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.08);
    color: rgba(255, 255, 255, 0.88);
    line-height: 1.65;
  }

  .product-usecase-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px;
  }

  .product-usecase-card {
    padding: 0;
    overflow: hidden;
  }

  .product-image-card {
    min-height: 220px;
    display: flex;
    align-items: end;
    padding: 22px;
    position: relative;
    isolation: isolate;
    overflow: hidden;
    background:
      linear-gradient(135deg, rgba(12, 23, 37, 0.14), rgba(12, 23, 37, 0.08)),
      url("/images/learning-platform-hero.jpg") center/cover;
  }

  .product-image-card::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(12, 23, 37, 0.08), rgba(12, 23, 37, 0.58));
    z-index: -1;
  }

  .product-image-copy strong {
    color: #fff;
    font-size: 1.12rem;
    line-height: 1.35;
  }

  .product-pill-row {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 22px;
  }

  .product-pill {
    padding: 10px 14px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.9);
    border: 1px solid rgba(29, 155, 232, 0.12);
    color: #27425f;
    font-size: 0.9rem;
    font-weight: 700;
    line-height: 1.4;
  }

  .product-extra-copy {
    margin-top: 22px;
    padding: 20px 24px;
    border-radius: 20px;
    background: rgba(255, 255, 255, 0.82);
    border: 1px solid var(--product-line);
  }

  .product-split-band {
    display: grid;
    grid-template-columns: minmax(0, 1.02fr) minmax(320px, 0.98fr);
    gap: 26px;
    align-items: stretch;
  }

  .product-panel {
    border-radius: 28px;
  }

  .product-panel h2 {
    margin: 0 0 14px;
    color: #000;
    font-size: clamp(1.35rem, 2.4vw, 2rem);
    line-height: 1.16;
  }

  .product-panel .product-list {
    margin-top: 18px;
  }

  .product-pillar-block + .product-pillar-block {
    margin-top: 18px;
  }

  .product-industry-tech-section .product-container {
    display: grid;
    gap: 34px;
  }

  .product-industry-showcase,
  .product-tech-showcase {
    position: relative;
    overflow: hidden;
    border-radius: 32px;
    border: 1px solid rgba(18, 34, 53, 0.08);
    box-shadow: var(--product-shadow-md);
  }

  .product-industry-showcase {
    padding: 34px;
    background:
      radial-gradient(circle at 18% 28%, rgba(29, 155, 232, 0.16), transparent 26%),
      radial-gradient(circle at 82% 18%, rgba(59, 181, 74, 0.14), transparent 24%),
      linear-gradient(135deg, rgba(255, 255, 255, 0.96), rgba(231, 244, 255, 0.88));
  }

  .product-industry-showcase .product-section-head,
  .product-tech-showcase .product-section-head {
    margin-bottom: 18px;
  }

  .product-industry-shell {
    display: grid;
    grid-template-columns: minmax(240px, 0.8fr) minmax(0, 1.2fr);
    gap: 24px;
    align-items: center;
  }

  .product-insight-line {
    min-height: 120px;
    display: grid;
    place-items: center;
    padding: 24px;
    border-radius: 28px;
    background: rgba(255, 255, 255, 0.74);
    border: 1px solid rgba(29, 155, 232, 0.12);
    color: #000 !important;
    font-size: clamp(0.98rem, 1.7vw, 1.2rem);
    line-height: 1.35;
  }

  .product-industry-cloud {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-content: center;
  }

  .product-industry-chip {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-height: 54px;
    padding: 12px 16px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.9);
    border: 1px solid rgba(18, 34, 53, 0.08);
    box-shadow: 0 12px 28px rgba(13, 28, 48, 0.07);
  }

  .product-industry-chip svg,
  .product-tech-point svg {
    flex: 0 0 auto;
    color: var(--product-primary-dark);
  }

  .product-industry-chip span,
  .product-tech-point span {
    color: #000 !important;
    line-height: 1.35;
  }

  .product-tech-showcase {
    padding: 34px;
    background:
      radial-gradient(circle at top right, rgba(139, 92, 246, 0.12), transparent 24%),
      linear-gradient(135deg, #f9fcff 0%, #ffffff 48%, #edf8f0 100%);
  }

  .product-tech-insight {
    min-height: auto;
    place-items: start;
    margin-bottom: 20px;
    font-size: 1rem;
    font-weight: 700;
  }

  .product-tech-lanes {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px;
  }

  .product-tech-lane {
    padding: 22px;
    border-radius: 26px;
    background: rgba(255, 255, 255, 0.72);
    border: 1px solid rgba(18, 34, 53, 0.08);
  }

  .product-tech-lane h3 {
    margin: 0 0 16px;
    color: #000 !important;
    font-size: 1.12rem;
    line-height: 1.3;
  }

  .product-tech-points {
    display: grid;
    gap: 10px;
  }

  .product-tech-point {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 10px;
    align-items: center;
    min-height: 46px;
    padding: 10px 12px;
    border-radius: 16px;
    background: linear-gradient(135deg, rgba(29, 155, 232, 0.08), rgba(59, 181, 74, 0.08));
  }

  .product-faq-grid {
    display: grid;
    gap: 16px;
  }

  .product-faq-item {
    border-radius: 22px;
    background: rgba(255, 255, 255, 0.88);
    border: 1px solid var(--product-line);
    box-shadow: var(--product-shadow-md);
    overflow: hidden;
  }

  .product-faq-item summary {
    position: relative;
    list-style: none;
    cursor: pointer;
    padding: 22px 64px 22px 24px;
    color: var(--product-text);
    font-size: 1rem;
    font-weight: 800;
    line-height: 1.45;
  }

  .product-faq-item summary::-webkit-details-marker {
    display: none;
  }

  .product-faq-item summary::after {
    content: "+";
    position: absolute;
    top: 50%;
    right: 24px;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    transform: translateY(-50%);
    background: linear-gradient(135deg, rgba(29, 155, 232, 0.14), rgba(59, 181, 74, 0.14));
    color: #000 !important;
    font-size: 1.25rem;
    font-weight: 900;
    line-height: 1;
  }

  .product-faq-item[open] summary::after {
    content: "−";
  }

  .product-faq-answer {
    padding: 0 24px 22px;
  }

  .product-cta-band {
    padding: 42px;
    text-align: center;
    background:
      radial-gradient(circle at top left, rgba(59, 181, 74, 0.16), transparent 22%),
      linear-gradient(135deg, #0f1c2d 0%, #244366 100%);
  }

  .product-cta-band h2 {
    max-width: 900px;
    margin-left: auto;
    margin-right: auto;
    color: #fff;
  }

  .product-cta-band p {
    max-width: 760px;
    margin: 0 auto;
    color: rgba(255, 255, 255, 0.82);
  }

  .product-cta-actions {
    justify-content: center;
  }

  .product-page-template :where(h1, h2, h3, p, li, strong, summary, span, a, button) {
    color: #000 !important;
  }

  .product-problem-section .product-problem-panel,
  .product-problem-section .product-problem-panel :where(h1, h2, h3, p, li, strong, summary, span, a, button),
  .product-problem-section .product-problem-note,
  .product-story-section .product-story-band,
  .product-story-section .product-story-band :where(h1, h2, h3, p, li, strong, summary, span, a, button),
  .product-story-section .product-story-card {
    color: rgba(255, 255, 255, 0.88) !important;
  }

  .product-problem-section .product-problem-panel h2,
  .product-story-section .product-story-band h2 {
    color: #fff !important;
  }

  .product-page-template .product-eyebrow {
    color: var(--product-primary) !important;
  }

  .product-page-template .product-eyebrow::before {
    background: linear-gradient(135deg, var(--product-accent), var(--product-purple));
  }

  .product-usecase-section .product-section-head h2 {
    color: var(--product-text) !important;
  }

  .product-usecase-section .product-section-head p {
    color: var(--product-muted) !important;
  }

  .product-usecase-section .product-image-copy strong {
    color: #fff !important;
  }

  .product-usecase-section .product-pill {
    color: #27425f !important;
  }

  @media (max-width: 980px) {
    .product-hero-grid,
    .product-problem-band,
    .product-story-band,
    .product-industry-shell,
    .product-split-band {
      grid-template-columns: 1fr;
    }

    .product-grid-3,
    .product-grid-4,
    .product-tech-lanes {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 720px) {
    .product-container {
      width: min(var(--product-container), calc(100% - 28px));
    }

    .product-section {
      padding: 34px 0;
    }

    .product-hero {
      padding: 18px 0 30px;
    }

    .product-hero-shell,
    .product-story-band,
    .product-cta-band {
      padding: 22px;
      border-radius: 24px;
    }

    .product-hero-grid,
    .product-grid-2,
    .product-grid-3,
    .product-grid-4,
    .product-usecase-grid,
    .product-story-cards,
    .product-hero-benefits,
    .product-tech-lanes,
    .product-mini-grid,
    .product-dashboard-meta {
      grid-template-columns: 1fr;
    }

    .product-industry-showcase,
    .product-tech-showcase {
      padding: 22px;
      border-radius: 24px;
    }

    .product-insight-line {
      min-height: auto;
      padding: 18px;
    }

    .product-hero-copy h1 {
      font-size: clamp(2.05rem, 13vw, 3rem);
    }

    .product-section-head h2 {
      font-size: clamp(1.75rem, 10vw, 2.45rem);
    }

    .product-dashboard-card {
      min-height: 300px;
    }

    .product-dashboard-shell {
      min-height: 260px;
    }

    .product-button {
      width: 100%;
    }
  }
`;
