import React, { useEffect, useState } from "react";
import { useCard } from "@/store/Card";

const CheckoutPage = () => {
  const { dataC, GetCard } = useCard();

  const [isOpen, setIsOpen] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    address: "",
    phone: "",
    email: "",
  });

  useEffect(() => {
    GetCard();
  }, []);

  return (
    <div className="px-4 md:px-[135px] py-[60px]">
      <h1 className="text-3xl font-bold mb-10">Checkout</h1>

      <div className="flex flex-col md:flex-row justify-between items-start gap-6">

        <div className="flex flex-col gap-4 w-full md:w-[40%] shadow-2xl p-[20px]">

          <input
            className="border p-3 rounded"
            placeholder="First Name*"
            onChange={(e) =>
              setForm({ ...form, firstName: e.target.value })
            }
          />

          <input
            className="border p-3 rounded"
            placeholder="Last Name*"
            onChange={(e) =>
              setForm({ ...form, lastName: e.target.value })
            }
          />

          <input
            className="border p-3 rounded"
            placeholder="Street Address*"
            onChange={(e) =>
              setForm({ ...form, address: e.target.value })
            }
          />

          <input
            className="border p-3 rounded"
            placeholder="Phone Number*"
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value })
            }
          />

          <input
            className="border p-3 rounded"
            placeholder="Email Address*"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />
        </div>

        <div className="w-full md:w-[40%]">

          <div className="mb-[20px]">
            <div className="flex flex-col gap-4">
              {dataC?.[0]?.productsInCart?.map((item: any) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between border-b pb-4"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={
                        import.meta.env.VITE_API_IMAGES +
                        "/" +
                        item.product.image
                      }
                      className="w-12 h-12 object-contain"
                    />

                    <div>
                      <p className="font-medium">
                        {item.product.productName}
                      </p>
                      <p className="text-sm text-gray-500">
                        Qty: {item.quantity}
                      </p>
                    </div>
                  </div>

                  <p className="font-bold">
                    ${item?.product?.price}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-3">
              <span>Subtotal</span>
              <span>${dataC?.[0]?.totalPrice || 0}</span>
            </div>

            <div className="flex justify-between mb-3">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <div className="flex justify-between font-bold text-lg border-t pt-3 mt-3">
              <span>Total</span>
              <span>${dataC?.[0]?.totalPrice || 0}</span>
            </div>

            <button
              onClick={() => setIsOpen(true)}
              className="w-full bg-red-500 text-white py-4 mt-6 rounded hover:bg-red-600 transition"
            >
              Place Order
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded w-[90%] md:w-[500px] max-h-[90vh] overflow-auto">

            <h2 className="text-xl font-bold mb-4">Order Info</h2>

            <div className="mb-4 text-sm">
              <p><b>Name:</b> {form.firstName} {form.lastName}</p>
              <p><b>Phone:</b> {form.phone}</p>
              <p><b>Email:</b> {form.email}</p>
              <p><b>Address:</b> {form.address}</p>
            </div>

            <div className="border-t pt-3 text-sm">
              {dataC?.[0]?.productsInCart?.map((item: any) => (
                <div key={item.id} className="flex justify-between mb-2">
                  <span>
                    {item.product.productName} × {item.quantity}
                  </span>
                  <span>${item?.product?.price}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 font-bold">
              Total: ${dataC?.[0]?.totalPrice || 0}
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="mt-5 w-full bg-red-500 text-white py-2 rounded"
            >
              Close
            </button>

          </div>
        </div>
      )}
    </div>
  );
};

export default CheckoutPage;