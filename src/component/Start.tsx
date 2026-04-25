import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import apple from "../images/1200px-Apple_gray_logo 1.png";
import ayfon from "../images/hero_endframe__cvklg0xk3w6e_large 2.png";
import video from "../images/Frame 883.png";
import { useProduct2 } from "@/store/CatigoriesZustand";
import { useNavigate } from "react-router-dom";

const Start = () => {
  const { t } = useTranslation();
  const { data2, GetCategoty2 } = useProduct2();
  const navigate = useNavigate();

  useEffect(() => {
    GetCategoty2();
  }, []);

  return (
    <div className="flex flex-col md:flex-row md:px-[100px] my-[50px] justify-between items-start gap-6">
      
      <div className="flex text-[20px] flex-col gap-4 items-start">
        {data2.map((e) => (
          <button key={e.id} onClick={() => navigate(`/filteredComponent/${e.id}`)}>
            {e.categoryName}
          </button>
        ))}
      </div>

      <div className="bg-black md:h-[400px] items-center py-[20px] w-full md:w-[950px] text-white flex flex-col md:flex-row md:pl-[40px] justify-between rounded-md">

        <div>
          <div className="flex gap-[30px] items-center">
            <img  src={apple} />
            <p>{t("start.iphone")}</p>
          </div>

          <h1 className="text-[28px] md:text-[60px] w-[400px] font-bold">
            {t("start.discount")}
          </h1>

          <div className="flex items-center gap-[10px]">
            <p className="underline">{t("start.shopNow")}</p>
            <ArrowForwardIcon />
          </div>
        </div>

        <img  src={ayfon}  />
      </div>
    </div>
  );
};

export default Start;