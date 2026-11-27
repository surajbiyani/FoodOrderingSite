import React from "react";

const RestaurantCard = ({ restaurant }) => {
  const { name, image, cuisines, rating } = restaurant;

  return (
    <div className="restaurant-card min-h-[200px] w-[200px] bg-white shadow-md rounded-lg overflow-hidden hover:cursor-pointer hover:shadow-lg transition-shadow duration-300">
      <img className="w-full h-40 object-cover" src={image} alt={name} />

      <h3 className="text-lg font-bold p-1">{name}</h3>

      <p className="text-gray-600 p-1">{cuisines.join(", ")}</p>

      <h4 className="text-sm font-bold p-1">
        <span className="bg-green-600 text-white p-1 rounded">⭐ {rating}</span>{" "}
        stars
      </h4>
    </div>
  );
};

export default RestaurantCard;
