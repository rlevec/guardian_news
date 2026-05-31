import styles from "../styles/maxWidthContainer.module.css"

import type { ReactNode } from 'react';

interface Props {
    children: ReactNode;
    additionalClassName?: string;
}

export default function MaxWidthContainer({ children, additionalClassName}: Props) {
    return (
        <section className={`${styles?.container} ${additionalClassName ? additionalClassName : ""}`}>
            {children}
        </section>
    )
}