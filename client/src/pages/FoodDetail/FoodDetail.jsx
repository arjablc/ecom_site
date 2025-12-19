import React, { useEffect } from "react";
import { useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { getTheSingelFoodDetail } from "../../store/MenuItemSlice";
import { dotSpinner } from "ldrs";
import { toast } from "react-toastify";

// dotSpinner.register();

import {
  addToCart,
  incrementQuantity,
  decrementQuantity,
} from "../../store/cartSlice";
import { openLoginModel } from "../../store/milaciousEvents";
import "./FoodDetail.css";

const FoodDetail = () => {
  const dispatch = useDispatch();
  const { id } = useParams();

  useEffect(() => {
    dispatch(getTheSingelFoodDetail(id));
  }, [id, dispatch]);

  const foodDetail = useSelector((state) => state.menu.singleFoodDetail);
  const cartItems = useSelector((state) => state.cart.foodInCart);
  const token = useSelector((state) => state.authStore.token);
  const cartItem = cartItems.find((item) => item.idMeal === id);

  const handleAddToCart = (meal) => {
    if (!token) {
      toast.error("Please login to add items to cart");
      dispatch(openLoginModel(true));
      return;
    }
    dispatch(addToCart(meal));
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

  if (!foodDetail || !foodDetail.meals) {
    return (
      <div
        style={{
          display: "block",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <dotSpinner size={50} speed={1} color="red" />
      </div>
    );
  }

  const meal = foodDetail.meals[0];

  // Extract YouTube video ID from URL
  const getYouTubeId = (url) => {
    if (!url) return null;
    const match = url.match(
      /(?:youtube\.com\/(?:.*[?&]v=|.*\/)([^"&?/ ]{11})|youtu\.be\/([^"&?/ ]{11}))/
    );
    return match ? match[1] || match[2] : null;
  };

  const youtubeId = getYouTubeId(meal.strYoutube);

  return (
    <div className="food-detail-container">
      <div className="food-header">
        <img
          style={{ height: "200px", width: "200px" }}
          className="food-image"
          src={meal.strMealThumb}
          alt={meal.strMeal}
        />
        <div className="foodHeaderTop">
          <div className="food-info">
            <div className="miscalleousFoodContent">
              <h1>{meal.strMeal}</h1>
              <p>
                <strong>Category:</strong> {meal.strCategory}
              </p>
              <p>
                <strong>Area:</strong> {meal.strArea}
              </p>
              {meal.strSource && (
                <p>
                  <strong>Recipe Source:</strong>{" "}
                  <a
                    href={meal.strSource}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Click Here
                  </a>
                </p>
              )}
              {meal.strTags && (
                <p>
                  <strong>Tags:</strong>{" "}
                  {meal.strTags.split(",").map((tag, index) => (
                    <span key={index} className="tag">
                      {tag.trim()}
                    </span>
                  ))}
                </p>
              )}
            </div>
            <div className="cart-actions">
              {cartItem ? (
                <div className="quantity-control">
                  <button
                    onClick={() => handleDecrementQuantity(meal.idMeal)}
                  >
                    -
                  </button>
                  <span>{cartItem.quantity}</span>
                  <button
                    onClick={() => handleIncrementQuantity(meal.idMeal)}
                  >
                    +
                  </button>
                </div>
              ) : (
                <button
                  className="add-to-cart"
                  onClick={() => handleAddToCart(meal)}
                >
                  Add to Cart
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Ingredients Section */}
      <div className="ingredients-section">
        <h2>Ingredients:</h2>
        <ul className="ingredient-grid">
          {Array.from({ length: 20 }, (_, i) => i + 1)
            .map((num) => ({
              ingredient: meal[`strIngredient${num}`],
              measure: meal[`strMeasure${num}`],
            }))
            .filter((item) => item.ingredient && item.ingredient.trim() !== "")
            .map((item, index) => (
              <li key={index}>
                {item.measure} {item.ingredient}
              </li>
            ))}
        </ul>
      </div>

      {/* Instructions Section */}
      <div className="instructions-section">
        <h2>Instructions:</h2>
        <p>{meal.strInstructions}</p>
      </div>

      {/* YouTube Video Section */}
      {youtubeId && (
        <div className="youtube-section">
          <h2>Watch Recipe Video:</h2>
          <iframe
            className="youtube-video"
            width="80%"
            height="400"
            src={`https://www.youtube.com/embed/${youtubeId}`}
            title="Recipe Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      )}
    </div>
  );
};

export default FoodDetail;
