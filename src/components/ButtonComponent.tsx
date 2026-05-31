import styles from "../styles/button.module.css";

type Props = {
    type?: "button" | "submit" | "reset";
    title: string;
    variant?: string;
    onClick?: () => void;
};

export default function Button({
    type = "button",
    title,
    variant = "primary",
    onClick,
}: Props) {
    return (
        <button
            className={`${styles.button} ${styles[variant]}`}
            onClick={onClick}
            type={type}
        >
            {title}
        </button>
    );
}