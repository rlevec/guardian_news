import { useState, useEffect } from "react"

import type { GuardianArticle, GuardianResponse } from "../types"

import { getNews } from "../api"


export default function useCategorizedSection() {
    const [data, setData] = useState<Record<string, GuardianArticle[]>>({})
    const [isLoading, setIsLoading] = useState(false)
    const [isError, setIsError] = useState(false)

    const sections = ["business", "culture", "education", "film", "games", "music", "science", "technology"]


    useEffect(() => {
        (async () => {

            try {
                setIsLoading(true);
                setIsError(false)
                const response: GuardianResponse[] = await Promise.all(sections.map((section) => {
                    return getNews({ section, page: 1, pageSize: 5 })
                }))

                const responseResults: GuardianArticle[] = response.flatMap((res) => res.response.results)

                const groupedSections = responseResults.reduce((acc, el) => {
                    const sectionId = el.sectionId

                    if (!acc[sectionId]) acc[sectionId] = []
                    acc[sectionId].push(el)


                    return acc
                }, {} as Record<string, GuardianArticle[]>)

                setData(groupedSections)
            } catch (error) {
                setIsError(true)
            } finally {
                setIsLoading(false)
            }

        })()
    }, [])

    return {
        data,
        isLoading,
        isError
    }
}