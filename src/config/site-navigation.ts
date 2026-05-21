export type NavChild = {
  label: string;
  href: string;
  description: string;
};

export type NavItem = {
  label: string;
  href?: string;
  children?: NavChild[];
};

export type FooterSection = {
  title: string;
  links: Array<{ label: string; href: string }>;
};

export const navItems: NavItem[] = [


   {
    label: "Product",
    children: [
      {
        label: "K-Nest LMS",
        href: "/:locale/product/K-Nest-LMS",
        description: "",
      },
    ]
    },

  {
    label: "Services",
    children: [
      {
        label: "Learning Platform Solutions",
        href: "/:locale/services/learning-platform-solutions",
        description: "",
      },
      {
        label: "Digital Learning & Content",
        href: "/:locale/services/digital-learning-content",
        description: "",
      },
      {
        label: "Game Based Learning",
        href: "/:locale/services/game-based-learning",
        description: "",
      },
      {
        label: "Custom Web & Mobile Development",
        href: "/:locale/services/custom-web-mobile-development",
        description: "",
      },
      {
        label: "Odoo ERP Implementation",
        href: "/:locale/services/odoo-erp-implementation",
        description: "",
      },
    ]
},
  {
    label: "Solutions",
    children: [
      {
        label: "Multi-Tenant Learning Platforms",
        href: "/:locale/solutions/multi-tenant-learning-platforms",
        description: "",
      },
      {
        label: "Workforce Learning Platforms",
        href: "/:locale/solutions/workforce-learning-platforms",
        description: "",
      },
      
    ]
}
  
];

export const footerSections: FooterSection[] = [
  {
    title: "Product",
    links: [
      { label: "K-Nest LMS", href: "/:locale/product/K-Nest-LMS" },
    ],
  },
  {

    title: "Services",
    links: [
      { label: "Learning Platform Solutions", href: "/:locale/services/learning-platform-solutions" },
      { label: "Digital Learning & Content", href: "/:locale/services/digital-learning-content" },
      { label: "Game Based Learning", href: "/:locale/services/game-based-learning" },
      { label: "Custom Web & Mobile Development", href: "/:locale/services/custom-web-mobile-development" },
      { label: "Odoo ERP Implementation", href: "/:locale/services/odoo-erp-implementation" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Multi-Tenant Learning Platforms", href: "/:locale/solutions/multi-tenant-learning-platforms" },
      { label: "Workforce Learning Platforms", href: "/:locale/solutions/workforce-learning-platforms" },
    ],
  }
];

export const primaryCtas = {
  demo: {
    label: "Request Demo",
    href: "/:locale/company#contact",
  },
  expert: {
    label: "Talk to Expert",
    href: "/:locale/company#contact",
  },
};

export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/4edgeit/" },
  { label: "X", href: "https://x.com/4Edge_IT" },
  { label: "YouTube", href: "https://www.youtube.com/@4edgeitsolutions" },
  { label: "Facebook", href: "https://www.facebook.com/4edgeit" },
];

export function resolveLocalePath(path: string, locale: string): string {
  return path.includes(":locale") ? path.replace(":locale", locale) : path;
}
