import foodModel from "../models/foodModel.js";
import fs from "fs";
export const addFood = async (req, res) => {
  let imageFileName = `${req.file.filename}`;
  const food = new foodModel({
    image: imageFileName,
    name: req.body.name,
    description: req.body.description,
    category: req.body.category,
    price: req.body.price,
  });
  try {
    await food.save();
    res
      .status(200)
      .json({ success: true, message: "Food Added Seccessfully", data: food });
  } catch (error) {
    console.log(error);
    res
      .status(401)
      .json({ success: false, message: "Failed to save the food Item" });
  }
};
export const listFood = async (req, res) => {
  try {
    const foodFromDB = await foodModel.find({});
    res.status(200).json({
      success: true,
      message: "Retrived Data From Db",
      data: foodFromDB,
    });
    return foodFromDB;
  } catch (error) {
    res
      .status(401)
      .json({ success: true, message: "Failed to Retrive Data From Db" });
  }
};
export const removeFood = async (req, res) => {
  try {
    const food = await foodModel.findById(req.body.id);
    fs.unlink(`uploads/${food.image}`, () => {});
    const data = await foodModel.findByIdAndDelete(req.body.id);
    console.log(data);
    res.status(200).json({
      success: true,
      message: "Deleted The Food Item Successfully",
      data,
    });
  } catch (error) {
    res
      .status(401)
      .json({ success: true, message: "Failed To Delete The Item" });
  }
};
