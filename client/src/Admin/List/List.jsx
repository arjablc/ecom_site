import React, { useEffect } from "react";
import "./List.css";
import { useDispatch, useSelector } from "react-redux";
import { getTheFoodList, removeFood } from "../../store/foodSlice"; // Assuming remove action exists
import { ToastContainer } from "react-toastify";

const List = () => {
  const url = useSelector((state) => state.foodAdmin.url);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getTheFoodList(url));
  }, [dispatch]);

  const foodList = useSelector((state) => state.foodAdmin.foodListToDisplay);
  console.log(foodList);
  return (
    <div className="listContainer">
      <ToastContainer />
      {foodList.length > 0 ? (
        <div className="app-container">
          <h1>Food Menu</h1>
          <table className="food-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Description</th>
                <th>Category</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {foodList.map((item) => {
                return (
                  <tr key={item._id}>
                    <td>
                      <img
                        src={`${url}/images/` + item.image}
                        alt={item.name}
                        className="food-image"
                      />
                    </td>
                    <td>{item.name}</td>
                    <td>{item.description}</td>
                    <td>{item.category}</td>
                    <td>
                      <button
                        className="remove-btn"
                        onClick={() =>
                          dispatch(removeFood({ id: item._id, url }))
                        }
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        "No Food List has been added yet in the panel"
      )}
    </div>
  );
};

export default List;
