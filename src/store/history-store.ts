"use client";

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

const MAX_HISTORY_LENGTH = 10;

type HistoryState = {
  viewedProductIds: string[];
  addProductToHistory: (productId: string) => void;
};

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set) => ({
      viewedProductIds: [],
      addProductToHistory: (productId) =>
        set((state) => {
          const newHistory = [
            productId,
            ...state.viewedProductIds.filter((id) => id !== productId),
          ].slice(0, MAX_HISTORY_LENGTH);

          return { viewedProductIds: newHistory };
        }),
    }),
    {
      name: 'viewing-history-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
