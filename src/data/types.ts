export type FeaturedProject = {
  slug: string;
  title: string;
  pitch: string;
  role: string[];
  stack: string[];
  image: string;
  width: number;
  height: number;
  badge?: string;
};

export type OtherProject = {
  slug: string;
  title: string;
  pitch: string;
  stack: string[];
};

export type TimelineItem = {
  title: string;
  org: string;
  period: string;
  description?: string;
  meta?: string;
};

export type Achievement = {
  title: string;
  issuer: string;
  date: string;
  description: string;
  highlight?: string;
  top?: boolean;
};

export type SkillGroup = {
  name: string;
  items: string[];
};