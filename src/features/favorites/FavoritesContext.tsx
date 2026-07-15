import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { CatalogItem } from "../catalog/types";

interface FavoritesContextType {
  favorites: CatalogItem[];
  addFavorite: (item: CatalogItem) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  isCompactLayout: boolean;
  setIsCompactLayout: (compact: boolean) => void;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<CatalogItem[]>([]);
  const [isCompactLayout, setIsCompactLayout] = useState<boolean>(false);

  const addFavorite = useCallback((item: CatalogItem) => {
    setFavorites((prev) => {
      if (prev.some((fav) => fav.id === item.id)) return prev;
      return [...prev, item];
    });
  }, []);

  const removeFavorite = useCallback((id: string) => {
    setFavorites((prev) => prev.filter((fav) => fav.id !== id));
  }, []);

  const isFavorite = useCallback(
    (id: string) => {
      return favorites.some((fav) => fav.id === id);
    },
    [favorites]
  );

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
        isCompactLayout,
        setIsCompactLayout,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
}
