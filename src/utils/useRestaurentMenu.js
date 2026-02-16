import { useEffect, useState } from "react";
import { RESTAUROENT_URL } from "./constant";

const useRestaurentMenu = (resId) => {
  const [resInfo, setResInfo] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async ()=>{
    const data = await fetch(RESTAUROENT_URL+resId);

     const json = await data.json();

     setResInfo(json);
  }

 
  
  return resInfo;
};

export default useRestaurentMenu;
