import { useState, useEffect } from "react";

import type { GuardianArticle } from "../types";

import { getNews } from "../api";

type Props = {
  section?: string;
  query?: string;
  pageSize?: number;
};

export default function usePaginatedSection({
  section,
  query,
  pageSize,
}: Props) {
  const [data, setData] = useState<GuardianArticle[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    setData([]);
    setPage(1);
    setHasMore(true);
  }, [section, query]);

  useEffect(() => {
    (async () => {
      try {
        setIsLoading(true);
        setIsError(false);

        const { response } = await getNews({
          ...(section && { section }),
          ...(query && { query }),
          ...(pageSize && { pageSize }),
          page,
        });

        const newsResponseData: GuardianArticle[] =
          response.results;

        if (!newsResponseData.length) {
          setHasMore(false);
        } else {
          setData((prev) => [
            ...prev,
            ...newsResponseData,
          ]);
        }
      } catch (error) {
        setHasMore(false);
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [page, section, query]);

  const loadMore = () => {
    if (hasMore && !isLoading) {
      setPage((prev) => prev + 1);
    }
  };

  return {
    isLoading,
    isError,
    hasMore,
    data,
    loadMore,
  };
}