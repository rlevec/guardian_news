import { useRef } from "react";

import CardComponent from "./CardComponent";
import SkeletonComponent from "./SkeletonComponent";

import styles from "../styles/section.module.css"

import NoResults from "./NoResults";

type Props = {
  section?: string;
  searchTerm?: string;
}

import usePaginatedSection from "../hooks/usePaginatedSection";

import useInfiniteScroll from "../hooks/useInfiniteScroll";

export default function Section({ section, searchTerm }: Props) {

  const rootRef = useRef(null)


  const { data, isError, isLoading, hasMore, loadMore } = usePaginatedSection({ section, query: searchTerm })

  const sentinelRef = useInfiniteScroll({
    onLoadMore: loadMore,
    hasMore,
    isLoading,
    root: rootRef
  })


  return (
    <div className={styles.wrapper}>
      <div className={styles.title}>{searchTerm ? "Search results: " : section}</div>
      {Array.isArray(data) && data.length === 0 && !isLoading ? (
        <NoResults />
      ) : (
        <div
          className={styles.scroll}
          ref={rootRef}
          role="feed"
          aria-busy={isLoading}
        >
          <div className={styles.grid}>
            {isLoading ? (
              Array.from({ length: 10 }).map((_, idx) => (
                <SkeletonComponent key={idx} />
              ))
            ) : (
              data?.map((el, idx) => (
                <CardComponent
                  key={el.id ?? idx}
                  data={el}
                />
              ))
            )}
          </div>
          <div
            ref={sentinelRef}
            className={styles.sentinel}
            aria-hidden="true"
          />
        </div>
      )}

    </div>
  );

}