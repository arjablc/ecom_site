import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import Slider from "react-slick";
import { getFoodItemByCategory } from "../../store/MenuItemSlice";
import "./MenuCategory.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
const MenuCategory = () => {
  const sliderRef = useRef(null);
  const dispatch = useDispatch();
  const settings = {
    speed: 1500,
    slidesToShow: 10,
    slidesToScroll: 1,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2000,
  };

  const data = useSelector((state) => state.menu.foodCategory);

  return (
    <div className="container">
      <h1>Explore our Menu</h1>
      <p className="exploreMenuText">
        Choose from a diverse menu featuring a delectable array of dishes. Our
        mission is to satisfy your cravings and elevate your dining experience.
      </p>
      <div className="exploreMenuList">
        <Slider ref={sliderRef} {...settings} className="slider">
          {data.map((item, index) => (
            <div className="exploreMenu" key={item.idCategory || index}>
              <img
                onClick={() =>
                  dispatch(getFoodItemByCategory(item?.strCategory))
                }
                src={item.strCategoryThumb}
                alt={item.strCategory}
              />
              <p className="menuItem">{item.strCategory}</p>
            </div>
          ))}
        </Slider>
      </div>
      <button
        className="chevronBtnLeft"
        onClick={() => sliderRef.current?.slickPrev()}
      >
        <IoIosArrowBack size={50} />
      </button>
      <button
        className="chevronBtnRight"
        onClick={() => sliderRef.current?.slickNext()}
      >
        <IoIosArrowForward size={50} />
      </button>
    </div>
  );
};

export default MenuCategory;
