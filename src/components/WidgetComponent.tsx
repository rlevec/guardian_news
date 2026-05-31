import usePaginatedSection from "../hooks/usePaginatedSection";
import useInfiniteScroll from "../hooks/useInfiniteScroll";

import styles from "../styles/widget.module.css";

import { useRef } from "react";

import { routes } from "../routes";

import { Link } from "react-router-dom";

export default function Widget() {
  const rootRef = useRef(null);

  const { isLoading, hasMore, data, loadMore } =
    usePaginatedSection({ pageSize: 20 });

  const sentinelRef = useInfiniteScroll({
    onLoadMore: loadMore,
    hasMore,
    isLoading,
    root: rootRef,
  });

  return (
    <aside className={styles.widget}>
      <header className={styles.header}>
        <span className={styles.liveDot} aria-hidden="true" />
        <h3>Latest News</h3>
      </header>
      <div
        className={styles.articles}
        ref={rootRef}
        role="feed"
        aria-busy={isLoading}
      >
        {(data || []).map((article, idx) => {
          const time = article.webPublicationDate
            ? new Date(article.webPublicationDate).toLocaleTimeString(
                "en-GB",
                {
                  hour12: false,
                  hour: "2-digit",
                  minute: "2-digit",
                }
              )
            : "";
          
          return (
            <article key={idx} className={styles.content}>
              <time className={styles.time}>
                {time}
              </time>

              <h4 className={styles.title}>
                {article.webTitle || ""}
              </h4>
            </article>
          );
        })}

        {isLoading && (
          <div className={styles.loading}>
            Loading more...
          </div>
        )}

        <div
          ref={sentinelRef}
          className={styles.scrollTrigger}
          aria-hidden="true"
        />
      </div>
      <Link to={`${routes.client.section}/news`} className={styles.footer}>
        See all news →
      </Link>
    </aside>
  );
}