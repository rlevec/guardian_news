export type GuardianArticle = {
  id: string;
  type: "article";
  sectionId: string;
  sectionName: string;
  webPublicationDate: string;
  webTitle: string;
  webUrl: string;
  apiUrl: string;
  isHosted: boolean;
  pillarId?: string;
  pillarName?: string;

  fields?: {
    headline?: string;
    trailText?: string;
    thumbnail?: string;
    body?: string;
    bodyText?: string;
    byline?: string;
  };
};

export type GuardianResponse = {
  response: {
    status: "ok" | "error";
    total: number;
    startIndex: number;
    pageSize: number;
    currentPage: number;
    pages: number;
    results: GuardianArticle[];
  };
};

export type GuardianSection = {
  apiUrl: string;

  editions: {
    apiUrl: string;
    code: string;
    id: string;
    webTitle: string;
    webUrl: string;
  }[];

  id: string;
  webTitle: string;
  webUrl: string;
};

export type GuardianSectionsResponse = {
  response: {
    status: "ok" | "error";
    total: number;
    userTier: string;
    results: GuardianSection[];
  };
};