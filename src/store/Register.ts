import { create } from "zustand";
import { MyAxios } from "@/utils/token";

export const useRegister = create((set, get) => ({
  status: false,
  GetRegister: async (obj) => {
    try {
      const { data } = await MyAxios.post("/Account/register", obj);
      console.log(data);

      if (data.statusCode == 200) {
        set(() => ({ status: true }));
      }
    } catch (error) {
      console.error(error);
    }
  },
}));
