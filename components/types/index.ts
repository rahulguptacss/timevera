import data from "../data/data.json";

export interface LinkType {
  name: string;
  href: string;
}

export interface TopBarData {
  address?: string;
  hours?: string;
  phone?: string;
  phone_href?: string;
  email?: string;
  email_href?: string;
}

export interface HeaderData {
  logo_text: string;
  logo: string;
  top_bar?: TopBarData;
  links: LinkType[];
  button_text: string;
  button_href: string;
  phone: string;
  phone_href: string;
  menu_toggle_aria: string;
  close_menu_aria: string;
}

export interface FooterData {
  logo_text: string;
  logo: string;
  description: string;
  quick_links_title: string;
  contact_title: string;
  address: string;
  phone: string;
  phone_href: string;
  email: string;
  email_href: string;
  hours?: string;
  certification_badge?: string;
  links: LinkType[];
  support_title: string;
  support_links: LinkType[];
  socials: LinkType[];
  copyright: string;
  powered_by: LinkType;
}

export interface BackToTopData {
  aria_label: string;
}

export interface HeroSlideItem {
  id: string;
  brand: string;
  name: string;
  specs: string;
  price: string;
  cta_text: string;
  cta_href: string;
  image: string;
  image_alt: string;
  dial_inset_image: string;
  dial_inset_alt: string;
}

export interface HeroSectionData {
  id: string;
  title_start: string;
  title_end: string;
  description: string;
  primary_button_text: string;
  primary_button_href: string;
  secondary_button_text: string;
  secondary_button_href: string;
  autoplay_ms: number;
  prev_aria: string;
  next_aria: string;
  pause_aria: string;
  play_aria: string;
  houses: string[];
  slides: HeroSlideItem[];
}

export interface AboutSpecItem {
  label: string;
  value: string;
}

export interface AboutSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  description: string;
  experience_years: string;
  experience_text: string;
  image_primary: string;
  image_primary_alt: string;
  image_secondary: string;
  image_secondary_alt: string;
  specs: AboutSpecItem[];
  checklist: string[];
  action_button_text: string;
  action_button_href: string;
  trust_stat_title: string;
  trust_stat_subtitle: string;
}

export interface CollectionItem {
  id: string;
  number: string;
  tag: string;
  icon: string;
  title: string;
  description: string;
  image: string;
  link_text: string;
  link_href: string;
}

export interface ServicesSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  cta_text: string;
  cta_href: string;
  autoplay_ms: number;
  prev_aria: string;
  next_aria: string;
  items: CollectionItem[];
}

export interface WhyChooseItem {
  badge: string;
  icon: string;
  title: string;
  description: string;
  guarantee_text: string;
  image: string;
  image_alt: string;
}

export interface WhyChooseUsSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  image: string;
  image_alt: string;
  showcase_badge: string;
  items: WhyChooseItem[];
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  experience: string;
  specialty: string;
}

export interface TeamSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  autoplay_ms: number;
  prev_aria: string;
  next_aria: string;
  members: TeamMember[];
}

export interface ProcessStep {
  step: string;
  icon: string;
  title: string;
  description: string;
  tag: string;
}

export interface ProcessSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  steps: ProcessStep[];
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  acquisition: string;
}

export interface TestimonialsSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  overall_rating: string;
  reviews_count: string;
  prev_aria: string;
  next_aria: string;
  autoplay_ms: number;
  items: TestimonialItem[];
}

export interface ContactInfo {
  image: string;
  image_alt: string;
  address_title: string;
  address: string;
  hours_title: string;
  hours: string;
  phone_title: string;
  phone: string;
  phone_href: string;
  email_title: string;
  email: string;
  email_href: string;
  salon_badge: string;
  guarantee_badge: string;
}

export interface ContactForm {
  form_title: string;
  form_subtitle: string;
  first_name_placeholder: string;
  last_name_placeholder: string;
  phone_placeholder: string;
  email_placeholder: string;
  subject_placeholder: string;
  message_placeholder: string;
  submit_button: string;
  submit_loading: string;
  error_required: string;
  success_title: string;
  success_message: string;
  reset_button: string;
  services_label: string;
  services_placeholder: string;
  services_options: string[];
}

export interface ContactSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  info: ContactInfo;
  form: ContactForm;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export interface FaqSupportBox {
  title: string;
  subtitle: string;
  button_text: string;
  button_href: string;
}

export interface FaqSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  categories: string[];
  support_box: FaqSupportBox;
  items: FaqItem[];
}

export const siteJson = data;
export const common = data.common;
export const template =
  data.categories.Luxury.templateComponents["template-1"];
export const pages = template.pages;
export const sections = template.sections;
