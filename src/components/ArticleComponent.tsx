import type { GuardianArticle } from "../types"
import styles from "../styles/article.module.css"
import PlaceholderImg from "../assets/placeholder.webp"

type Props = {
  article: GuardianArticle;
}

export default function Article({ article }: Props) {
  return (
    <article className={styles.article}>
      <header className={styles.header}>
        <span className={styles.byline}>
          {article.fields?.byline}
        </span>

        <h1 className={styles.title}>
          {article.fields?.headline ?? article.webTitle}
        </h1>

        <p className={styles.trail}>
          {article.fields?.trailText}
        </p>
      </header>
        <img
          className={styles.image}
          src={article.fields?.thumbnail || PlaceholderImg}
          alt={article.fields?.headline ?? article.webTitle}
        />
      <div className={styles.body}>
        {article.fields?.bodyText}
      </div>
    </article>
  )
}