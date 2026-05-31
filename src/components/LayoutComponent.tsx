import { Outlet, Link } from "react-router-dom";

import styles from "../styles/layout.module.css"

import Button from "./ButtonComponent";

import MaxWidthContainer from "./MaxWidthContainerComponent";

import MenuComponent from "./MenuComponent";

import Logo from "../assets/logo.svg?react"

import SearchInput from "./SearchInputComponent";

import SidebarComponent from "./SidebarComponent";

import { Menu } from "lucide-react"
import { routes } from "../routes";

import { useSidebarStore } from "../store/useSidebarStore";


export default function Layout() {

    const {active, toggle} = useSidebarStore()

    return (
        <div className={styles.wrapper}>
            {active && (
                <SidebarComponent/>
            )}
            <header className={styles.header}>
                <MaxWidthContainer>
                    <div className={styles.header_content}>
                        <div className={styles?.header_content_container}>
                            <p className={styles.header_description}>The Daily Chronicle
                                <span>—</span>
                                <span>Curated stories for the curious mind.</span>
                            </p>
                        </div>
                        <div className={styles?.header_buttons_container}>
                            <Button title="Explore Stories" variant="light" />
                            <Button title="Latest Edition" variant="ghost" />
                        </div>
                    </div>
                </MaxWidthContainer>
            </header>
            <MaxWidthContainer additionalClassName={styles.max_width_container_padding}>
                <div className={styles.logo_input_container}>
                    <div className={styles.logo_menu_container}>
                        <Link to={routes.client.root} className={styles.logo}>

                            <Logo />
                        </Link>
                        <div className={styles.sidebar_icon} onClick={() => toggle()}>
                            <Menu />
                        </div>

                    </div>
                    <SearchInput />
                </div>

            </MaxWidthContainer>
            <MaxWidthContainer>
                <div className={styles?.menu_outlet_container}>
                    <div className={styles.menu_container}>
                        <MenuComponent />
                    </div>
                    <Outlet />
                </div>
            </MaxWidthContainer>
        </div>
    )


}