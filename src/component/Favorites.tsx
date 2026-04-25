import { useEffect, useState } from "react";
import { useProduct1, type IProducts } from "@/store/Product1Zustand";
import Stack from "@mui/material/Stack";
import Rating from "@mui/material/Rating";
import Button from "@mui/material/Button";
import DeleteIcon from "@mui/icons-material/Delete";



import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useNavigate } from "react-router-dom";
import { useCard } from "@/store/Card";
import { useTranslation } from "react-i18next";

export default function FavoritesPage() {
  
    const { t } = useTranslation();
  const navigate=useNavigate()
  
  const { data1, GetProduct1 } = useProduct1();
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    GetProduct1();

    const fav = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(fav);
  }, []);

  const favoriteProducts = data1?.filter((item) => favorites.includes(item.id));

  const count = favorites.length;

  const toggleDelete = (id: number) => {
    setFavorites((prev) => {
      const isExist = prev.includes(id);

      const updated = isExist
        ? prev.filter((item) => item != id)
        : [...prev, id];

      localStorage.setItem("favorites", JSON.stringify(updated));
      return updated;
    });
  };
  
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

       const { AddCard } = useCard();

  return (
    <div className="md:mx-[135px]">
      <div className="flex justify-between mt-[40px] items-center">
        <p>Wishlist ({count})</p>
        <div className="p-[10px] w-[233px] border-2 text-center">
          Move All To Bag
        </div>
      </div>
      {favoriteProducts?.length == 0 && <p>No favorites</p>}
      <div className="flex  gap-10 my-[40px]">
        {favoriteProducts?.map((e: IProducts) => {
          return (
            <div onClick={() => navigate(`/infoproduct/${e.id}`)} className=" w-[300px] ">
              <div className=" h-[280px] rounded-[10px] bg-[#F5F5F5] pt-[5px] rounded-[2px]">
                <div className="flex md:justify-end  gap-3 items-start mx-[10px] mt-[10px]">

                <img
                  className="mt-[20px] w-[190px] mb-[20px] h-[190px]"
                  src={import.meta.env.VITE_API_IMAGES + "/" + e.image}
                  alt=""
                />

                  <button  onClick={(event) => {event.stopPropagation(),toggleDelete(e.id)}}>
                    <DeleteIcon
                    />
                  </button>
                </div>
                
              <button  onClick={(event) => {
                  event.stopPropagation();
                  AddCard(e.id);
                }} className="  w-[100%]  bg-black text-white px-4 py-2 rounded-[4px] ">
                {t("zagalovok.Add")}
              </button>
              </div>

              

              <div className="flex gap-2 my-[5px]">
                <p className="text-[#DB4444]">${e.price}</p>
                <p className="text-gray-500 line-through">${e.discountPrice}</p>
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
          );
        })}
      </div>
<div className=" flex gap-[16px] flex-wrap justify-center md:my-[100px]">
        {data1?.slice(1, 5).map((e: IProducts) => {
          return (
            <div
              onClick={() => navigate(`/infoproduct/${e.id}`)}
              className=" w-[300px] relative group"
            >
              <div className="flex md:justify-end gap-3 items-start h-[280px] rounded-[10px] bg-[#F5F5F5] p-[10px]">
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
}
