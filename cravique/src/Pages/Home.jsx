import restaurantData from "../data/northIndianRestaurants.json";
import RestaurantCard from "../components/RestaurantCard";

const Home = () => {
  const restaurants = restaurantData.data.cards
    .map((item) => item.card?.card)
    .filter((card) => card?.["@type"]?.includes(".Restaurant") && card?.info)
    .map((card) => card.info);

  return (
    <div className="restaurant-container">
      <h2>North Indian Restaurants</h2>

      <div className="restaurant-list">
        {restaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Home;
