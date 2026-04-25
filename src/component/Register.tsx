import { Button } from "@/components/ui/button";
import React from "react";
import google from "../images/Icon-Google.png";
import { useFormik } from "formik";
import { useRegister } from "@/store/Register";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const { GetRegister ,status} = useRegister();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      userName: "",
      phoneNumber: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    onSubmit: async (values, { resetForm }) => {
      const obj = {
        userName: values.userName,
        phoneNumber: values.phoneNumber,
        email: values.email,
        password: values.password,
        confirmPassword: values.confirmPassword,
      };
 await GetRegister(obj);
  
    console.log(status);
    
if(status){
    console.log(status);

  console.log("hi");
  
  navigate("/login");
  resetForm();
}
    },
  });
  return (
    <>
      <form onSubmit={formik.handleSubmit} className="md:w-[400px] m-auto mb-[150px] mt-[100px]  p-6 rounded-[20px] flex flex-col gap-4">
        <h1 className="text-3xl font-bold ">Create an account</h1>

        <p>Enter your details below</p>

        <input
          name="userName"
          type="text"
          value={formik.values.userName}
          onChange={formik.handleChange}
          className="border p-2 rounded-[5px] border-gray-300 border-2"
          placeholder="Name"
        />
        
        <input
          name="phoneNumber"
          type="text"
          value={formik.values.phoneNumber}
          onChange={formik.handleChange}
          className="border p-2 rounded-[5px] border-gray-300 border-2"
          placeholder="Phone number"
        />

        <input
          name="email"
          type="text"
          value={formik.values.email}
          onChange={formik.handleChange}
          className="border p-2 rounded-[5px] border-gray-300 border-2"
          placeholder="Email"
        />

        <input
          name="password"
          type="text"
          value={formik.values.password}
          onChange={formik.handleChange}
          className="border p-2 rounded-[5px] border-gray-300 border-2"
          placeholder="Password"
        />

        <input
          name="confirmPassword"
          type="text"
          value={formik.values.confirmPassword}
          onChange={formik.handleChange}
          className="border p-2 rounded-[5px] border-gray-300 border-2"
          placeholder="Password"
        />


        <Button type="submit" className=" bg-[#DB4444]  text-white p-[20px]">
          Create Account
        </Button>

        <button
          type="button"
          className="border-gray-300 border-2 flex items-center justify-center gap-2 p-2 rounded-[5px]"
        >
          <img src={google} alt="" className="w-5 h-5" />

          <span>Sign up with Google</span>
        </button>

        <p className="text-center">
          Already have account? <span className="underline ">Log in</span>
        </p>
      </form>
    </>
  );
};

export default Register;
