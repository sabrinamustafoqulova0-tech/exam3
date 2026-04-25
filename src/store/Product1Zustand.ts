import { MyAxios, SaveToken } from "@/utils/token";
import { create } from "zustand";

export interface IProducts {
  id: number;
  productName: string;
  image: string;
  categoryName: string;
  price: number;
  color: string;
  hasDiscount: boolean;
  discountPrice: number;
  quantity: number;
  productInMyCart: boolean;
  categoryId: number;
  productInfoFromCart: null;
}

export interface IData1 {
  products: IProducts[];
  brands:IBrands[]
}

export interface IImages {
  id: number;
  images: string;
}

export interface IBrands {
  id: number;
  brandName: string;
}

export interface IProductInfo {
  id: number;
  quantity: number;
}

export interface IUsers {
  userId: string;
  userName: string;
  fullName: string;
  imageName: string;
}

export interface IInfo {
  id: number;
  brand: string;
  images: IImages[];
  users: IUsers[];
  productInfoFromCart: IProductInfo[];
  price: number;
  color: string;
  hasDiscount: boolean;
  discountPrice: number;
  quantity: number;
  productInMyCart: boolean;
  categoryId: number;
  productName: string;
  description: string;
  weight: null;
  size: null;
  code: string;
  subCategoryId: number;
}

export interface Data1Store {
  data1: IData1[];
  dataI: IInfo[];
}

export const useProduct1 = create<Data1Store>((set, get) => ({
  data1: [],
  dataI: [],

  GetProduct1: async () => {
    try {
      const { data } = await MyAxios.get("/Product/get-products");
      set({
        data1: data.data.products,
      });
    } catch (error) {
      console.error(error);
    }
  },

  GetProductInfo: async (id) => {
    try {
      const { data } = await MyAxios.get(`/Product/get-product-by-id?id=${id}`);
      set({
        dataI: data.data,
      });
      console.log(data.data);
    } catch (error) {
      console.error(error);
    }
  },
}));
