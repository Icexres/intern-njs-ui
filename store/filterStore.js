import { create } from "zustand";

export const useFilterStore = create((set) => ({
  search: "",
  category: "All",
  brand: "All",
  minPrice: 0,
  maxPrice: 2000,

  setSearch: (search) => set({ search }),

  setCategory: (category) => set({ category }),

  setBrand: (brand) => set({ brand }),

  setMinPrice: (minPrice) => set({ minPrice }),

  setMaxPrice: (maxPrice) => set({ maxPrice }),
}));
