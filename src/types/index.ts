export interface PublicationItem {
  title: string;
  abstract: string;
  keywords: string[];
  author: string;
  year: number;
  pdfHref?: string;
  githubHref?: string;
}

export interface SpecializationItem {
  titleKey: string;
  descKey: string;
}
