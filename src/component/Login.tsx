import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import { useLogin } from "../store/Login";


const Login = () => {
  const { GetLogin } = useLogin();
  const navigate = useNavigate();
  
  
  const formik = useFormik({
    initialValues: {
      userName: "",
      password: "",
    },
    onSubmit: (values, { resetForm }) => {
      const obj = {
        userName: values.userName,
        password: values.password,
      };
      const nav=async()=>{
       return await GetLogin(obj)
      }

      if(nav){
        navigate("/")
      }
      GetLogin(obj);
      resetForm();
    },
  });
  return (
    <>
      <div className="flex flex-col items-center justify-center mt-[100px] mb-[200px] bg-white dark:bg-black dark:text-white p-4">
        <div className="md:w-[350px]">
          <div>
            <h1 className="text-3xl font-bold ">Log in to Exclusive</h1>
            <p className=" my-[20px]">Enter your details below</p>
          </div>

          <form
            onSubmit={formik.handleSubmit}
            className="flex flex-col gap-[20px]"
          >
            <label className="px-1 text-gray-500 ">Email or phone number</label>
            <Input
              name="userName"
              type="text"
              value={formik.values.userName}
              onChange={formik.handleChange}
              className="border p-4 rounded-[5px] border-gray-300 border-2"
            />

            <div>
              <label className=" px-1  text-gray-500 ">Password</label>
              <Input
                name="password"
                type="text"
                value={formik.values.password}
                onChange={formik.handleChange}
                className="border p-4   rounded-[5px] border-gray-300 border-2"
              />
            </div>

            <Button
              type="button"
              onClick={() => navigate("/register")}
              className="text-center bg-[#fff0]"
            >
              <p className="text-[#EB5757]">Register</p>
            </Button>

            <Button
              type="submit"
              className=" bg-[#DB4444]  text-white p-[20px]"
            >
              Login In
            </Button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
