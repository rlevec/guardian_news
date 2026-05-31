import styles from "../styles/skeleton.module.css";

//napravi za type widget

export default function Skeleton() {
    return (
        <div className={styles.card}>
            <div className={styles.fav} />

            <div className={styles.image} />

            <div className={styles.content}>
                <div className={styles.title} />
                <div className={styles.titleShort} />

                <div className={styles.byline} />
            </div>
        </div>
    );
}