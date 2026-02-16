import { use, useEffect, useState } from "react";
import{LOGO_URL} from "../utils/constant";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
const Header = () => {
  const [buttonName, setButtonName] = useState("Login");

 

// useEffect(()=>{
//     console.log("useEffect called");
// },[buttonName]);

const onlineStatus = useOnlineStatus();


  return (

    <div className="header">
      <div className="logo-container">
        <img className="logo" src={LOGO_URL} />
      </div>

      <div className="nav-items">
        <ul>
          <li>
            Online Status: <span>{onlineStatus ? "✅" : "🔴"}</span>
          </li>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
             <Link to="/about">About Us</Link>
          </li>
          <li>
            <Link to="/contact">Contact Us</Link>
          </li>
          <li>
            <Link to="/grocery">Grocery</Link>
          </li>
          <li>Cart</li>
          <button
            onClick={() => {
              buttonName === "Login"
                ? setButtonName("LogOut")
                : setButtonName("Login");
            }}
            className="login"
          >
            {buttonName}
          </button>
        </ul>
      </div>
    </div>
  );
};

export default Header;
