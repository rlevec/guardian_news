import ArticleComponent from "../components/ArticleComponent"

import { useLocation } from "react-router-dom";

export default function Article() {

    const {state: {
        article = {}
    }} = useLocation()


    return (
        <ArticleComponent article={article}/>
    )
}