import React, { useEffect, useState } from "react";

import { useTranslation } from "react-i18next";

import Button from "@mui/material/Button";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import FavoriteIcon from "@mui/icons-material/Favorite";

import Rating from "@mui/material/Rating";
import Stack from "@mui/material/Stack";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import { useProduct1, type IProducts } from "@/store/Product1Zustand";
import { useNavigate } from "react-router-dom";
import { useCard } from "@/store/Card";

const ProductCard2 = () => {
  const { t } = useTranslation();

  const navigate = useNavigate();
  const { data1, GetProduct1 } = useProduct1((state) => state);

  const { AddCard } = useCard();

  useEffect(() => {
    GetProduct1();
  }, []);

  const [favorites, setFavorites] = useState<number[]>(() => {
    return JSON.parse(localStorage.getItem("favorites") || "[]");
  });

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => {
      const isExist = prev.includes(id);

      const updated = isExist
        ? prev.filter((item) => item != id)
        : [...prev, id];

      localStorage.setItem("favorites", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <div className="px-4 md:px-[135px] my-[150px] ">
      <div className="flex items-center gap-[10px]">
        <div className="bg-[#DB4444] w-[20px] h-[40px] rounded-[4px]" />
        <p className="text-[#DB4444] font-bold">{t("zagalovok.This")}</p>
      </div>

      <div className="flex flex-col md:flex-row justify-between  gap-4 items-center">
        <h1 className="text-[24px] md:text-[36px] font-bold">
          {t("zagalovok.Best")}
        </h1>

        <Button 
            onClick={() => navigate(`/filteredComponent`)} sx={{ backgroundColor: "#DB4444", color: "white" }}>
          {t("zagalovok.View")}
        </Button>
      </div>

      <div className=" flex gap-[16px] flex-wrap justify-center">
        {data1?.slice(1, 5).map((e: IProducts) => {
          return (
            <div
              onClick={() => navigate(`/infoproduct/${e.id}`)}
              className=" w-[300px] dark:bg-[#212121] relative group rounded-2xl"
            >
              <div className="flex md:justify-end gap-3 items-start h-[280px] rounded-[10px] dark:bg-[#282828] bg-[#F5F5F5] p-[10px]">
                <img
                  className="mt-[20px] w-[190px]"
                  src={import.meta.env.VITE_API_IMAGES + "/" + e.image}
                  alt=""
                />

                <div className="flex flex-col">
                  <button
                    onClick={(event) => {
                      event.stopPropagation();
                      toggleFavorite(e.id);
                    }}
                  >
                    <FavoriteIcon
                      sx={{ color: favorites.includes(e.id) ? "red" : "gray" }}
                    />
                  </button>

                  <button>
                    <RemoveRedEyeIcon />
                  </button>
                </div>
              </div>

              <p className="my-[10px]">{e.productName}</p>

              <button
                onClick={(event) => {
                  event.stopPropagation();
                  AddCard(e.id);
                }}
                className="absolute top-[240px]  w-[100%] opacity-0 group-hover:opacity-100 bg-black text-white px-4 py-2 rounded-[4px] "
              >
                {t("zagalovok.Add")}
              </button>

              <div className="flex gap-2 ">
                <p className="text-[#DB4444]">${e.price}</p>

                <div className="flex gap-3">
                  <Stack>
                    <Rating
                      name="half-rating-read"
                      defaultValue={3}
                      precision={1}
                      readOnly
                    />
                  </Stack>
                  <p>({e.quantity})</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductCard2;