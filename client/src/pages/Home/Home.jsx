import React from "react";
import Header from "../../components/Header/Header";
import MenuCategory from "../../components/MenuCategory/MenuCategory";
import FoodDisplay from "../../components/FoodDisplay/FoodDisplay";

const Home = () => {
  return (
    <>
      <Header />
      <MenuCategory />
      <FoodDisplay />
    </>
  );
};

export default Home;
