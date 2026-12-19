export type ChapterId = "01" | "02" | "03" | "04" | "05" | "06";
export type Motif = "camera" | "scales" | "flower" | "arch" | "hourglass" | "stars";

export interface PoemAct {
  chapter: string;
  title: string;
  stanzas: readonly (readonly string[])[];
}

export interface Poem {
  id: ChapterId;
  chapter: string;
  slug: `/poems/${ChapterId}`;
  title?: string;
  themeTitle: string;
  subtitle?: string;
  description: string;
  theme: "memory" | "longing" | "love" | "marriage" | "time" | "gold";
  motif: Motif;
  stanzas: readonly (readonly string[])[];
  acts?: readonly PoemAct[];
  dedication?: string;
  closingStatement?: string;
}
