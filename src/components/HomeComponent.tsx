import { useState } from "react";

import { useIsMobile } from "../hooks/useMediaQuery";

import useCategorizedSection from "../hooks/useCategorizedSection";

import { routes } from "../routes";

import styles from "../styles/home.module.css";

import type { GuardianArticle } from "../types";

import { Link } from "react-router-dom";

import CardComponent from "./CardComponent";

import WidgetComponent from "./WidgetComponent";

import SkeletonComponent from "./SkeletonComponent";

export default function Home() {
    const { data, isLoading, isError } = useCategorizedSection();

    const isMobile = useIsMobile()

    const [filter, setFilter] = useState<"featured" | "latest">("featured")

    const showFeaturedSection = !isMobile || filter === "featured";
    const showLatestSection = isMobile && filter === "latest";

    const topData = Object.values(data || {})
        .map((val) => val[0])
        .slice(0, 4);


    const bottomData = Object.fromEntries(
        Object.entries(data || {}).map(([key, val]) => [
            key,
            val.slice(1)
        ])
    );

    return (
        <div className={styles.home}>
            <div className={styles.main}>
                {isMobile && (
                    <div className={styles.filter_btns}>
                        <button onClick={() => setFilter("featured")} className={`${styles.btn} ${filter === "featured" ? styles.btn_active : ""}`}>Featured</button>
                        <button onClick={() => setFilter("latest")} className={`${styles.btn} ${filter === "latest" ? styles.btn_active : ""}`}>Latest</button>
                    </div>
                )}
                {!isMobile && (
                    <div className={styles.top}>
                        {isLoading ? (
                            Array.from({ length: 4 }).map((_, idx) => {
                                return <SkeletonComponent key={idx} />;
                            })
                        ) : (
                            topData.map((el, idx) => {
                                return (
                                    <CardComponent
                                        key={el.sectionId ?? idx}
                                        data={el}
                                    />
                                );
                            })
                        )}
                    </div>
                )}
                {showFeaturedSection && (
                    <div className={styles.bottom}>
                        {isLoading
                            ? Array.from({ length: 10 }).map((_, idx) => (
                                <SkeletonComponent key={idx} />
                            ))
                            : Object.entries(bottomData).map(([key, val]) => (
                                <div
                                    className={styles.bottom_content}
                                    key={key}
                                >
                                    <Link
                                        to={`${routes.client.section}/${key}`}
                                        className={styles.bottom_section}
                                    >
                                        {key}
                                    </Link>

                                    <div className={styles.bottom_grid}>
                                        {val?.map((el, idx) => (
                                            <CardComponent
                                                key={el.sectionId ?? idx}
                                                data={el}
                                            />
                                        ))}
                                    </div>
                                </div>
                            ))}
                    </div>
                )}
                {showLatestSection && (
                    <WidgetComponent />
                )}
            </div>
            {!isMobile && (
                <aside className={styles.sidebar}>
                    <WidgetComponent />
                </aside>
            )}
        </div>
    );
}