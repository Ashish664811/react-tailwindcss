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
    <div className="body">
      <div className="filter">
        <button
          className="filter-btn"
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

      <div className="restro-container">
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
