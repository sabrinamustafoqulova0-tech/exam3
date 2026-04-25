import { MyAxios } from "@/utils/token";
import { create } from "zustand";

export interface IProducts2 {
  id: number;
  subCategoryName: string;
}

export interface IData2 {
  subCategories: IProducts2[];
  categoryImage: string;
  id:number
  categoryName:string
}

export interface Data2Store {
  data2: IData2[];
}

export const useProduct2 = create<Data2Store>((set, get) => ({
  data2: [],

  GetCategoty2: async () => {
    try {
      const { data } = await MyAxios.get("/Category/get-categories");
      set({
        data2: data.data,
        
      });
      console.log(data.data);
    } catch (error) {
      console.error(error);
    }
  },
}));
