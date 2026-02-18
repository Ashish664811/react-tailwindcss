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

    <div className="flex justify-between bg-pink-50 shadow-lg mb-2">
      <div className="logo-container">
        <img className="w-30" src={LOGO_URL} />
      </div>

      <div className="flex items-center pr-6">
        <ul className="flex gap-5">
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
         <li>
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
         </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
