import RestaurantCard from "./RestaurantCard";
import { useEffect, useState } from "react";
import Shimer from "./Shimer";

const Body = () => {
  const [listOfRestaurant, setlistOfRestaurant] = useState([]);

  const [filteredRestaurant, setFilteredRestaurant] = useState([]);

  const [searchText, setSearchText] = useState("");

  console.log("body render");
  useEffect(() => {
    fatchData();
  }, []);

  const fatchData = async () => {
    const data = await fetch(
      "https://corsproxy.io/?https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9351929&lng=77.62448069999999&page_type=DESKTOP_WEB_LISTING",
    );

    const json = await data.json();

    
    setlistOfRestaurant(json.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
    console.log(json.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
    setFilteredRestaurant(json.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
   
  };

  return listOfRestaurant.length == 0 ? (
    <Shimer />
  ) : (
    <div className="body">
      <div className="filter">
        <button
          className="filter-btn"
          onClick={() => {
            const filterList = filteredRestaurant.filter(
              (res) => res.info.avgRating > 4.3,
            );
            setFilteredRestaurant(filterList);
          }}
        >
          Top Rated restaurant
        </button>

        <div className="search">
          <input
            type="text"
            className="search-box"
            value={searchText}
            onChange={(e) => {
              console.log(searchText);
              setSearchText(e.target.value);
             
            }}
          />
          <button
            onClick={() => {
              // filter the restro card and udate the ui
              // serach text
              const filterList = listOfRestaurant.filter((res) =>
                res.info.name.toLowerCase().includes(searchText.toLowerCase()),
              );
              console.log(searchText);
              setFilteredRestaurant(filterList);
            }}
          >
            search
          </button>
        </div>
      </div>

      <div className="restro-container">
        {filteredRestaurant.map((res) => (
          <RestaurantCard key={res.info.id} resdata={res} />
        ))}
      </div>
    </div>
  );
};

export default Body;
