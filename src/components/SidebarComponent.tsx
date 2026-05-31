import styles from "../styles/sidebar.module.css"

import MenuComponent from "./MenuComponent"

import SearchInputComponent from "./SearchInputComponent"

import Logo from "../assets/logo.svg?react"

import { Link } from "react-router-dom"

import { routes } from "../routes"

import { X } from "lucide-react"

import { useSidebarStore } from "../store/useSidebarStore"

export default function Sidebar() {
    const { toggle } = useSidebarStore()

    return (
        <aside className={styles.sidebar}>
            <div className={styles.logo_cta_search_container}>
                            <div className={styles.logo_close_container}>
                <Link to={routes.client.root} className={styles.logo}>
                    <Logo />
                </Link>
                <div onClick={() => toggle()} className={styles.close}>
                    <X />
                </div>
           
            </div>
                  <SearchInputComponent/>
            </div>

   
            <MenuComponent />
        </aside>
    )
}