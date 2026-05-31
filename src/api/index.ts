import type { GuardianResponse, GuardianArticle, GuardianSectionsResponse } from "../types";

const customFetch = async <TResponse = unknown>({
  url,
  options = {},
}: {
  url: string;
  options?: RequestInit & { body?: unknown };
}): Promise<TResponse> => {
  const method = (options.method ?? "GET").toUpperCase();

  const headers: HeadersInit = {
    ...(options.headers || {}),
  };

  const { body, ...rest } = options;

  const config: RequestInit = {
    ...rest,
    method,
    headers,
  };

  const canHaveBody = method !== "GET" && method !== "HEAD";

  if (canHaveBody && body !== undefined) {
    if (body instanceof FormData) {
      config.body = body;
    } else {
      config.body = JSON.stringify(body);
      config.headers = {
        ...headers,
        "Content-Type": "application/json",
      };
    }
  }

  const res = await fetch(url, config);
  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw {
      message: data?.message || "Request failed",
      status: res.status,
      data,
    };
  }

  return data as TResponse;
};

const BASE_URL = "https://content.guardianapis.com";
const API_KEY = import.meta.env.VITE_GUARDIAN_API_KEY;

if (!API_KEY) throw new Error("Missing API key");

type QueryParams = Record<string, string | number | boolean | undefined>;

const buildQuery = (params?: QueryParams) => {
  if (!params) return "";

  const search = new URLSearchParams();

  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null) {
      search.append(k, String(v));
    }
  });

  const q = search.toString();
  return q ? `&${q}` : "";
};

export const getSections = (): Promise<GuardianSectionsResponse> => {
  return customFetch({
    url: `${BASE_URL}/sections?api-key=${API_KEY}`,
    options: { method: "GET" },
  });
};


export const getNews = (params?: {
  query?: string;
  section?: string;
  page?: number;
  pageSize?: number;
}): Promise<GuardianResponse>  => {
  return customFetch({
    url: `${BASE_URL}/search?api-key=${API_KEY}` + buildQuery({
      ...(params?.query ? { q: params.query } : {}),
      section: params?.section,
      page: params?.page,
      "page-size": params?.pageSize ?? 10,
      "show-fields": "bodyText,thumbnail,trailText,byline,headline",
    }),
    options: { method: "GET" },
  });
};

export const getArticle = (id: string): Promise<GuardianArticle> => {
  return customFetch({
    url: `${BASE_URL}/${id}?api-key=${API_KEY}`,
    options: { method: "GET" },
  });
};
