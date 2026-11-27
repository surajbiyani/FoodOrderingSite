import React, { useState } from "react";
import RestaurantCard from "./Components/RestaurantCard";
import restaurantData from "./data/restaurants.json";

const Header = () => (
  <header className="header flex flex-col gap-4 px-8 py-5 sm:flex-row sm:items-center sm:justify-between">
    <a
      href="#home"
      className="flex items-center gap-2 text-2xl font-bold text-gray-900"
    >
      <img
        src="/Logo.png"
        alt="Cravique"
        className="h-10 w-auto max-w-[180px] object-contain"
      />
    </a>
    <nav
      aria-label="Main navigation"
      className="flex flex-wrap items-center gap-6 text-sm font-medium text-gray-700 sm:justify-end"
    >
      <a href="#home" className="transition-colors hover:text-orange-500">
        Home
      </a>
      <a
        href="#restaurants"
        className="transition-colors hover:text-orange-500"
      >
        Restaurants
      </a>
      <a href="#about" className="transition-colors hover:text-orange-500">
        About
      </a>
      <a href="#contact" className="transition-colors hover:text-orange-500">
        Contact
      </a>
    </nav>
  </header>
);

const SearchBar = ({ query, onQueryChange }) => (
  <form
    role="search"
    onSubmit={(event) => event.preventDefault()}
    className="search flex w-full max-w-2xl items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm transition focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100"
  >
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-5 w-5 shrink-0 text-gray-400"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
    <input
      type="search"
      aria-label="Search restaurants"
      placeholder="Search restaurants or cuisines..."
      value={query}
      onChange={(event) => onQueryChange(event.target.value)}
      className="min-w-0 flex-1 bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
    />
    <button
      type="submit"
      className="shrink-0 rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2"
    >
      Search
    </button>
  </form>
);

const RestaurantList = ({ restaurants }) => (
  <div className="res-container flex flex-wrap gap-8">
    {restaurants.length > 0 ? (
      restaurants.map((restaurant) => (
        <RestaurantCard key={restaurant.id} restaurant={restaurant} />
      ))
    ) : (
      <p className="text-gray-600" role="status">
        No restaurants found. Try another search.
      </p>
    )}
  </div>
);

const Body = () => {
  const [query, setQuery] = useState("");
  const searchTerm = query.trim().toLowerCase();
  const restaurants = restaurantData.restaurants.filter((restaurant) => {
    const searchableText = [restaurant.name, restaurant.cuisine]
      .flat()
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return searchableText.includes(searchTerm);
  });

  return (
    <main className="body flex flex-col gap-8 p-8">
      <SearchBar query={query} onQueryChange={setQuery} />
      <RestaurantList restaurants={restaurants} />
    </main>
  );
};

const App = () => {
  return (
    <div className="app">
      <Header />
      <Body />
    </div>
  );
};

export default App;
