import React from "react";
import { BarLoader } from "react-spinners";
import { useDispatch, useSelector } from "react-redux";
import "./FoodDisplay.css";
import { useNavigate } from "react-router";
import { CiCirclePlus, CiCircleMinus } from "react-icons/ci";
import { toast } from "react-toastify";
import {
  addToCart,
  incrementQuantity,
  decrementQuantity,
} from "../../store/cartSlice";
import { openLoginModel } from "../../store/milaciousEvents";

const FoodDisplay = () => {
  const foodItemByCategory = [
    {
      strMeal: "Beef and Mustard Pie",
      strMealThumb:
        "https://www.themealdb.com/images/media/meals/sytuqu1511553755.jpg",
      idMeal: "52874",
    },
    {
      idMeal: "52885",
      strMeal: "Bubble & Squeak",
      strMealThumb:
        "https://www.themealdb.com/images/media/meals/xusqvw1511638311.jpg",
    },

    {
      idMeal: "52995",
      strMeal: "BBQ Pork Sloppy Joes",
      strMealThumb:
        "https://www.themealdb.com/images/media/meals/atd5sh1583188467.jpg",
    },

    {
      idMeal: "53018",
      strMeal: "Bigos (Hunters Stew)",
      strMealThumb:
        "https://www.themealdb.com/images/media/meals/md8w601593348504.jpg",
    },

    {
      idMeal: "53036",
      strMeal: "Boxty Breakfast",
      strMealThumb:
        "https://www.themealdb.com/images/media/meals/naqyel1608588563.jpg",
    },
  ];
  const foodItems = useSelector((state) => state.menu.foodItemByCategory);
  const foodCategoryStatus = useSelector(
    (state) => state.menu.FoodByCategoryStatus
  );
  const cartItems = useSelector((state) => state.cart.foodInCart);
  const token = useSelector((state) => state.authStore.token);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleAddToCart = (food) => {
    if (!token) {
      toast.error("Please login to add items to cart");
      dispatch(openLoginModel(true));
      return;
    }
    dispatch(addToCart(food));
  };

  const handleIncrementQuantity = (idMeal) => {
    if (!token) {
      toast.error("Please login to add items to cart");
      dispatch(openLoginModel(true));
      return;
    }
    dispatch(incrementQuantity(idMeal));
  };

  const handleDecrementQuantity = (idMeal) => {
    if (!token) {
      toast.error("Please login first");
      dispatch(openLoginModel(true));
      return;
    }
    dispatch(decrementQuantity(idMeal));
  };

  const getItemQuantity = (idMeal) => {
    const item = cartItems.find((item) => item.idMeal === idMeal);
    return item ? item.quantity : 0;
  };

  return (
    <>
      <div className="container">
        <h2>Top Selling Food Items</h2>
        <div className="foodDisplayList">
          {foodItemByCategory?.map((food, index) => {
            const quantity = getItemQuantity(food.idMeal);
            return (
              <div className="eachFoodItem" key={index}>
                <img
                  src={food.strMealThumb}
                  alt={food.strMeal}
                  onClick={() => navigate(`/foodDetail/${food.idMeal}`)}
                />
                <span>Food ID: {food.idMeal}</span>
                <h3 style={{ textAlign: "center", marginTop: "10px" }}>
                  {food.strMeal}
                </h3>
                <div className="addAndRemoveFood">
                  {quantity > 0 && (
                    <>
                      <CiCircleMinus
                        size={25}
                        onClick={() => handleDecrementQuantity(food.idMeal)}
                      />
                      <span>{quantity}</span>
                    </>
                  )}
                  <CiCirclePlus
                    size={25}
                    onClick={() => {
                      if (quantity === 0) {
                        handleAddToCart(food);
                      } else {
                        handleIncrementQuantity(food.idMeal);
                      }
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default FoodDisplay;
