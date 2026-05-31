import type { GuardianArticle } from "../types";
import styles from "../styles/card.module.css";

import { Heart } from "lucide-react";

import { useFavoritesStore } from "../store/useFavoritesStore";

import { Link } from "react-router-dom";

import { routes } from "../routes";

import PlaceholderImg from "../assets/placeholder.webp"

type Props = {
    data: GuardianArticle;
};

export default function Card({ data }: Props) {
    const { toggle, isFav } = useFavoritesStore()
    return (
        <Link 
            className={styles.card} 
            to={`${routes.client.article}/${data.id?.split("/")?.pop()}`} 
            state={{ article: data }}
        >
            <div className={`${styles.favs_icon} ${isFav(data.id) ? styles.active : ""}`} onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();

                toggle(data);
            }}>
                <Heart />
            </div>
            <img
                className={styles.img}
                loading="lazy"
                height={100}
                width={250}
                src={data.fields?.thumbnail || PlaceholderImg}
                alt=""
            />
            <div className={styles.content}>
                <h3 className={styles.title}>
                    {data.webTitle || ""}
                </h3>
                <div className={styles.byline}>
                    {data.fields?.byline || ""}
                </div>
            </div>
        </Link>
    );
}