import { useState, useEffect } from "react";

import { getSections } from "../api";

import type { GuardianSection, GuardianSectionsResponse } from "../types";

export default function useSections() {
    const [data, setData] = useState<GuardianSection[]>([])
    const [isLoading, setIsLoading] = useState(false)
    const [isError, setIsError] = useState(false)

    useEffect(() => {
        (async () => {
            try {
                setIsError(false)
                setIsLoading(true)

                const { response }: GuardianSectionsResponse = await getSections()
                const results: GuardianSection[] = response.results

                setData(results)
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