import React from "react";
import HomeSlider from "../../components/HomeSlider";
import CatSlider from "../../components/CatSlider";
import { FaShippingFast } from "react-icons/fa";
import AdsBannerSlider from "../../components/AdsBannerSlider";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import ProductSlider from "../../components/ProductSlider";
import Advertising from "../../components/Advertising";
import Adverrightside from "../../components/Adverrightside";
import Blogs from "../../components/Blogs";
import Footer from "../../components/Footer";
const Home = () => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  return (
    <>
      <HomeSlider />
      <CatSlider />

      <section className="bg-white py-8 mt-8">
        <div className="container">
          <div className="flex items-center justify-between">
            <div className="leftsec">
              <h2 className="text-[20px]">Popular Products</h2>
              <p className="text-[14px]">
                Do not miss the current offers until the end of March.
              </p>
            </div>
            <div className="rightsec w-[60%]">
              <Tabs
                value={value}
                onChange={handleChange}
                variant="scrollable"
                scrollButtons
                allowScrollButtonsMobile
                aria-label="scrollable force tabs example"
              >
                <Tab label="FASHION" />
                <Tab label="ELECTRONICS" />
                <Tab label="BAGS" />
                <Tab label="FOOTWEAR" />
                <Tab label="GROCERIES" />
                <Tab label="BEAUTY" />
                <Tab label="WELLNESS" />
                <Tab label="JEWELLERY" />
                <Tab label="NEW_PANEL" />
                <Tab label="MANS WEAR" />
                <Tab label="GIRLS WEAR" />
                <Tab label="Item Five" />
                <Tab label="Item Six" />
                <Tab label="Item Seven" />
              </Tabs>
            </div>
          </div>
          <ProductSlider />
        </div>
      </section>

      <section className="py-5  bg-white">
        <div className="container">
          <div className="freeshipping w-[80%] m-auto p-3 border-2 border-[red] flex items-center justify-between rounded-md mb-7">
            <div className="col1 flex items-center gap-4">
              <FaShippingFast className="text-[50px]" />
              <span className="text-[20px] font-semibold">FREE SHIPPING</span>
            </div>
            <div className="col2">
              <p className="mb-0 font-medium">
                Free Delivery Now On Your First Order and over $200
              </p>
            </div>
            <p className="font-bold text-[25px]">- Only $200*</p>
          </div>
          <AdsBannerSlider item={4} />
          <ProductSlider />
      <ProductSlider />
      <br />
      <div className="flex gap-20">
      <Advertising />
      <Adverrightside />
      </div>
      <ProductSlider />
      <AdsBannerSlider item={4} />
      <ProductSlider />
      <ProductSlider />
      <ProductSlider />
      <ProductSlider />
        </div>
        <div className="container">
              <Blogs />
        </div>
        <br />

      </section>

      <section>
        <Footer />
      </section>

    

    </>
  );
};

export default Home;
