import { MyAxios } from "@/utils/token";
import { create } from "zustand";


export interface IData2 {
  id:number
  brandName:string
}

export interface Data2Store {
  dataB: IData2[];
}

export const useBrand = create<Data2Store>((set, get) => ({
  dataB: [],

  GetProduct2: async () => {
    try {
      const { data } = await MyAxios.get("/Brand/get-brands");
      set({
        dataB: data.data,
      });
      console.log(data, "h");
      
    } catch (error) {
      console.error(error);
    }
  },
}));
