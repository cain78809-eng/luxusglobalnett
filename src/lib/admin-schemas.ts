export type TableName = "packages" | "visas" | "blog_posts" | "testimonials";

export type FieldType = "text" | "number" | "textarea";

export type FieldDef = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
};

export type TableDef = {
  key: TableName;
  label: string;
  singular: string;
  listColumns: { key: string; label: string }[];
  fields: FieldDef[];
  orderBy: string;
};

export const TABLES: TableDef[] = [
  {
    key: "packages",
    label: "Packages",
    singular: "Package",
    orderBy: "sort_order",
    listColumns: [
      { key: "title", label: "Title" },
      { key: "category", label: "Category" },
      { key: "price", label: "Price (PKR)" },
      { key: "date", label: "Date" },
    ],
    fields: [
      { name: "slug", label: "Slug", type: "text", required: true, placeholder: "malaysia-7d" },
      { name: "title", label: "Title", type: "text", required: true },
      { name: "category", label: "Category", type: "text", required: true, placeholder: "International, Group, Umrah, Hajj, Ramzan, Domestic" },
      { name: "price", label: "Price (PKR)", type: "number", required: true },
      { name: "days", label: "Days", type: "number", required: true },
      { name: "city", label: "City", type: "text", required: true },
      { name: "date", label: "Departure Date", type: "text", required: true, placeholder: "12 Mar 2026" },
      { name: "image", label: "Image URL", type: "text", required: true, placeholder: "https://…" },
      { name: "badge", label: "Badge", type: "text", placeholder: "Top or Expired (optional)" },
      { name: "summary", label: "Summary", type: "textarea" },
      { name: "sort_order", label: "Sort order", type: "number" },
    ],
  },
  {
    key: "visas",
    label: "Visas",
    singular: "Visa",
    orderBy: "sort_order",
    listColumns: [
      { key: "country", label: "Country" },
      { key: "type", label: "Type" },
      { key: "processing", label: "Processing" },
      { key: "starting_price", label: "From (PKR)" },
    ],
    fields: [
      { name: "slug", label: "Slug", type: "text", required: true },
      { name: "country", label: "Country", type: "text", required: true },
      { name: "type", label: "Visa Type", type: "text", required: true },
      { name: "flag", label: "Flag emoji", type: "text", placeholder: "🇦🇪" },
      { name: "processing", label: "Processing time", type: "text", placeholder: "3–5 days" },
      { name: "starting_price", label: "Starting price (PKR)", type: "number", required: true },
      { name: "sort_order", label: "Sort order", type: "number" },
    ],
  },
  {
    key: "blog_posts",
    label: "Blog Posts",
    singular: "Post",
    orderBy: "sort_order",
    listColumns: [
      { key: "title", label: "Title" },
      { key: "author", label: "Author" },
      { key: "date", label: "Date" },
    ],
    fields: [
      { name: "slug", label: "Slug", type: "text", required: true },
      { name: "title", label: "Title", type: "text", required: true },
      { name: "date", label: "Published date", type: "text", required: true, placeholder: "10 Jan 2026" },
      { name: "author", label: "Author", type: "text", required: true },
      { name: "excerpt", label: "Excerpt", type: "textarea" },
      { name: "body", label: "Body", type: "textarea" },
      { name: "image", label: "Cover image URL", type: "text", required: true },
      { name: "sort_order", label: "Sort order", type: "number" },
    ],
  },
  {
    key: "testimonials",
    label: "Testimonials",
    singular: "Testimonial",
    orderBy: "sort_order",
    listColumns: [
      { key: "name", label: "Name" },
      { key: "role", label: "Trip" },
    ],
    fields: [
      { name: "name", label: "Customer name", type: "text", required: true },
      { name: "role", label: "Trip / context", type: "text" },
      { name: "quote", label: "Quote", type: "textarea", required: true },
      { name: "initials", label: "Initials", type: "text", placeholder: "AR" },
      { name: "sort_order", label: "Sort order", type: "number" },
    ],
  },
];
