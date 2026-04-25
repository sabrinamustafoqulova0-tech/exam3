import React, { useEffect, useState } from "react";
import { ErrorBoundary } from "react-error-boundary";

import Button from "@mui/material/Button";
import { Link, Outlet, useNavigate } from "react-router-dom";
import logo from "../images/Group 1116606595.png";
import logos from "../images/Frame 741.png";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { User, Sun, Moon, Send } from "lucide-react";

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

import { useTranslation } from "react-i18next";
import { useThemeContext } from "@/context/ThemeContext";
import MenuItem from "@mui/material/MenuItem";
import Menu from "@mui/material/Menu";

import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import { getDecodedToken } from "@/utils/token";
import { ErrorRedirect } from "@/component/ErrorBoundary";

import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useCard } from "@/store/Card";

const Layout = () => {
  const { t, i18n } = useTranslation(); 

  const navigate = useNavigate();
  const [favorites, setFavorites] = useState<number[]>([]);

  const { dataC, GetCard } = useCard();

  useEffect(() => {
    GetCard();

    const data = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(data);
  }, []);

  const count = favorites.length;
  const { theme, toggleTheme } = useThemeContext();

  const Logout = () => {
    localStorage.removeItem("store_token");
  };

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: any) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <nav className="flex flex-col md:flex-row p-2 border-b-2 border-b-gray-200 dark:border-b-gray-800 items-center justify-between px-4 md:px-[100px] gap-4 md:gap-0">
        <img className="md:block hidden" src={logo} alt="" />

        <div className="flex flex-wrap items-center gap-4 md:gap-[40px] justify-center md:justify-start">
          <Link to={"/"}>{t("nav.home")}</Link>
          <Link to={"/contact"}>{t("nav.contact")}</Link>
          <Link to={"/about"}>{t("nav.about")}</Link>
          <Link to={"/register"}>{t("nav.signIn")}</Link>
        </div>

        <div className="flex flex-wrap items-center gap-3 md:gap-[20px] w-full md:w-auto justify-center md:justify-end">
          <input
            className="w-full md:w-auto px-2 py-1 bg-gray-200 dark:bg-gray-800 rounded-[5px]"
            placeholder={t("nav.search")}
            type="search"
          />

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

          <button onClick={toggleTheme} className="p-2 border rounded-md">
            {theme == "light" ? <Sun /> : <Moon />}
          </button>

          <Link to="/favorites" className="relative">
            <FavoriteBorderIcon />

            {count > 0 && (
              <span className="absolute top-[-5px] right-[-8px] bg-red-500 text-white text-xs rounded-full px-1.5">
                {count}
              </span>
            )}
          </Link>

          <div
            className="cursor-pointer hover:scale-110 transition-transform"
            onClick={() => navigate("/cart")}
          >
            <Link to="/cart" className="relative">
              <ShoppingCartIcon />

              {dataC?.[0]?.totalProducts > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1.5">
                  {dataC?.[0]?.totalProducts}
                </span>
              )}
            </Link>
          </div>

          <div>
            <Button
              sx={{ color: "black" }}
              onClick={handleClick}
            >
              <User />
            </Button>

            <Menu
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
            >
              <MenuItem
                onClick={() => {
                  handleClose();
                  const user = getDecodedToken();
                  if (user && user.sid) {
                    navigate(`/account/${user.sid}`);
                  } else {
                    navigate("/login");
                  }
                }}
              >
                <User /> {t("menu.account")}
              </MenuItem>

              <MenuItem onClick={handleClose}>
                <Inventory2OutlinedIcon /> {t("menu.orders")}
              </MenuItem>

              <MenuItem
                onClick={() => {
                  navigate("/favorites");
                  handleClose();
                  Logout();
                }}
              >
                <FavoriteBorderIcon /> {t("menu.wishlist")}
              </MenuItem>

              <MenuItem
                onClick={() => {
                  navigate("/login");
                  handleClose();
                  Logout();
                }}
              >
                <LogoutOutlinedIcon /> {t("menu.logout")}
              </MenuItem>
            </Menu>
          </div>
        </div>
      </nav>

      <ErrorBoundary FallbackComponent={ErrorRedirect}>
        <Outlet />
      </ErrorBoundary>

      <footer className="bg-black p-[30px] md:p-[50px] text-white flex flex-wrap md:justify-between px-4 md:px-[100px] gap-8 md:gap-0">
        <div className="flex flex-col gap-4 w-full md:w-auto">
          <h1 className="text-[20px] font-bold">Exclusive</h1>
          <p>{t("footer.subscribe")}</p>
          <p className="text-[14px]">{t("footer.discount")}</p>
          <button className="border-2 p-2 border-white flex justify-between">
            <input type="text" placeholder={t("footer.email")} />
            <Send className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col gap-4 w-full md:w-auto">
          <p className="text-[19px]">{t("footer.support")}</p>
          <p>exclusive@gmail.com</p>
          <p>+88015-88888-9999</p>
        </div>

        <div className="flex flex-col gap-4 w-full md:w-auto">
          <p className="text-[19px]">{t("footer.account")}</p>
          <p>{t("footer.myAccount")}</p>
          <p>{t("footer.cart")}</p>
          <p>{t("footer.wishlist")}</p>
          <p>{t("footer.shop")}</p>
        </div>

        <div className="flex flex-col gap-4 w-full md:w-auto">
          <p className="text-[19px]">{t("footer.quickLink")}</p>
          <p>{t("footer.privacy")}</p>
          <p>{t("footer.terms")}</p>
          <p>{t("footer.faq")}</p>
          <p>{t("footer.contact")}</p>
        </div>

        <div className="flex flex-col gap-4 w-full md:w-auto">
          <p className="text-[19px]">{t("footer.social")}</p>
          <img src={logos} alt="" />
        </div>
      </footer>
    </>
  );
};

export default Layout;