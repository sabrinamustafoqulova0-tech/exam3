import React from "react";
import { Link, Outlet } from "react-router-dom";
import logo from "../images/Group 1116606595.png";
import { Heart } from "lucide-react";
import { ShoppingCart } from "lucide-react";
import { User } from "lucide-react";
import { Sun } from "lucide-react";
import { Moon } from "lucide-react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

import { useTranslation } from "react-i18next";

const Layout = () => {
  const { i18n } = useTranslation();
  return (
    <>
      <nav className="flex p-2 border-b-2 border-b-gray-200 items-center justify-between px-[100px]">
        <img src={logo} alt="" />
        <div className="flex items-center gap-[40px]">
          <Link to={"/"}>Home</Link>
          <Link to={"/"}>Contact</Link>
          <Link to={"/"}>About</Link>
          <Link to={"/error"}>Error</Link>
          <Link to={"/login"}>Login</Link>
          <Link to={"/register"}>Sign in</Link>
        </div>

        <div className="flex items-center gap-[20px]">
          <input
            className="px-2 py-1 bg-gray-200 rounded-[5px]"
            placeholder="What are you looking for?"
            type="search"
          />
          {/* <Heart className="fill-red-500 text-red-500" /> */}
          <Select
            value={i18n.language}
            onValueChange={(value) => i18n.changeLanguage(value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="EN" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="en">EN</SelectItem>
              <SelectItem value="ru">RU</SelectItem>
              <SelectItem value="tj">TJ</SelectItem>
            </SelectContent>
          </Select>
          <Sun />
          <Moon />
          <Heart />
          <ShoppingCart />
          <User />
        </div>
      </nav>
      <div>
        <Outlet />
      </div>
      <footer></footer>
    </>
  );
};

export default Layout;
