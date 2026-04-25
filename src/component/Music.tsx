import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import kalonka from "../images/Frame 694.png";
import Button from "@mui/material/Button";

const Music = () => {
  const { t } = useTranslation();

  const [second, setSeconds] = useState(343196);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const days = Math.floor(second / (24 * 3600));
  const hours = Math.floor((second % (24 * 3600)) / 3600);
  const minutes = Math.floor((second % 3600) / 60);
  const seconds = second % 60;

  return (
    <div className="my-[50px] dark:shadow-2xl dark:shadow-amber-50 flex flex-col md:flex-row items-center mx-[20px] md:mx-[135px] p-[20px] bg-black text-white justify-between gap-[30px]">

      <div>
        <p className="text-[#00FF66]">{t("music.categories")}</p>

        <h1 className="text-[28px] md:text-[48px]">{t("music.title1")}</h1>
        <h1 className="text-[28px] md:text-[48px]">{t("music.title2")}</h1>

        <div className="flex gap-[20px] my-[30px]">
          <div className="bg-white w-[80px] h-[80px] text-black rounded-full pt-3 text-center">
            <p>{hours}</p>
            <p>{t("music.hours")}</p>
          </div>

          <div className="bg-white w-[80px] h-[80px] text-black rounded-full pt-3 text-center">
            <p>{days}</p>
            <p>{t("music.days")}</p>
          </div>

          <div className="bg-white w-[80px] h-[80px] text-black rounded-full pt-3 text-center">
            <p>{minutes}</p>
            <p>{t("music.minutes")}</p>
          </div>

          <div className="bg-white w-[80px] h-[80px] text-black rounded-full pt-3 text-center">
            <p>{seconds}</p>
            <p>{t("music.seconds")}</p>
          </div>
        </div>

        <Button sx={{ backgroundColor: "#00FF66", color: "black" }}>
          {t("music.buyNow")}
        </Button>
      </div>

      <img src={kalonka} />
    </div>
  );
};

export default Music;