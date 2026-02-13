import { use, useEffect, useState } from "react";
import LOGO_URL from "./utils/constant";
const Header = () => {
  const [buttonName, setButtonName] = useState("Login");

 

useEffect(()=>{
    console.log("useEffect called");
},[buttonName]);


  return (

    <div className="header">
      <div className="logo-container">
        <img className="logo" src={LOGO_URL} />
      </div>

      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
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
