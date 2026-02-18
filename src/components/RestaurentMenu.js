import Shimer from "./Shimer";
import { useParams } from "react-router-dom";
import RestaurantCard from "./RestaurantCard";
import useRestaurentMenu from "../utils/useRestaurentMenu";

const RestrauntMenu = () => {
  const { resId } = useParams();

  const resInfo = useRestaurentMenu(resId);

  const { name, cuisines, avgRating, costForTwoString, menu } = resInfo || {};

  return resInfo == null ? (
    <Shimer />
  ) : (
    <div className="flex justify-center items-center gap-20 py-10">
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
        <RestaurantCard resdata={resInfo} />
      </div>
    </div>
  );
};

export default RestrauntMenu;
