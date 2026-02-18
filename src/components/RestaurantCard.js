const RestaurantCard = (props) => {
  const { resdata } = props;

  // const URL="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_366/";

  const {name, cuisines, avgRating,costForTwoString,deliveryTime,imageUrl
 } =
    resdata || {};
  return (
    <div className="flex flex-col w-60  bg-blue-50 hover:bg-blue-200 rounded-lg shadow-lg hover:shadow-2xl hover:scale-105 transition duration-300">
      <div className="overflow-hidden">
        <img className= "rounded-xl w-60 h-40 p-2" alt="crd-logo" src={imageUrl} />
      </div>

     <div className="p-2 flex flex-col gap-1 overflow-hidden">
      <h3 className=" py-3 font-bold">{name}</h3>
      <h4 className="font-mono">{cuisines?.join(", ")}</h4>
      <h4>{avgRating} Stars</h4>
      <h4>{deliveryTime} Minnutes In Delivery</h4>
      <h4>{costForTwoString}</h4>
     </div>
    </div>
  );
};

export default RestaurantCard;

