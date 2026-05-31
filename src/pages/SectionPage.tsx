import { useParams } from "react-router-dom";

import SectionComponent from "../components/SectionComponent";

import { useSearchStore } from "../store/useSearchStore";

export default function Section() {

    const { section } = useParams()

    const { searchTerm } = useSearchStore()

    return (
        <SectionComponent
            section={section}
            searchTerm={searchTerm}
        />
    )

}