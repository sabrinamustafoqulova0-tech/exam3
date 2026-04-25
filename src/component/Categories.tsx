import React, { useEffect, useRef } from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Button from "@mui/material/Button";

import { Swiper, SwiperSlide } from "swiper/react";

import { FreeMode, Pagination } from "swiper/modules";
import { useProduct2, type Data2Store, type IProducts2 } from "@/store/CatigoriesZustand";
import { useNavigate } from "react-router-dom";
import { t } from "i18next";
const Categories = () => {
  const swiperRef = useRef<any>(null);
  const { data2, GetCategoty2 } = useProduct2((state) => state);

  useEffect(() => {
    GetCategoty2();
  }, []);

  const navigate=useNavigate()

  return (
    <>
      <div className="px-4 md:px-[135px] my-[50px]">
        <div className="flex items-center gap-[10px]">
          <div className="bg-[#DB4444] w-[20px] h-[40px] rounded-[4px]" />
          <p className="text-[#DB4444] font-bold">{t("zagalovok.Categories")}</p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 ">
          <h1 className="text-[24px] md:text-[36px] font-bold">
            {t("zagalovok.Browse")}
          </h1>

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
          slidesPerView={6}
          spaceBetween={30}
          freeMode={true}
          pagination={{ clickable: true }}
          modules={[FreeMode, Pagination]}
          className="my-[50px]"
        >
          {data2?.map((e: Data2Store) => {
            return (
            <SwiperSlide
              onClick={() => navigate(`/filteredComponent/${e.id}`)}>
              <div className={`w-[180px] h-[150px] dark:bg-[#212121]  p-[24px] border text-center hover:bg-red-500 dark:hover:bg-[#671818]`}>
                <img className="m-auto" src={import.meta.env.VITE_API_IMAGES+"/"+e.categoryImage} alt="" />
               <p className="mt-[10px]">{e.categoryName}</p>
              </div>
            </SwiperSlide>)
          })}
        </Swiper>
      </div>
    </>
  );
};
export default Categories;
