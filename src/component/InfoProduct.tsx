import { useProduct1, type IProducts } from "@/store/Product1Zustand";
import React, { useEffect, useState } from "react";

import Stack from "@mui/material/Stack";
import Rating from "@mui/material/Rating";

import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useParams } from "react-router-dom";
import Button from "@mui/material/Button";
import { useCard } from "@/store/Card";

export const InfoProduct = () => {
  const { id } = useParams();

  const { data1, GetProduct1, dataI, GetProductInfo } = useProduct1();
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    GetProduct1();
    GetProductInfo(id);

    const fav = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(fav);
  }, []);

  const { AddCard } = useCard();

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
      <div className="mx-[135px] pt-[50px] gap-[50px]">
        <p className="text-gray-500">
          Account / Gaming /{" "}
          <span className="text-black">Havic HV G-92 Gamepad</span>
        </p>
        {
          <div className="flex gap-16 justify-center mt-[50px]">
            <div className="w-[400px]">
              {dataI?.images?.slice(0, 1).map((img) => {
                return (
                  <img
                    className="w-[100%]"
                    src={import.meta.env.VITE_API_IMAGES + "/" + img.images}
                    alt=""
                  />
                );
              })}
            </div>

            <div className="w-[400px]">
              <h1 className="text-2xl">{dataI?.productName}</h1>
              <div className="flex gap-3">
                <Stack>
                  <Rating
                    name="half-rating-read"
                    defaultValue={2.5}
                    precision={0.5}
                    readOnly
                  />
                </Stack>
                <p className="text-gray-400">(150 Reviews) | </p>
                <p
                  className={`${dataI?.hasDiscount ? "text-green-600" : "text-red-600"} font-bold`}
                >
                  {dataI?.hasDiscount ? "In Stock" : "Not Stock"}
                </p>
              </div>
              <h1 className="text-[24px] font-bold">${dataI?.price}.00</h1>
              <p className="text-[#00000099] border-b-4 pb-[20px]">
                PlayStation 5 Controller Skin High quality vinyl with air
                channel adhesive for easy bubble free install & mess free
                removal Pressure sensitive.
              </p>
              <p>Colours: {dataI.color}</p>
              <div className="flex gap-3">
                <Button
                  onClick={() => {
                    AddCard(dataI?.id);
                  }}
                  sx={{ backgroundColor: "red" }}
                  variant="contained"
                >
                  Buy Now
                </Button>
                <button onClick={() => toggleFavorite(id)}>
                  <FavoriteIcon
                    sx={{ color: favorites.includes(id) ? "red" : "black" }}
                  />
                </button>
              </div>
            </div>
          </div>
        }
      </div>

      <div className=" flex md:mx-[135px] flex-wrap justify-between my-[100px] ">
        {data1?.slice(1, 5).map((e: IProducts) => {
          return (
            <div className=" w-[300px]">
              <div className=" h-[280px] rounded-[10px] bg-[#F5F5F5] pt-[5px] rounded-[2px]">
                <div className="flex md:justify-end  gap-3 items-start mx-[10px] mt-[10px]">
                  <img
                    className="mt-[20px] w-[190px] mb-[20px]"
                    src={import.meta.env.VITE_API_IMAGES + "/" + e.image}
                    alt=""
                  />

                  <div className="flex flex-col">
                    <button onClick={() => toggleFavorite(e.id)}>
                      <FavoriteIcon
                        sx={{
                          color: favorites.includes(e.id) ? "red" : "black",
                        }}
                      />
                    </button>

                    <button>
                      <RemoveRedEyeIcon />
                    </button>
                  </div>
                </div>

                <button className="  w-[100%]  bg-black text-white px-4 py-2 rounded-[4px] ">
                  Add To Cart
                </button>
              </div>

              <p className="my-[10px]">{e.productName}</p>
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
    </>
  );
};

export default InfoProduct;
