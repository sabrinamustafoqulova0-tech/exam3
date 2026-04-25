import React, { useEffect, useState } from "react";

import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { useNavigate, useParams } from "react-router-dom";

import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";

import Accordion from "@mui/material/Accordion";
import AccordionActions from "@mui/material/AccordionActions";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Button from "@mui/material/Button";
import { useProduct2 } from "@/store/CatigoriesZustand";
import { useBrand } from "@/store/Brands";

import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import TextField from "@mui/material/TextField";
import Rating from "@mui/material/Rating";

import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import FavoriteIcon from "@mui/icons-material/Favorite";
import Stack from "@mui/material/Stack";

import { useProduct1, type IProducts } from "@/store/Product1Zustand";

function valuetext(value) {
  return `${value}°C`;
}

const FilteredComponent = () => {
  const navigate = useNavigate();
  const [age, setAge] = useState("");
  const { id } = useParams();

  const handleChange = (event) => {
    setAge(event.target.value);
  };

  const [value, setValue] = useState([20, 37]);

  const handleChanges = (event, newValue) => {
    setValue(newValue);
  };

  const { data2, GetCategoty2 } = useProduct2();
  const { dataB, GetProduct2 } = useBrand();
  const { data1, GetProduct1 } = useProduct1();

  const [favorites, setFavorites] = useState<number[]>(() => {
    return JSON.parse(localStorage.getItem("favorites") || "[]");
  });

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

  useEffect(() => {
    GetProduct2();
    GetCategoty2();
    GetProduct1();
  }, []);

  const filteredProducts = id
    ? data1?.filter((product) => product.categoryId === Number(id))
    : data1;

  return (
    <>
      <div className="flex items-center my-[30px] px-[135px] justify-between ">
        <p>
          <span className="text-gray-500">Home / </span>Explore Our Products
        </p>

        <FormControl sx={{ width: "300px" }}>
          <InputLabel id="demo-simple-select-autowidth-label">Page</InputLabel>
          <Select
            labelId="demo-simple-select-autowidth-label"
            id="demo-simple-select-autowidth"
            value={age}
            onChange={handleChange}
            autoWidth
            label="Age"
          >
            <MenuItem>None</MenuItem>
            <MenuItem>Twenty</MenuItem>
            <MenuItem>Twenty one</MenuItem>
            <MenuItem>Twenty one and a half</MenuItem>
          </Select>
        </FormControl>
      </div>

      <div className="flex justify-between mx-[135px] my-[100px]">
        <div className="w-[240px]">
          <Accordion>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1-content"
              id="panel1-header"
            >
              <Typography
                sx={{ fontWeight: "bold", fontSize: "18px" }}
                component="span"
              >
                Category
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <div className=" flex flex-col gap-2">
                <p className="cursor-pointer" onClick={() => navigate(`/filteredComponent`)} className="text-red-600 font-bold">All Category</p>
                {data2?.map((e) => {
                  return (
                    <p
                      key={e.id}
                      onClick={() => navigate(`/filteredComponent/${e.id}`)}
                      className={`cursor-pointer ${
                        Number(id) == e.id ? "text-red-500 font-bold" : ""
                      }`}
                    >
                      {e.categoryName}
                    </p>
                  );
                })}
              </div>
            </AccordionDetails>
          </Accordion>
          <Accordion>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel2-content"
              id="panel2-header"
            >
              <Typography
                sx={{ fontWeight: "bold", fontSize: "18px" }}
                component="span"
              >
                Brands
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <FormGroup>
                {dataB?.map((b) => {
                  return (
                    <FormControlLabel
                      control={<Checkbox />}
                      label={b.brandName}
                    />
                  );
                })}
              </FormGroup>
            </AccordionDetails>
          </Accordion>
          <Accordion defaultExpanded>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel3-content"
              id="panel3-header"
            >
              <Typography
                sx={{ fontWeight: "bold", fontSize: "18px" }}
                component="span"
              >
                Features
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <FormGroup>
                <FormControlLabel
                  control={<Checkbox defaultChecked />}
                  label="Metallic"
                />
                <FormControlLabel
                  control={<Checkbox />}
                  label="Plastic cover"
                />
                <FormControlLabel control={<Checkbox />} label="8GB Ram" />
                <FormControlLabel control={<Checkbox />} label="Super power" />
                <FormControlLabel control={<Checkbox />} label="Large Memory" />
              </FormGroup>
            </AccordionDetails>
          </Accordion>

          <Accordion
            sx={{ paddingLeft: "20px", paddingRight: "20px" }}
            defaultExpanded
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel3-content"
              id="panel3-header"
            >
              <Typography
                sx={{ fontWeight: "bold", fontSize: "18px" }}
                component="span"
              >
                Price range
              </Typography>
            </AccordionSummary>
            <Box>
              <Slider
                getAriaLabel={() => "Temperature range"}
                value={value}
                onChange={handleChanges}
                valueLabelDisplay="auto"
                getAriaValueText={valuetext}
              />
            </Box>

            <div className="flex justify-between">
              <TextField
                sx={{ width: "95px" }}
                id="outlined-basic"
                label="Min"
                variant="outlined"
              />
              <TextField
                sx={{ width: "95px" }}
                id="outlined-basic"
                label="Max"
                variant="outlined"
              />
            </div>
            <Button
              sx={{ width: "100%", marginTop: "10px", marginBottom: "10px" }}
              variant="outlined"
            >
              Primary
            </Button>
          </Accordion>

          <Accordion defaultExpanded>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel3-content"
              id="panel3-header"
            >
              <Typography
                sx={{ fontWeight: "bold", fontSize: "18px" }}
                component="span"
              >
                Features
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <FormGroup>
                <FormControlLabel
                  control={<Checkbox defaultChecked />}
                  label="Metallic"
                />
                <FormControlLabel
                  control={<Checkbox />}
                  label="Plastic cover"
                />
                <FormControlLabel control={<Checkbox />} label="8GB Ram" />
                <FormControlLabel control={<Checkbox />} label="Super power" />
                <FormControlLabel control={<Checkbox />} label="Large Memory" />
              </FormGroup>
            </AccordionDetails>
          </Accordion>

          <Accordion defaultExpanded>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel3-content"
              id="panel3-header"
            >
              <Typography
                sx={{ fontWeight: "bold", fontSize: "18px" }}
                component="span"
              >
                Features
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <FormGroup>
                <FormControlLabel
                  control={<Checkbox defaultChecked />}
                  label="Metallic"
                />
                <FormControlLabel
                  control={<Checkbox />}
                  label={
                    <Rating
                      name="half-rating"
                      defaultValue={2.5}
                      precision={0.5}
                    />
                  }
                />
                <FormControlLabel
                  control={<Checkbox />}
                  label={
                    <Rating
                      name="half-rating"
                      defaultValue={2.5}
                      precision={0.5}
                    />
                  }
                />
                <FormControlLabel
                  control={<Checkbox />}
                  label={
                    <Rating
                      name="half-rating"
                      defaultValue={2.5}
                      precision={0.5}
                    />
                  }
                />
                <FormControlLabel
                  control={<Checkbox />}
                  label={
                    <Rating
                      name="half-rating"
                      defaultValue={2.5}
                      precision={0.5}
                    />
                  }
                />
                <FormControlLabel
                  control={<Checkbox />}
                  label={
                    <Rating
                      name="half-rating"
                      defaultValue={2.5}
                      precision={0.5}
                    />
                  }
                />
              </FormGroup>
            </AccordionDetails>
          </Accordion>
        </div>

        <div className=" flex w-[940px] flex-wrap justify-between ">
          {filteredProducts?.map((e: IProducts) => {
            return (
              <div
                onClick={() => navigate(`/infoproduct/${e.id}`)}
                className=" w-[300px] relative group"
              >
                <div className="flex md:justify-end  gap-3 items-start h-[280px] rounded-[10px] bg-[#F5F5F5] p-[10px] rounded-[2px]">
                  <img
                    className="mt-[20px] w-[190px]"
                    src={import.meta.env.VITE_API_IMAGES + "/" + e.image}
                    alt=""
                  />

                  <div className="flex flex-col">
                    <button onClick={() => toggleFavorite(e.id)}>
                      <FavoriteIcon
                        sx={{
                          color: favorites.includes(e.id) ? "red" : "gray",
                        }}
                      />
                    </button>
                    <button>
                      <RemoveRedEyeIcon />
                    </button>
                  </div>
                </div>

                <p className="my-[10px]">{e.productName}</p>
                <button className="absolute top-[240px]  w-[100%] opacity-0 group-hover:opacity-100 bg-black text-white px-4 py-2 rounded-[4px] ">
                  Add To Cart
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
    </>
  );
};

export default FilteredComponent;
