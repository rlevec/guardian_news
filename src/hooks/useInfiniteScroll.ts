import { useEffect, useRef } from "react";

type Props = {
  onLoadMore: () => void | Promise<void>;
  hasMore: boolean;
  isLoading?: boolean;
  root?: React.RefObject<Element | null>;
};

export default function useInfiniteScroll({
  onLoadMore,
  hasMore,
  isLoading = false,
  root,
}: Props) {
  // The DOM element we observe (sentinel at bottom of list)
  const ref = useRef<HTMLDivElement | null>(null);

  // Keeps the latest version of onLoadMore without re-creating observer
  const callbackRef = useRef(onLoadMore);

  // Prevents multiple simultaneous triggers while a request is in flight
  const loadingRef = useRef(false);

  /**
   * Always keep callbackRef in sync with latest onLoadMore
   * This avoids stale closure issues inside IntersectionObserver
   */
  useEffect(() => {
    callbackRef.current = onLoadMore;
  }, [onLoadMore]);

  /**
   * Sets up IntersectionObserver once (or when key dependencies change)
   * Handles detecting when sentinel enters viewport
   */
  useEffect(() => {
    const el = ref.current;

    // If sentinel doesn't exist yet, do nothing
    if (!el) return;

    const observer = new IntersectionObserver(
      async ([entry]) => {
        // Only trigger when sentinel is visible
        if (!entry.isIntersecting) return;

        // Stop if we're already loading or no more data
        if (!hasMore || isLoading) return;

        // Prevent duplicate calls while previous load is running
        if (loadingRef.current) return;

        loadingRef.current = true;

        try {
          // Call latest load function safely via ref
          await callbackRef.current();
        } finally {
          // Always release lock even if request fails
          loadingRef.current = false;
        }
      },
      {
        // Observe inside scroll container if provided
        root: root?.current ?? null,

        // Start loading slightly before reaching bottom (preload buffer)
        rootMargin: "50px",

        // Trigger as soon as even 1px of sentinel is visible
        threshold: 0,
      }
    );

    // Start observing sentinel element
    observer.observe(el);

    // Cleanup observer on unmount / re-run
    return () => observer.disconnect();
  }, [hasMore, isLoading, root]);

  // Return ref so user attaches it to sentinel div
  return ref;
}