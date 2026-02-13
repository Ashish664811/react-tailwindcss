const RestaurantCard = (props) => {
  const { resdata } = props;

  const URL="https://media.istockphoto.com/id/1442417585/photo/person-getting-a-piece-of-cheesy-pepperoni-pizza.jpg?s=612x612&w=is&k=20&c=34cybUQKjUr2-gsYOdzxlnez3VRBusIhozf5eKp11HI=";

  const {name, cuisines, avgRating, sla, costForTwo } =
    resdata.info || {};
  return (
    <div className="res-card">
      <img className="card-logo" alt="crd-logo" src={URL} />

      <h3>{name}</h3>
      <h4>{cuisines?.join(", ")}</h4>
      <h4>{avgRating} Stars</h4>
      <h4>{sla.deliveryTime} Minnutes In Delivery</h4>
      <h4>{costForTwo}</h4>
    </div>
  );
};

export default RestaurantCard;

