import { MyAxios } from "@/utils/token";
import { create } from "zustand";



export const useGetCategoryById = create((set, get) => ({
  dataId: [],

  GetCategoryById: async (id) => {
    try {
      const { data } = await MyAxios.get(`/Category/get-category-by-id?id=${id}`);
      set({
        dataId: data.data,
      });
    } catch (error) {
      console.error(error);
    }
  },

}));
