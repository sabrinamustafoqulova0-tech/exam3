import { MyAxios } from "@/utils/token";
import { create } from "zustand";

export interface ICartProduct {
  id: number;
  quantity: number;
  totalPrice: number;
  product: {
    id: number;
    productName: string;
    price: number;
    image: string;
  };
}

export interface ICart {
  productsInCart: ICartProduct[];
  totalPrice: number;
  totalProducts: number;
}

interface ICartStore {
  dataC: ICart[];
}

export const useCard = create<ICartStore>((set, get) => ({
  dataC: [],

  GetCard: async () => {
    try {
      const { data } = await MyAxios.get("/Cart/get-products-from-cart");
      set({ dataC: data.data });
    } catch (error) {
      console.error(error);
    }
  },

  AddCard: async (id) => {
    try {
      await MyAxios.post(`/Cart/add-product-to-cart?id=${id}`);
      get().GetCard();
    } 
    catch (error) {
      console.error(error);
    }
  },

 IncreaseCard: async (id) => {
    try {
      await MyAxios.put(`/Cart/increase-product-in-cart?id=${id}`);
      get().GetCard()
    } 
    catch (error) {
      console.error(error);
    }
  },

  ReduceCard: async (id) => {
    try {
      await MyAxios.put(`/Cart/reduce-product-in-cart?id=${id}`);
      get().GetCard()
    }
     catch (error) {
      console.error(error);
    }
  },
  DeleteCard: async (id) => {
    try {
      await MyAxios.delete(`/Cart/delete-product-from-cart?id=${id}`);
      get().GetCard()
    } 
    catch (error) {
      console.error(error);
    }
  },
}));