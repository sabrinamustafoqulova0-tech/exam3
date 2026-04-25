import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { useProduct1, type IProducts } from "@/store/Product1Zustand";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Button from "@mui/material/Button";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import FavoriteIcon from "@mui/icons-material/Favorite";

import Rating from "@mui/material/Rating";
import Stack from "@mui/material/Stack";

import { Swiper, SwiperSlide } from "swiper/react";

import { FreeMode, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import Timer from "./Timer";
import { useNavigate } from "react-router-dom";
import { useCard } from "@/store/Card";

const ProductCard1 = () => {
  const { t } = useTranslation();

  const navigate = useNavigate();
  const swiperRef = useRef<any>(null);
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
    <>
      <div className="px-4 md:pl-[135px] md:my-[150px]">
        <div className="flex items-center gap-[10px]">
          <div className="bg-[#DB4444] w-[20px] h-[40px] rounded-[4px]" />
          <p className="text-[#DB4444] font-bold">{t("zagalovok.Today")}</p>
        </div>

        <div className="flex flex-col md:flex-row justify-between pr-0 md:pr-[135px] gap-4">
          <div className="flex gap-16">
            <h1 className="text-[24px] md:text-[36px] font-bold">
              {t("zagalovok.flash")}
            </h1>
            <Timer />
          </div>

          <div className="flex gap-[10px]">
            <Button
              onClick={() => swiperRef.current?.slidePrev()}
              sx={{
                backgroundColor: "#F5F5F5",
                borderRadius: "50%",
                color: "black",
                width: "45px",
                height: "55px",
              }}
            >
              <ArrowBackIcon />
            </Button>

            <Button
              onClick={() => swiperRef.current?.slideNext()}
              sx={{
                backgroundColor: "#F5F5F5",
                borderRadius: "50%",
                color: "black",
                width: "45px",
                height: "55px",
              }}
            >
              <ArrowForwardIcon />
            </Button>
          </div>
        </div>

        <Swiper
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          slidesPerView={4.5}
          spaceBetween={30}
          freeMode={true}
          pagination={{ clickable: true }}
          modules={[FreeMode, Pagination]}
          className="my-[50px]"
        >
          {data1?.map((e: IProducts) => {
            return (
              <SwiperSlide onClick={() => navigate(`/infoproduct/${e.id}`)}>
                <div className=" w-[300px] rounded-2xl group relative dark:bg-[#212121]">
                  <div className="flex justify-end gap-3 items-start h-[280px] rounded-[10px] dark:bg-[#282828] bg-[#F5F5F5] p-[10px] rounded-[2px]">
                    <Button
                      className="absolute left-5"
                      sx={{ color: "white", backgroundColor: "#DB4444" }}
                    >
                      {e.quantity}%
                    </Button>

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
                          sx={{
                            color: favorites.includes(e.id) ? "red" : "gray",
                          }}
                        />
                      </button>
                      <button onClick={() => navigate(`/infoproduct/${e.id}`)}>
                        <RemoveRedEyeIcon />
                      </button>
                    </div>
                  </div>

                  <p className="mt-[10px]">{e.productName}</p>

                  <button
                    onClick={(event) => {
                      event.stopPropagation();
                      AddCard(e.id);
                    }}
                    className="absolute top-[240px]  w-[100%] opacity-0 group-hover:opacity-100 bg-black text-white px-4 py-2 rounded-[4px] "
                  >
                    {t("zagalovok.Add")}
                  </button>

                  <div className="flex gap-2 my-[5px]">
                    <p className="text-[#DB4444]">${e.price}</p>
                    <p className="text-gray-500 line-through">
                      ${e.discountPrice}
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <Stack>
                      <Rating
                        name="half-rating-read"
                        defaultValue={2.5}
                        precision={0.5}
                        readOnly
                      />
                    </Stack>
                    <p>({e.quantity})</p>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        <div className="flex justify-center md:block">
          <Button
            onClick={() => navigate(`/filteredComponent`)}
            sx={{
              backgroundColor: "#DB4444",
              color: "white",
              padding: "10px 20px",
              marginLeft: "40%",
              marginTop: "20px",
            }}
          >
            {t("zagalovok.View")}
          </Button>
        </div>
      </div>
    </>
  );
};

export default ProductCard1;