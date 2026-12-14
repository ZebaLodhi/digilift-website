export interface PackageData {
  id: string;
  name: string;
  kicker: string;
  tagline: string;
  turnaround: string;
  description: string;
  features: string[];
  ideal: string[];
  notIncluded?: string[];
  addons?: string[];
  isPopular?: boolean;
  cta?: string;
  guarantee?: string;
}

export interface PackagesJson {
  packages: PackageData[];
  deliverables: string[];
  process: string[];
}