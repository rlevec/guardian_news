import {create} from "zustand"

type SidebarState = {
    active: boolean;
    toggle: () => void
}

export const useSidebarStore = create<SidebarState>((set) => ({
    active: false,

    toggle: () => set((state) => ({ active: !state.active }))
}))