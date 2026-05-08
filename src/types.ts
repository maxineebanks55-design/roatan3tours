export type CartItemKind = "tour" | "service";

export interface Tour {
  id: string;
  title: string;
  description: string;
  location: string;
  duration: string;
  price: number;
  image_url: string;
}

export interface Experience {
  id: string;
  title: string;
  description: string;
  category: string;
  image_url: string;
}

export interface AdditionalService {
  id: string;
  name: string;
  description: string;
  price: number;
}

export interface SiteConfig {
  id: number;
  logo_url: string;
  email: string;
  phone: string;
  facebook_url: string;
  instagram_url: string;
  payments_enabled: boolean;
  paypal_client_id: string;
  receipt_webhook_url: string;
  affiliate_url: string;
}

export interface AboutContent {
  id: number;
  label: string;
  title: string;
  title_highlight: string;
  description: string;
  pillar_one_title: string;
  pillar_one_desc: string;
  pillar_two_title: string;
  pillar_two_desc: string;
  pillar_three_title: string;
  pillar_three_desc: string;
}

export interface CartItem {
  id: string;
  title: string;
  price: number;
  quantity: number;
  kind: CartItemKind;
}

export interface AdminCredential {
  id: number;
  username: string;
  password_plain: string;
}

export type HomeBenefitIcon = "zap" | "shield" | "star";

export interface HomeHero {
  badge_text: string;
  title_prefix: string;
  title_highlight: string;
  title_suffix: string;
  subtitle: string;
  primary_cta_label: string;
  primary_cta_target: string;
  secondary_cta_label: string;
  secondary_cta_target: string;
  background_image_url: string;
  scroll_text: string;
}

export interface HomeBenefitItem {
  icon: HomeBenefitIcon;
  title: string;
  description: string;
}

export interface HomeBenefits {
  items: HomeBenefitItem[];
}

export interface HomeStepItem {
  step: string;
  title: string;
  description: string;
}

export interface HomeSteps {
  title: string;
  items: HomeStepItem[];
}

export interface HomeToursIntro {
  eyebrow: string;
  title: string;
  description: string;
}

export interface HomeTestimonialItem {
  name: string;
  text: string;
  origin: string;
}

export interface HomeTestimonials {
  eyebrow: string;
  title: string;
  items: HomeTestimonialItem[];
}

export interface HomeDifferentiatorItem {
  title: string;
  description: string;
}

export interface HomeDifferentiators {
  title_prefix: string;
  title_highlight: string;
  items: HomeDifferentiatorItem[];
  image_one_url: string;
  image_two_url: string;
}

export interface HomeNewsletter {
  title: string;
  description: string;
  input_placeholder: string;
  button_label: string;
}

export interface HomeLocation {
  badge: string;
  title: string;
  description: string;
  pickup_points: string[];
  map_placeholder: string;
}

export interface HomeCategoryItem {
  title: string;
  image_url: string;
  count_label: string;
}

export interface HomeCategories {
  eyebrow: string;
  title: string;
  items: HomeCategoryItem[];
}

export interface HomeSustainability {
  title_prefix: string;
  title_highlight: string;
  description: string;
  stat_one_value: string;
  stat_one_label: string;
  stat_two_value: string;
  stat_two_label: string;
  image_url: string;
}

export interface HomeTeam {
  eyebrow: string;
  title_prefix: string;
  title_highlight: string;
  description: string;
  quote: string;
  quote_author: string;
  image_url: string;
}

export interface HomeCta {
  eyebrow: string;
  visual_title_prefix: string;
  visual_title_highlight: string;
  title_prefix: string;
  title_highlight: string;
  description: string;
  image_url: string;
  primary_button_label: string;
  primary_button_target: string;
  secondary_button_label: string;
  secondary_button_target: string;
  guarantee_text: string;
  guarantee_highlight: string;
}

export interface HomeContent {
  hero: HomeHero;
  benefits: HomeBenefits;
  steps: HomeSteps;
  toursIntro: HomeToursIntro;
  testimonials: HomeTestimonials;
  differentiators: HomeDifferentiators;
  newsletter: HomeNewsletter;
  location: HomeLocation;
  categories: HomeCategories;
  sustainability: HomeSustainability;
  team: HomeTeam;
  cta: HomeCta;
}
