const RestaurantCard = (props) => {
  const { resdata } = props;

  // const URL="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_366/";

  const {name, cuisines, avgRating,costForTwoString,deliveryTime,imageUrl
 } =
    resdata || {};
  return (
    <div className="res-card">
      <img className="card-logo" alt="crd-logo" src={imageUrl} />

      <h3>{name}</h3>
      <h4>{cuisines?.join(", ")}</h4>
      <h4>{avgRating} Stars</h4>
      <h4>{deliveryTime} Minnutes In Delivery</h4>
      <h4>{costForTwoString}</h4>
    </div>
  );
};

export default RestaurantCard;

