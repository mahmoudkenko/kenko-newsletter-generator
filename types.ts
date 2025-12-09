
export interface MacroItem {
  category: string;
  headline: string;
  description: string;
  country: string;
  sourceUrl?: string;
}

export interface FundingItem {
  name: string;
  country: string;
  amount: string;
  sector: string;
  stage: string;
  investors: string;
  description: string;
  sourceUrl?: string;
}

export interface StartupSpotlight {
  name: string;
  country: string;
  problem: string;
  solution: string;
  traction: string;
  whyChosen: string;
  takeaway: string;
  imageUrl?: string;
  sourceUrl?: string;
}

export interface TechTrend {
  topic: string;
  whatHappened: string;
  whyItMatters: string;
  kenkoTakeaway: string;
  imageUrl?: string;
  sourceUrl?: string;
}

export interface Opportunity {
  name: string;
  type: string;
  deadline: string;
  description: string;
  sourceUrl?: string;
}

export interface SkillOfWeek {
  title: string;
  steps: string[];
  whyItMatters: string;
  kenkoTip: string;
}

export interface Quote {
  text: string;
  author: string;
}

// Section Wrappers
export interface MacroSection {
  items: MacroItem[];
  imageUrl?: string;
}

export interface FundingSection {
  items: FundingItem[];
  imageUrl?: string;
}

export interface OpportunitySection {
  items: Opportunity[];
}

export interface NewsletterSection {
  weekOf: string;
  introText: string;
  macroSnapshot: MacroSection;
  fundingTracker: FundingSection;
  startupSpotlight: StartupSpotlight;
  techTrends: TechTrend;
  opportunityBoard: OpportunitySection;
  skillOfWeek: SkillOfWeek;
  quote: Quote;
}

export interface NewsletterData {
  english: NewsletterSection;
  arabic: NewsletterSection;
}