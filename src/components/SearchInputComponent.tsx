import { useEffect } from "react"

import styles from "../styles/searchInput.module.css"

import { useSearchStore } from "../store/useSearchStore"

import { useIsMobile } from "../hooks/useMediaQuery"

import { X } from "lucide-react";

export default function SearchInput() {
    const isMobile = useIsMobile()
    const { setSearchQuery, setSearchTerm, searchQuery, resetSearch } = useSearchStore()

    useEffect(() => {
        if(!isMobile) return;

        let timeout = setTimeout(() => {
            setSearchTerm(searchQuery)
        }, 500)

        return () => clearTimeout(timeout)
    }, [searchQuery, isMobile])

    return (
        <div className={styles.container}>
            <input
                className={styles.input}
                value={searchQuery ?? ""}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value ?? "")}
                placeholder={"Search News"}
                type={"text"}
            />
            {searchQuery && (
            <div className={styles.delete_icon} onClick={() => resetSearch()}>
                <X />
            </div>
            )}
            <button onClick={() => setSearchTerm(searchQuery)} className={styles.btn}>Search</button>
        </div>
    )
}