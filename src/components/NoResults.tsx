import { SearchX } from "lucide-react";

import styles from "../styles/no_results.module.css"

export default function NoResults() {
    return (
        <div className={styles.no_results}>
            <SearchX className={styles.no_results_icon} />

            <h3 className={styles.no_results_title}>
                No results found
            </h3>

            <p className={styles.no_results_text}>
                We couldn' find anything matching your search.
            </p>
        </div>
    )
}