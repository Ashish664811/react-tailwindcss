import RestaurantCard from "./RestaurantCard";
import { useEffect, useState } from "react";
import Shimer from "./Shimer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";

const Body = () => {
  const [listOfRestaurant, setlistOfRestaurant] = useState([]);

  const [filteredRestaurant, setFilteredRestaurant] = useState([]);

  const [searchText, setSearchText] = useState("");

  console.log("body render");
  useEffect(() => {
    fatchData();
  }, []);

  const fatchData = async () => {
    const data = await fetch("http://localhost:5000/restaurants");

    const json = await data.json();

    console.log(json);
    setlistOfRestaurant(json);
    // console.log(json.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
    setFilteredRestaurant(json);
  };

  const onlineStatus = useOnlineStatus();

  if (onlineStatus == false) {
    return (
      <h1>Looks like yor are offLine please check yor internet Connction</h1>
    );
  }

  return listOfRestaurant.length == 0 ? (
    <Shimer />
  ) : (
    <div className="body bg-gray-200 min-h-screen">
      <div className="filter flex justify-center gap-5 my-4">
        <button
          className="filter-btn bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg transition duration-300"
          onClick={() => {
            const filterList = filteredRestaurant.filter(
              (res) => res.avgRating > 4,
            );
            setFilteredRestaurant(filterList);
          }}
        >
          Top Rated restaurant
        </button>

        <div className="search">
          <input
            type="text"
            className="search-box border border-gray-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mr-4"
            value={searchText}
            onChange={(e) => {
              console.log(searchText);
              setSearchText(e.target.value);
            }}
          />
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
            onClick={() => {
              // filter the restro card and udate the ui
              // serach text
              const filterList = listOfRestaurant.filter((res) =>
                res.name.toLowerCase().includes(searchText.toLowerCase()),
              );
              console.log(searchText);
              setFilteredRestaurant(filterList);
            }}
          >
            search
          </button>
        </div>
      </div>

      <div className="restro-container flex flex-wrap justify-center gap-10 p-3">
        {filteredRestaurant.map((res) => (
          <Link
            className="restaurant-link"
            to={"/restaurnts/" + res.id}
            key={res.id}
          >
            <RestaurantCard resdata={res} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
