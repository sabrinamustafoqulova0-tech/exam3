import { useGetById } from "@/store/Account";
import { useFormik } from "formik";
import {  useEffect } from "react";
import { useParams } from "react-router-dom";


const Account = () => {
  const { dataId, GetById, EditById } = useGetById  ();
  const { id } = useParams();

  const formik = useFormik({
    enableReinitialize: true, 
    initialValues: {
      firstName: dataId?.firstName || "",
      lastName: dataId?.lastName || "",
      userName: dataId?.userName || "",
      email: dataId?.email || "",
      Image: dataId?.Image || null,
      dob: dataId?.dob || "",
      phoneNumber: dataId?.phoneNumber || "",
    },
    onSubmit: (values) => {
      const editedId = new FormData();
  
  editedId.append("FirstName", values.firstName);
  editedId.append("LastName", values.lastName);
  editedId.append("Email", values.email);
  editedId.append("PhoneNumber", values.phoneNumber);
  editedId.append("Dob", values.dob);

  
  if (values.Image) {
    editedId.append("Image", values.Image);
  }
  EditById(editedId)
  }
});

  useEffect(() => {
      if (id) {
        GetById(id);
      }
  }, [id]);
  

  return (
    <div className="md:mx-[135px]">
      <p className="my-[40px]">
        <span className="text-gray-400">Home / </span>My Account
      </p>

      <div className="flex justify-between mb-[400px]">
        <div>
          <p className="font-bold text-[18px]">Manage My Account</p>
          <div className="my-[10px] ml-[10px] flex flex-col gap-3">
            <p className="text-red-500">My Profile</p>
            <p className="text-gray-400">Address Book</p>
            <p className="text-gray-400">My Payment Options</p>
          </div>

          <p className="font-bold text-[18px]">My Orders</p>
          <div className="my-[10px] ml-[10px] flex flex-col gap-3">
            <p className="text-gray-400">My Returns</p>
            <p className="text-gray-400">My Cancellations</p>
          </div>

          <p className="font-bold text-[18px]">My WishList</p>
        </div>

        <div className="p-[40px] shadow-2xl w-[870px]">
          <p className="text-red-500 text-2xl font-bold">Profile</p>

          <form onSubmit={formik.handleSubmit}>
            <div className="flex flex-wrap justify-between mb-4">
              <input
                name="firstName"
                type="text"
                value={formik.values.firstName}
                onChange={formik.handleChange}
                className="w-[385px] border p-2 rounded-[5px] border-gray-300 border-2"
                placeholder="Name"
              />

              <input
                name="lastName"
                type="text"
                value={formik.values.lastName}
                onChange={formik.handleChange}
                className="w-[385px] border p-2 rounded-[5px] border-gray-300 border-2"
                placeholder="LastName"
              />
            </div>



            <div className="flex flex-wrap justify-between mb-4">
              <input
                name="email"
                type="text"
                value={formik.values.email}
                onChange={formik.handleChange}
                className="w-[385px] border p-2 rounded-[5px] border-gray-300 border-2"
                placeholder="Email adress"
              />
              <input
                name="userName"
                type="text"
                value={formik.values.userName}
                onChange={formik.handleChange}
                className="w-[385px] border p-2 rounded-[5px] border-gray-300 border-2"
                placeholder="Email adress"
              />

            </div>

            <p>Password Changes</p>
            
              <input
                name="phoneNumber"
                type="text"
                value={formik.values.phoneNumber}
                onChange={formik.handleChange}
                className="w-[100%] border p-2 rounded-[5px] my-[20px] border-gray-300 border-2"
                placeholder="phoneNumber"
              />
              

            <div className="flex flex-wrap justify-between mb-4">
              
              <input
                name="dob"
                type="text"
                value={formik.values.dob}
                onChange={formik.handleChange}
                className="w-[385px] border p-2 rounded-[5px] border-gray-300 border-2"
                placeholder="Dob"
              />

              <input
                name="Image"
                type="file"
                onChange={(event) => {
                formik.setFieldValue("Image", event.currentTarget.files[0]); }}
                className="w-[385px] border p-2 rounded-[5px] border-gray-300 border-2"
                placeholder="Confirm new passwod"
              />
            </div>
            <button
              type="submit"
              className="mt-4 bg-red-500 text-white px-4 ml-[90%] py-2 rounded "
            >
              Save Changes
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Account;