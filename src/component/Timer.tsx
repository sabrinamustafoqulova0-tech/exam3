import { t } from "i18next";
import { useEffect, useState } from "react";


export default function Timer() {
   const [second, setSeconds] = useState(343196);

    useEffect(() => {
        const timer = setInterval(() => {
            setSeconds(prev => prev - 1);
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const days = Math.floor(second / (24 * 3600));
    const hours = Math.floor((second % (24 * 3600)) / 3600);
    const minutes = Math.floor((second % 3600) / 60);
    const seconds = second % 60;


  return (
    <>
      <div className="flex gap-[20px] ">
        <div>
          <p>{t("music.days")}</p> 
          <p className="font-bold text-3xl">{days.toString().padStart(2, "0")}   :</p>
        </div>
        <div>
          <p>{t("music.hours")}</p> 
          <p className="font-bold text-3xl"> {hours.toString().padStart(2, "0")}   :</p>
        </div>
        <div>
          <p>{t("music.minutes")}</p>
          <p className="font-bold text-3xl"> {minutes.toString().padStart(2, "0")}   :</p>
        </div>
        <div>
          <p>{t("music.seconds")}</p>
          <p className="font-bold text-3xl">{seconds.toString().padStart(2, "0")} </p>
        </div>
      </div>
    </>
  );
}
