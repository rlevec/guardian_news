import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { GuardianArticle } from "../types";

type FavoritesState = {
  favorites: Record<string, GuardianArticle>;
  toggle: (article: GuardianArticle) => void;
  isFav: (id: string) => boolean;
};

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: {},

      toggle: (article) => {
        const favs = get().favorites;
        const articleId = article.id;

        const isFav = favs[articleId];

        if (!isFav) {
          set({
            favorites: {
              ...favs,
              [articleId]: article,
            },
          });
        } else {
          const favsCopy = { ...favs };

          delete favsCopy[articleId];

          set({
            favorites: favsCopy,
          });
        }
      },

      isFav: (id) => {
        return !!get().favorites[id];
      },
    }),
    {
      name: "favorites-storage",
    }
  )
);