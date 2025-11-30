export type TemplateCategory = "shradhanjali" | "tribute" | "besnu" | "deathAnniversary" | "memorialPosts";
export type TemplateLanguage = "en" | "gu" | "both";

export interface Template {
  id: string;
  category: TemplateCategory;
  language: TemplateLanguage;
  backgroundColor: string;
  accentColor: string;
  textColor: string;
  frameStyle: "classic" | "modern" | "ornate" | "minimal" | "traditional";
  hasFloral: boolean;
  hasBorder: boolean;
}

export const TEMPLATES: Template[] = [
  { id: "t1", category: "shradhanjali", language: "both", backgroundColor: "#1a1a1a", accentColor: "#D4AF37", textColor: "#FFFFFF", frameStyle: "classic", hasFloral: true, hasBorder: true },
  { id: "t2", category: "shradhanjali", language: "gu", backgroundColor: "#2c2c2c", accentColor: "#C4A860", textColor: "#FFFFFF", frameStyle: "ornate", hasFloral: true, hasBorder: true },
  { id: "t3", category: "shradhanjali", language: "en", backgroundColor: "#0d0d0d", accentColor: "#D4AF37", textColor: "#F5F5F5", frameStyle: "modern", hasFloral: false, hasBorder: true },
  { id: "t4", category: "shradhanjali", language: "both", backgroundColor: "#1f1f1f", accentColor: "#B8860B", textColor: "#FFFFFF", frameStyle: "traditional", hasFloral: true, hasBorder: false },
  { id: "t5", category: "shradhanjali", language: "gu", backgroundColor: "#262626", accentColor: "#DAA520", textColor: "#FFFFFF", frameStyle: "classic", hasFloral: true, hasBorder: true },
  
  { id: "t6", category: "tribute", language: "both", backgroundColor: "#1a1a2e", accentColor: "#D4AF37", textColor: "#FFFFFF", frameStyle: "classic", hasFloral: true, hasBorder: true },
  { id: "t7", category: "tribute", language: "en", backgroundColor: "#16213e", accentColor: "#C4A860", textColor: "#F5F5F5", frameStyle: "modern", hasFloral: false, hasBorder: true },
  { id: "t8", category: "tribute", language: "gu", backgroundColor: "#0f3460", accentColor: "#D4AF37", textColor: "#FFFFFF", frameStyle: "ornate", hasFloral: true, hasBorder: true },
  { id: "t9", category: "tribute", language: "both", backgroundColor: "#1a1a1a", accentColor: "#B8860B", textColor: "#FFFFFF", frameStyle: "minimal", hasFloral: false, hasBorder: false },
  { id: "t10", category: "tribute", language: "en", backgroundColor: "#2d2d2d", accentColor: "#DAA520", textColor: "#FFFFFF", frameStyle: "traditional", hasFloral: true, hasBorder: true },
  
  { id: "t11", category: "besnu", language: "gu", backgroundColor: "#1a1a1a", accentColor: "#D4AF37", textColor: "#FFFFFF", frameStyle: "traditional", hasFloral: true, hasBorder: true },
  { id: "t12", category: "besnu", language: "gu", backgroundColor: "#262626", accentColor: "#C4A860", textColor: "#FFFFFF", frameStyle: "ornate", hasFloral: true, hasBorder: true },
  { id: "t13", category: "besnu", language: "both", backgroundColor: "#1f1f1f", accentColor: "#B8860B", textColor: "#FFFFFF", frameStyle: "classic", hasFloral: true, hasBorder: false },
  { id: "t14", category: "besnu", language: "gu", backgroundColor: "#0d0d0d", accentColor: "#D4AF37", textColor: "#F5F5F5", frameStyle: "traditional", hasFloral: true, hasBorder: true },
  { id: "t15", category: "besnu", language: "both", backgroundColor: "#2c2c2c", accentColor: "#DAA520", textColor: "#FFFFFF", frameStyle: "minimal", hasFloral: false, hasBorder: true },
  
  { id: "t16", category: "deathAnniversary", language: "both", backgroundColor: "#1a1a1a", accentColor: "#D4AF37", textColor: "#FFFFFF", frameStyle: "classic", hasFloral: true, hasBorder: true },
  { id: "t17", category: "deathAnniversary", language: "en", backgroundColor: "#2d2d2d", accentColor: "#C4A860", textColor: "#FFFFFF", frameStyle: "modern", hasFloral: false, hasBorder: true },
  { id: "t18", category: "deathAnniversary", language: "gu", backgroundColor: "#1f1f1f", accentColor: "#B8860B", textColor: "#FFFFFF", frameStyle: "ornate", hasFloral: true, hasBorder: true },
  { id: "t19", category: "deathAnniversary", language: "both", backgroundColor: "#262626", accentColor: "#D4AF37", textColor: "#F5F5F5", frameStyle: "traditional", hasFloral: true, hasBorder: false },
  { id: "t20", category: "deathAnniversary", language: "en", backgroundColor: "#0d0d0d", accentColor: "#DAA520", textColor: "#FFFFFF", frameStyle: "minimal", hasFloral: false, hasBorder: true },
  
  { id: "t21", category: "memorialPosts", language: "both", backgroundColor: "#1a1a1a", accentColor: "#D4AF37", textColor: "#FFFFFF", frameStyle: "classic", hasFloral: true, hasBorder: true },
  { id: "t22", category: "memorialPosts", language: "en", backgroundColor: "#2c2c2c", accentColor: "#C4A860", textColor: "#FFFFFF", frameStyle: "modern", hasFloral: false, hasBorder: true },
  { id: "t23", category: "memorialPosts", language: "gu", backgroundColor: "#1f1f1f", accentColor: "#B8860B", textColor: "#FFFFFF", frameStyle: "ornate", hasFloral: true, hasBorder: true },
  { id: "t24", category: "memorialPosts", language: "both", backgroundColor: "#262626", accentColor: "#D4AF37", textColor: "#F5F5F5", frameStyle: "traditional", hasFloral: true, hasBorder: false },
  { id: "t25", category: "memorialPosts", language: "en", backgroundColor: "#0d0d0d", accentColor: "#DAA520", textColor: "#FFFFFF", frameStyle: "minimal", hasFloral: false, hasBorder: true },
];

export function getTemplatesByCategory(category: TemplateCategory): Template[] {
  return TEMPLATES.filter((t) => t.category === category);
}

export function getTemplateById(id: string): Template | undefined {
  return TEMPLATES.find((t) => t.id === id);
}

export const CATEGORY_ICONS: Record<TemplateCategory, string> = {
  shradhanjali: "heart",
  tribute: "award",
  besnu: "users",
  deathAnniversary: "calendar",
  memorialPosts: "image",
};
