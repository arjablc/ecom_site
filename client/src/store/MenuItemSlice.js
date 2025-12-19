import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// ✅ Get all food categories
export const getAllFoodCategories = createAsyncThunk(
  "menu/getAllFoodCategories",
  async (API_URL) => {
    const response = await axios.get(API_URL);
    return response.data.categories;
  }
);

// ✅ Get food items by selected category (from API and local server)
export const getFoodItemByCategory = createAsyncThunk(
  "menu/getFoodItemByCategory",
  async (category) => {
    return new Promise((resolve) => {
      setTimeout(async () => {
        // Fetch from external API
        const apiResponse = await axios.get(
          `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
        );
        const apiMeals = (apiResponse.data.meals || []).map((meal) => ({
          ...meal,
          price: Math.floor(Math.random() * 400) + 100, // Random price between 100-500
        }));

        // Fetch from local server
        try {
          const localResponse = await axios.get(
            "http://localhost:5000/api/food/list"
          );
          const localFoods = localResponse.data.data || [];

          // Transform local foods to match API structure
          const transformedLocalFoods = localFoods
            .filter((food) => food.category === category)
            .map((food) => ({
              idMeal: food._id,
              strMeal: food.name,
              strMealThumb: `http://localhost:5000/images/${food.image}`,
              price: food.price,
              description: food.description,
              isLocal: true, // Flag to identify local items
            }));

          // Merge both arrays
          resolve([...apiMeals, ...transformedLocalFoods]);
        } catch (error) {
          console.error("Error fetching local foods:", error);
          // If local server fails, just return API meals
          resolve(apiMeals);
        }
      }, 1000);
    });
  }
);

// ✅ Search food item by text (from API and local server)
export const searchFoodItem = createAsyncThunk(
  "menu/searchFoodItem",
  async (text) => {
    // Fetch from external API
    const apiResponse = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${text}`
    );
    const apiMeals = (apiResponse.data.meals || []).map((meal) => ({
      ...meal,
      price: Math.floor(Math.random() * 400) + 100, // Random price between 100-500
    }));

    // Fetch from local server
    try {
      const localResponse = await axios.get(
        "http://localhost:5000/api/food/list"
      );
      const localFoods = localResponse.data.data || [];

      // Transform and filter local foods by search text
      const transformedLocalFoods = localFoods
        .filter((food) =>
          food.name.toLowerCase().includes(text.toLowerCase())
        )
        .map((food) => ({
          idMeal: food._id,
          strMeal: food.name,
          strMealThumb: `http://localhost:5000/images/${food.image}`,
          price: food.price,
          description: food.description,
          isLocal: true,
        }));

      // Merge both arrays
      return [...apiMeals, ...transformedLocalFoods];
    } catch (error) {
      console.error("Error fetching local foods:", error);
      // If local server fails, just return API meals
      return apiMeals;
    }
  }
);

// ✅ Get single food detail (from API or local server)
export const getTheSingelFoodDetail = createAsyncThunk(
  "menu/singleFoodDetail",
  async (id) => {
    // Check if it's a MongoDB ID (local server) or API ID
    const isMongoId = id.length === 24; // MongoDB ObjectId length

    if (isMongoId) {
      // Fetch from local server
      try {
        const response = await axios.get(
          "http://localhost:5000/api/food/list"
        );
        const localFoods = response.data.data || [];
        const food = localFoods.find((f) => f._id === id);

        if (food) {
          // Transform to match API structure with null values for missing fields
          return {
            meals: [
              {
                idMeal: food._id,
                strMeal: food.name,
                strMealThumb: `http://localhost:5000/images/${food.image}`,
                strCategory: food.category,
                strArea: "Local",
                strInstructions: food.description,
                strYoutube: null,
                strSource: null,
                strTags: null,
                isLocal: true,
                // Add empty ingredients
                ...Array.from({ length: 20 }, (_, i) => ({
                  [`strIngredient${i + 1}`]: "",
                  [`strMeasure${i + 1}`]: "",
                })).reduce((acc, curr) => ({ ...acc, ...curr }), {}),
              },
            ],
          };
        }
      } catch (error) {
        console.error("Error fetching local food detail:", error);
      }
    }

    // Fetch from external API
    const response = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );
    return response.data;
  }
);

// ✅ Slice
export const menuSlice = createSlice({
  name: "menu",
  initialState: {
    foodCategory: [],
    foodItemByCategory: [],
    singleFoodDetail: [],
    FoodDatastatus: "idle",
    FoodByCategoryStatus: "idle",
    status: "idle", // For category loading
    error: null,
    localServerUrl: "http://localhost:5000",
  },
  extraReducers: (builder) => {
    builder
      // All Food Categories
      .addCase(getAllFoodCategories.pending, (state) => {
        state.status = "loading";
      })
      .addCase(getAllFoodCategories.fulfilled, (state, action) => {
        state.foodCategory = action.payload;
        state.status = "success";
      })
      .addCase(getAllFoodCategories.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })

      // Food by Category
      .addCase(getFoodItemByCategory.pending, (state) => {
        state.FoodByCategoryStatus = "loading";
      })
      .addCase(getFoodItemByCategory.fulfilled, (state, action) => {
        state.foodItemByCategory = action.payload;
        state.FoodByCategoryStatus = "success";
      })
      .addCase(getFoodItemByCategory.rejected, (state, action) => {
        state.FoodByCategoryStatus = "failed";
        state.error = action.error.message;
      })

      // Search food item (updates same list)
      .addCase(searchFoodItem.pending, (state) => {
        state.FoodByCategoryStatus = "loading";
      })
      .addCase(searchFoodItem.fulfilled, (state, action) => {
        state.foodItemByCategory = action.payload;
        state.FoodByCategoryStatus = "success";
      })
      .addCase(searchFoodItem.rejected, (state, action) => {
        state.FoodByCategoryStatus = "failed";
        state.error = action.error.message;
      })

      // Single food detail
      .addCase(getTheSingelFoodDetail.fulfilled, (state, action) => {
        state.singleFoodDetail = action.payload;
      });
  },
});

export default menuSlice.reducer;
