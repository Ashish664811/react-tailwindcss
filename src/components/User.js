import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const User = () => {
  const [useinfo, setUserInfo] = useState(null);

  useEffect(() => {
    getUser();
  }, []);

  const getUser = async () => {
    const data = await fetch("https://api.github.com/users/Ashish664811");

    const json = await data.json();

    setUserInfo(json);
  };

  const { name, location, bio, avatar_url, blog } = useinfo || {};

  return (
    <div className="flex justify-center items-center gap-5 user-card border border-gray-600 p-4 rounded-lg">
      <div>
        <h2>Name : {name}</h2>
        <h3>Location: {location}</h3>
        <h4>Bio: {bio}</h4>
        <h3>
          <Link className="text-blue-500 hover:underline" to={blog}>LitCode Profile</Link>
        </h3>
      </div>
      <div>
        <img className="w-80" src={avatar_url}></img>
      </div>
    </div>
  );
};

export default User;
