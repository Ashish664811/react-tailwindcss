import { useEffect, useState } from "react";
import Shimer from "./Shimer";
import { useParams } from "react-router-dom";
import { RESTAUROENT_URL } from "./utils/constant";
import RestaurantCard from "./RestaurantCard";

const RestrauntMenu = () => {
  const [resInfo, setSerInfo] = useState(null);

  const {resId} = useParams();
  
  useEffect(() => {
    factchMenu();
  }, []);

  const factchMenu = async () => {
    const data = await fetch(
      RESTAUROENT_URL+resId
    );

    const json = await data.json();
    console.log(json);
    setSerInfo(json);
  };

  const { name, cuisines, avgRating, costForTwoString,menu } = resInfo || {};

  return resInfo == null ? (
    <Shimer />
  ) : (
    <div  className="restInfo">
       <div>
            <h1>{name}</h1>
      <h2>{cuisines?.join(", ")}</h2>
      <h3>{avgRating}✨</h3>
      <h3>{costForTwoString}</h3>
      {menu?.map((item) => {
        return (
          <ul key={item.itemId}>
            <li>{item.name + "- " + item.price}</li>
          </ul>
        );
      })}

       </div>
           
       <div>
             < RestaurantCard resdata={resInfo} />
       </div>
      
    </div>
  );
};

export default RestrauntMenu;
