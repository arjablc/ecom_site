import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaCloudUploadAlt } from "react-icons/fa";
import { addTheFood, addTheSingleFoodDetail } from "../../store/foodSlice";
import { ToastContainer, toast } from "react-toastify";
import "./Add.css";
import Footer from "../../components/Footer/Footer";
const Add = () => {
  const url = useSelector((state) => state.foodAdmin.url);
  const dispatch = useDispatch();
  const singleFoodDetail = useSelector(
    (state) => state.foodAdmin.singleFoodDetail
  );
  const loading = useSelector((state) => state.foodAdmin.loading);
  const [image, setImage] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!image) {
      toast.error("Please upload an image");
      return;
    }
    
    try {
      const result = await dispatch(addTheFood({ singleFoodDetail, image, url })).unwrap();
      if (result.success) {
        setImage(false); // Reset image
      }
    } catch (error) {
      console.error("Failed to add food:", error);
    }
  };
  return (
    <>
      <div className="addContainer">
        <ToastContainer />
        <form onSubmit={handleSubmit}>
          <div className="addImgUpload">
            <p>Image Uplaod</p>
            <label htmlFor="image">
              {image ? (
                <img
                  src={URL.createObjectURL(image)}
                  style={{ height: "200px", width: "200px" }}
                />
              ) : (
                <FaCloudUploadAlt />
              )}
            </label>
            <input
              type="file"
              id="image"
              name="image"
              hidden
              onChange={(e) => setImage(e.target.files[0])}
            />
          </div>
          <div className="addProductName">
            <label htmlFor="name">Product Name</label>
            <input
              type="text"
              name="name"
              placeholder="Type Here"
              value={singleFoodDetail.name}
              onChange={(e) =>
                dispatch(
                  addTheSingleFoodDetail({
                    name: e.target.name,
                    value: e.target.value,
                  })
                )
              }
            />
          </div>
          <div className="productDescription">
            <label htmlFor="description">Product Description</label>
            <textarea
              type="text"
              name="description"
              placeholder=" Product Description Here"
              rows={6}
              value={singleFoodDetail.description}
              onChange={(e) =>
                dispatch(
                  addTheSingleFoodDetail({
                    name: e.target.name,
                    value: e.target.value,
                  })
                )
              }
            />
          </div>
          <div className="productCategory">
            <label htmlFor="catrgoty">Product Category</label>
            <select
              name="category"
              onChange={(e) =>
                dispatch(
                  addTheSingleFoodDetail({
                    name: e.target.name,
                    value: e.target.value,
                  })
                )
              }
            >
              <option value="Beef">Beef</option>
              <option value="Chicken">Chicken</option>
              <option value="Vegan">Vegan</option>
              <option value="Pork">Pork</option>
              <option value="Seafood">Seafood</option>
              <option value="Side">Side</option>
              <option value="Vegetarian">Vegetarian</option>
              <option value="Starter">Starter</option>
              <option value="Lamb">Lamb</option>
              <option value="Dessert">Dessert</option>
              <option value="Breakfast">Breakfast</option>
              <option value="Miscallaneous">Miscallaneous</option>
              <option value="Pasta">Pasta</option>
              <option value="Goat">Goat</option>
            </select>
          </div>
          <div className="addProductPrice">
            <label htmlFor="price">Product Price</label>
            <input
              type="number"
              value={singleFoodDetail.price}
              name="price"
              onChange={(e) =>
                dispatch(
                  addTheSingleFoodDetail({
                    name: e.target.name,
                    value: e.target.value,
                  })
                )
              }
            />
          </div>
          <button className="submitBtn" type="submit" disabled={loading}>
            {loading ? "Adding Product..." : "Add The Product"}
          </button>
        </form>
      </div>
    </>
  );
};

export default Add;
