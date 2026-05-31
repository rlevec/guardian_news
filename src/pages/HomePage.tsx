import HomeComponent from "../components/HomeComponent";

import SectionComponent from "../components/SectionComponent";

import { useSearchStore } from "../store/useSearchStore";

export default function Home() {

    const { searchTerm } = useSearchStore()

    if(searchTerm) {
        return <SectionComponent searchTerm={searchTerm}/>
    }

    return (
        <HomeComponent />
    )
}