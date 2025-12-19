import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "react-toastify";

export const addTheFood = createAsyncThunk(
  "adminpanel/addTheFood",
  async (data, { rejectWithValue }) => {
    console.log(data);
    const { singleFoodDetail, image, url } = data;

    if (
      !singleFoodDetail.name ||
      !singleFoodDetail.description ||
      !singleFoodDetail.category ||
      !singleFoodDetail.price
    ) {
      toast.error("Please fill all the input fields");
      return rejectWithValue("Empty fields detected");
    }

    try {
      const formData = new FormData();
      formData.append("image", image);
      formData.append("name", singleFoodDetail.name);
      formData.append("description", singleFoodDetail.description);
      formData.append("category", singleFoodDetail.category);
      formData.append("price", Number(singleFoodDetail.price));

      const response = await axios.post(`${url}/api/food/add`, formData);

      return response.data; // ✅ Return only the necessary response
    } catch (error) {
      return rejectWithValue(error.message); // ✅ Ensure rejection is returned
    }
  }
);

export const getTheFoodList = createAsyncThunk(
  "getTheFoodList/foodSlice",
  async (url, { rejectWithValue }) => {
    console.log(url);
    try {
      const response = await axios.get(`${url}/api/food/list`);
      return response.data.data;
    } catch (error) {
      return rejectWithValue("Failed to get the data from DB");
    }
  }
);
export const removeFood = createAsyncThunk(
  "removeFood/foodSlice",
  async (data) => {
    console.log(data.id);
    const response = await axios.post(`${data.url}/api/food/remove`, {
      id: data.id,
    });
    console.log(response);
    return response.data.data;
  }
);
export const foodSlice = createSlice({
  name: "foodAdmin",
  initialState: {
    url: "http://localhost:5000",
    singleFoodDetail: {
      name: "",
      description: "",
      category: "Beef",
      price: "",
    },
    allFoodListAdded: [],
    foodListToDisplay: [],
  },
  reducers: {
    addTheSingleFoodDetail: (state, action) => {
      const { name, value } = action.payload;
      state.singleFoodDetail = { ...state.singleFoodDetail, [name]: value };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addTheFood.pending, (state) => {
        state.loading = true;
      })
      .addCase(addTheFood.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.success) {
          state.allFoodListAdded.push(action.payload.data); // ✅ Push new food item
          state.singleFoodDetail = {
            name: "",
            description: "",
            category: "Beef",
            price: "",
          };
          toast.success(action.payload.message);
        }
      })
      .addCase(addTheFood.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        toast.error(action.payload);
      })
      .addCase(getTheFoodList.pending, (state, action) => {
        console.log("pending");
      })
      .addCase(getTheFoodList.fulfilled, (state, action) => {
        state.foodListToDisplay = action.payload;
      })
      .addCase(getTheFoodList.rejected, (state, action) => {
        console.log("rejected");
      })
      .addCase(removeFood.fulfilled, (state, action) => {
        console.log(action.payload._id);
        state.foodListToDisplay = state.foodListToDisplay.filter((item) => {
          console.log(item._id);
          return item._id !== action.payload._id;
        });
        toast.success("Food item removed successfully!");
      })
      .addCase(removeFood.rejected, (state, action) => {
        toast.error("Failed to remove food item");
      });
  },
});
export const { addTheSingleFoodDetail } = foodSlice.actions;
export default foodSlice.reducer;
