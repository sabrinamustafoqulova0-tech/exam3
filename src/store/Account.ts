import { MyAxios } from "@/utils/token";
import { create } from "zustand";


export interface IData2 {
  sid: string;
  name:string
  email:string
  sub:string
  exp:number
  iss:string
  oud:string
}

export interface Data2Store {
  dataId: any;
}


export const useGetById = create<Data2Store>((set, get) => ({
  dataId: [],

  GetById: async (id) => {
    try {
      const { data } = await MyAxios.get(`/UserProfile/get-user-profile-by-id?id=${id}`);
      set({
        dataId: data.data,
      });
    } catch (error) {
      console.error(error);
    }
  },


  EditById: async (editedId) => {
    try {
      await MyAxios.put("/UserProfile/update-user-profile",editedId);
    } catch (error) {
      console.error(error);
    }
  },

}));
