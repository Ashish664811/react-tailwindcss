import { useEffect, useState } from "react";

const useOnlineStatus = () => {
  const [onlineStatus, setOnlineStatus] = useState(true);
  //check if online

  useEffect(() => {
    window.addEventListener("offline", () => {
      setOnlineStatus(false);
      console.log("offline");
    });

     window.addEventListener("online", () => {
      setOnlineStatus(true);
      console.log("online");
    });
  }, []);

  //boolean value
  return onlineStatus;
};

export default useOnlineStatus;
