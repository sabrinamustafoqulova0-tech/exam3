import React from "react";
import { useTranslation } from "react-i18next";

import img1 from "../images/Services.png";
import img2 from "../images/Services (1).png";
import img3 from "../images/Services (2).png";

import ProductCard1 from "./ProductCard1";
import Categories from "./Categories";
import ProductCard2 from "./ProductCard2";
import ProductCard3 from "./ProductCard3";
import Start from "./Start";
import Music from "./Music";

const Home = () => {
  const { t } = useTranslation();

  return (
    <>
      <Start />

      <ProductCard1 />
      <Categories />
      <ProductCard2 />

      <Music />
      <ProductCard3 />

      <div className="px-[20px] md:px-[135px]">
        <div className="flex items-center gap-[10px]">
          <div className="bg-[#DB4444] w-[20px] h-[40px] rounded-[4px]" />
          <p className="text-[#DB4444] font-bold">
            {t("home.products")}
          </p>
        </div>

        <h1 className="text-[24px] md:text-[36px] font-bold">
          {t("home.newArrival")}
        </h1>

        <div className="flex flex-col md:flex-row justify-between my-[50px] gap-[20px] md:gap-0">

          <div className="bgimg dark:shadow-2xl dark:shadow-amber-50 h-[300px] md:h-[600px] bg-[#0D0D0D] w-full md:w-[570px] text-white px-[20px] md:px-[32px] pt-[180px] md:pt-[450px]">
            <h1 className="font-bold text-xl md:text-2xl">PlayStation 5</h1>
            <p>{t("home.ps5")}</p>
            <p className="underline">{t("home.shopNow")}</p>
          </div>

          <div className="flex flex-col gap-[20px]">

            <div className="bgimg2 dark:shadow-2xl dark:shadow-amber-50 h-[200px] md:h-[286px] bg-[#0D0D0D] w-full md:w-[620px] pt-[100px] md:pt-[150px] text-white pl-[20px]">
              <h1 className="font-bold text-xl md:text-2xl">
                {t("home.women")}
              </h1>
              <p>{t("home.collection")}</p>
              <p className="underline">{t("home.shopNow")}</p>
            </div>

            <div className="flex flex-col md:flex-row gap-[20px] md:mt-[10px]">

              <div className="bgimg3 dark:shadow-2xl dark:shadow-amber-50 h-[200px] md:h-[286px] p-[20px] bg-[#0D0D0D] w-full md:w-[300px] pt-[100px] md:pt-[150px] text-white">
                <h1 className="font-bold text-xl md:text-2xl">
                  {t("home.speakers")}
                </h1>
                <p>{t("home.collection")}</p>
                <p className="underline">{t("home.shopNow")}</p>
              </div>

              <div className="bgimg4 dark:shadow-2xl dark:shadow-amber-50 h-[200px] md:h-[286px] p-[20px] bg-[#0D0D0D] w-full md:w-[300px] pt-[100px] md:pt-[150px] text-white">
                <h1 className="font-bold text-xl md:text-2xl">
                  {t("home.perfume")}
                </h1>
                <p>{t("home.collection")}</p>
                <p className="underline">{t("home.shopNow")}</p>
              </div>

            </div>
          </div>
        </div>
      </div>

      <div className="flex  flex-col md:flex-row justify-between items-center text-center px-[20px] md:px-[248px] py-[50px] gap-[30px]">

        <div className="dark:shadow dark:shadow-amber-50">
          <img className="m-auto my-[50px]" src={img1} />
          <p className="font-bold">{t("home.delivery")}</p>
          <p>{t("home.deliveryDesc")}</p>
        </div>

        <div className="dark:shadow dark:shadow-amber-50">
          <img className="m-auto my-[50px]" src={img2} />
          <p className="font-bold">{t("home.support")}</p>
          <p>{t("home.supportDesc")}</p>
        </div>

        <div className="dark:shadow dark:shadow-amber-50">
          <img className="m-auto my-[50px]" src={img3} />
          <p className="font-bold">{t("home.money")}</p>
          <p>{t("home.moneyDesc")}</p>
        </div>

      </div>
    </>
  );
};

export default Home;