import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const User = (props) =>{

    const [count,setCount] = useState(0);

    const [count2]= useState(1);

    const [useinfo,setUserInfo] = useState(null);

    
    useEffect(()=>{
        getUser();
    },[]);

    const getUser = async ()=>{
            const data = await fetch(
                "https://api.github.com/users/Ashish664811",
            );

            const json = await data.json();
            
            setUserInfo(json);
    }

    const {name,location,bio,avatar_url,blog} = useinfo || {};
   
    return(
        <div className="user-card">
               <div>
                 <h2>Name : {name}</h2>
                <h3>Location: {location}</h3>
                <h4>Bio: {bio}</h4>
                <h3><Link to={blog}>LitCode Profile</Link></h3>
                
               </div>
               <div >
                    <img className="user-image" src={avatar_url}></img>
               </div>
        </div>
    );
}

export default User;