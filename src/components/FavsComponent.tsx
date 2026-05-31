import CardComponent from "./CardComponent";

import styles from "../styles/section.module.css"

import { useFavoritesStore } from "../store/useFavoritesStore";

export default function Section() {

  const { favorites } = useFavoritesStore()

  return (
    <div className={styles.wrapper}>
      <div className={styles.title}>Favorites</div>
      <div
        className={styles.scroll}
      >
        <div className={styles.grid}>
          {Object.values(favorites || {})?.map((el, idx) => (
            <CardComponent
              key={el.id ?? idx}
              data={el}
            />
          ))}
        </div>
      </div>
    </div>
  );

}