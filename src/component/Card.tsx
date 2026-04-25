import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CloseIcon from "@mui/icons-material/Close";
import { useCard } from "@/store/Card";

const CartPage = () => {
  const navigate = useNavigate();

  const { dataC, GetCard, DeleteCard, IncreaseCard,ReduceCard  } = useCard();

  useEffect(() => {
    GetCard();
  }, []);
console.log(dataC,"j")
  return (
    <div className="px-4 md:px-[135px] py-[80px]">
      <p className="mb-10">
        <span className="text-gray-400">Home /</span> Cart
      </p>

      <div className="flex flex-col gap-8">
        <div className="grid grid-cols-4 p-5 shadow-sm rounded-md font-medium text-gray-700">
          <p>Product</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Subtotal</p>
        </div>

        {dataC?.[0]?.productsInCart?.map((item: any) => (
          <div  className="grid grid-cols-4 items-center p-5 shadow-md rounded-md relative group">
            <div className="flex items-center gap-4 relative">
              <button
                onClick={() => DeleteCard(item.id)}
                className="absolute -top-2 -left-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100"
              >
                <CloseIcon sx={{ fontSize: 14 }} />
              </button>

              <img
                src={import.meta.env.VITE_API_IMAGES + "/" + item.product.image}
                className="w-12 h-12 object-contain"
              />
              <p>{item.product.productName}</p>
            </div>

            <p>${item.product.price}</p>

            <div className="border w-16 h-10 flex flex-col items-center justify-center relative">
              <span>{item.quantity}</span>
              <div className="absolute right-1 flex flex-col">
                <button onClick={()=>IncreaseCard(item.id)}>▲</button>
                <button onClick={()=>ReduceCard(item.id)}>▼</button>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <button onClick={() => DeleteCard(item.id)}>
                <CloseIcon />
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-start flex-col md:flex-row justify-between mt-10 gap-10">

  <div className="flex gap-4">
    <button className="border border-gray-400 px-8 py-3 rounded hover:bg-gray-100 transition">
      Return To Shop
    </button>

    <button className="border border-gray-400 px-8 py-3 rounded hover:bg-gray-100 transition">
      Update Cart
    </button>
  </div>

  <div className="border border-black p-6 w-full md:w-[400px] rounded-lg">

    <h2 className="text-xl font-bold mb-5">Cart Total</h2>

    <div className="flex justify-between mb-3 text-gray-700">
      <span>Subtotal:</span>
      <span>${dataC?.[0]?.totalPrice || 0}</span>
    </div>

    <div className="flex justify-between mb-3 text-gray-700">
      <span>Shipping:</span>
      <span>Free</span>
    </div>

    <div className="flex justify-between font-bold text-lg border-t pt-3 mt-3">
      <span>Total:</span>
      <span>${dataC?.[0]?.totalPrice || 0}</span>
    </div>

    <button onClick={()=>navigate("/checkout")} className="w-full bg-red-500 text-white py-4 mt-6 rounded hover:bg-red-600 transition">
      Proceed to checkout
    </button>

  </div>
</div>
    </div>
  );
};

export default CartPage;