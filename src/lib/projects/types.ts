export type MetadataEntry = {
  label: string;
  value: string;
};

export type Project = {
  slug: string;
  title: string;
  kind: "photography" | "videography" | "engineering" | "hybrid";
  summary: string;
  coverType: "image" | "video";
  coverImage: string;
  coverPlaceholder: string;
  metadata: MetadataEntry[];
  technicalSpec: MetadataEntry[];
  body: string;
};
