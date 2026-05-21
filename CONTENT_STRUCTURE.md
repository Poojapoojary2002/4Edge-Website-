# Content.ts Structure Guide (Updated)

## Required Format for ServicePage.tsx

### Hero Section
```typescript
hero: {
  headline: string;              // Badge text (e.g., "LEARNING PLATFORM SOLUTIONS")
  subheadline: string;          // Main H1 heading
  trustBadge: string;           // Trust/feature line
  image: string;                // FULL URL or relative path (no longer uses imageMap)
  ctas: string[];               // Button labels ["Request Demo", "Learn More"]
}
```

### Sections Format

#### 1. **Intro Section** (optional)
Text-only section with paragraphs, no subsections or lists:
```typescript
{
  heading: "",                  // Can be empty
  paragraphs: [
    "Paragraph 1",
    "Paragraph 2",
    "Paragraph 3"
  ]
  // No subsections or list
}
```
Result: Full-width text section

#### 2. **Subsection Cards** (with optional images)
```typescript
{
  heading: "Service Title",
  paragraphs: ["Optional intro paragraph"],
  subsections: [
    {
      title: "Card Title",
      paragraphs?: ["Description"],
      list?: ["Item 1", "Item 2"],
      image: "/services/image-name.webp"  // Shows above content
    },
    // More subsections...
  ]
}
```
Result: Grid of cards (2 columns on desktop)
- Image displays at top (h-48)
- Content below with title, description/list

#### 3. **List Section**
```typescript
{
  heading: "Features",
  paragraphs: [],
  list: [
    "Feature 1",
    "Feature 2",
    "Feature 3"
  ]
}
```
Result: Grid of list items (3 columns on desktop)

### FAQ Format
```typescript
faqs: [
  {
    question: "What is...?",
    answer: "Detailed answer here"
  },
  // More FAQs
]
```

---

## Image Specifications

### Where to Store Images
- Store local service images inside `public/services/`
- Reference them from `content.ts` starting with `/services/`
- Example: `public/services/odoo-erp-implementation.webp` becomes `/services/odoo-erp-implementation.webp`

### Hero Image
- **Recommended size**: 1200x800px or larger
- **Format**: JPG, PNG, WebP
- **Source**: 
  - Unsplash: `https://images.unsplash.com/photo-xxx?auto=format&fit=crop&w=1200&q=80`
  - Your own CDN/server
  - Local public path, e.g. `/services/learning-platform-hero.webp`

### Subsection Images
- **Recommended size**: 600x400px or larger
- **Aspect ratio**: 16:9 or similar
- **Usage**: Each subsection card can have its own image
- **Usage**: Add an `image` value to every subsection card

---

## Example: Multi-Tenant LMS Section with Images

```typescript
{
  heading: "Multi-Tenant LMS Platform Solutions",
  paragraphs: [
    "Deliver scalable, white-labeled LMS platforms..."
  ],
  subsections: [
    {
      title: "White-Labeled LMS Tenants",
      paragraphs: ["Creation of multiple, white-labeled LMS tenants..."],
      image: "/services/white-labeled-lms-tenants.webp"
    },
    {
      title: "Centralized Platform Management",
      paragraphs: ["Centralized platform management across all tenants..."],
      image: "/services/centralized-platform-management.webp"
    },
    // More subsections with images...
  ]
}
```

---

## Rendering Logic

The ServicePage automatically handles:

1. **Intro sections** → Full-width text paragraphs
2. **Subsection cards**:
   - Image at top (if provided)
   - Title
   - Paragraphs or lists (or both)
3. **List sections** → 3-column grid of items
4. **FAQs** → Expandable accordion
5. **Background alternation** → Alternates between white and light gray

---

## Important Notes

✅ **Images from content.ts** - Use `/services/file-name.webp` for local images  
✅ **No hardcoded fallbacks** - Provide all required images  
✅ **Flexible content** - Mix paragraphs and lists in subsections  
✅ **Responsive** - Works on mobile (1 column), tablet (2 columns), desktop (2-3 columns)  

❌ **Don't use imageMap** - Removed in v2  
❌ **Don't hardcode image URLs in component** - Put them in content.ts  
