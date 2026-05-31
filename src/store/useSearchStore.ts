import {create} from "zustand"

type SearchState = {
    searchQuery: string;
    searchTerm: string;

    setSearchQuery: (val: string) => void;
    setSearchTerm: (val: string) => void;

    resetSearch: () => void;
}

export const useSearchStore = create<SearchState>((set) => ({
    searchQuery: "",
    searchTerm: "",

    setSearchQuery: (val) => set({searchQuery: val}),
    setSearchTerm: (val) => set({searchTerm: val}),

    resetSearch: () => set({searchQuery: "", searchTerm: ""})
}))