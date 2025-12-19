import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllFoodCategories,
  getFoodItemByCategory,
  searchFoodItem,
} from "../../store/MenuItemSlice";
import {
  addToCart,
  incrementQuantity,
  decrementQuantity,
} from "../../store/cartSlice";
import { openLoginModel } from "../../store/milaciousEvents";
import { useNavigate } from "react-router-dom";
import { CiCirclePlus, CiCircleMinus } from "react-icons/ci";
import { toast } from "react-toastify";
import "./Menu.css";

const Menu = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Redux state
  const categories = useSelector((state) => state.menu.foodCategory);
  const foodItems = useSelector((state) => state.menu.foodItemByCategory);
  const foodStatus = useSelector((state) => state.menu.FoodByCategoryStatus);
  const cartItems = useSelector((state) => state.cart.foodInCart);
  const token = useSelector((state) => state.authStore.token);

  // Local state
  const [selectedCategory, setSelectedCategory] = useState("Beef");
  const [searchText, setSearchText] = useState("");

  // Load all categories on mount
  useEffect(() => {
    dispatch(
      getAllFoodCategories(
        "https://www.themealdb.com/api/json/v1/1/categories.php"
      )
    );
  }, [dispatch]);

  // Load food items by selected category
  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setSearchText("");
    dispatch(getFoodItemByCategory(category));
  };

  // Re-dispatch search on key change (client filtering from API)
  useEffect(() => {
    if (searchText.trim() !== "") {
      dispatch(searchFoodItem(searchText));
    } else if (selectedCategory) {
      dispatch(getFoodItemByCategory(selectedCategory));
    }
  }, [searchText, selectedCategory, dispatch]);

  // Get quantity of food item in cart
  const getItemQuantity = (idMeal) => {
    const item = cartItems.find((item) => item.idMeal === idMeal);
    return item ? item.quantity : 0;
  };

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

  return (
    <div className="foodDisplayContainer">
      {/* Category Filter */}
      <div
        className="categoryFilter"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          justifyContent: "center",
        }}
      >
        {categories.map((cat) => (
          <>
            <button
              key={cat.idCategory}
              onClick={() => handleCategoryClick(cat.strCategory)}
              style={{
                padding: "10px 15px",
                borderRadius: "20px",
                border:
                  selectedCategory === cat.strCategory
                    ? "2px solid black"
                    : "1px solid gray",
                background:
                  selectedCategory === cat.strCategory ? "#000" : "#fff",
                color: selectedCategory === cat.strCategory ? "#fff" : "#000",
                cursor: "pointer",
              }}
            >
              {cat.strCategory}
            </button>
            {/* <h1>Food Items of {cat.strCategory}</h1> */}
          </>
        ))}
      </div>

      {/* Search Input */}
      <div style={{ textAlign: "center", margin: "20px 0" }}>
        <input
          type="text"
          placeholder="Search food..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{
            padding: "10px",
            width: "300px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />
      </div>
      <div className="foodTitle">
        <h1>Food Items Available for {selectedCategory} Category</h1>
      </div>

      {/* Food List */}
      {foodStatus === "loading" ? (
        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <l-dot-spinner size="40" speed="0.9" color="black"></l-dot-spinner>
        </div>
      ) : (
        <div className="foodDisplayList">
          {foodItems && foodItems.length > 0 ? (
            foodItems.map((food) => {
              const quantity = getItemQuantity(food.idMeal);
              return (
                <div className="eachFoodItem" key={food.idMeal}>
                  <img
                    src={food.strMealThumb}
                    alt={food.strMeal}
                    onClick={() => navigate(`/foodDetail/${food.idMeal}`)}
                  />
                  {food.isLocal && (
                    <span className="local-badge">Local Special</span>
                  )}
                  <h3 className="title">{food.strMeal}</h3>
                  <p className="price">Rs. {food.price}</p>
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
            })
          ) : (
            <p style={{ gridColumn: "1 / -1", textAlign: "center" }}>
              No food found.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default Menu;
