import FavsComponent from "../components/FavsComponent";

import SectionComponent from "../components/SectionComponent";

import { useSearchStore } from "../store/useSearchStore";

export default function Favs() {

    const { searchTerm } = useSearchStore()

    if(searchTerm) {
        return <SectionComponent searchTerm={searchTerm}/>
    }

    return (
        <FavsComponent />
    )
}