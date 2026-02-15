import React from "react";
import User from "./User";
import UserClass from "./UserClass";

class About extends React.Component {
  constructor() {
    super();
   
  }


  componentDidMount(){
   
  }

  render() {
    
    return (
      <div>
        <h1>About</h1>
        <h2>This is about page</h2>
        <User name={"Dipti Patil"} location={"Pune"} Contact={"9763475280"} />

        <UserClass
          name={"Ashish kumar"}
          location={"Pune"}
          Contact={"9304713226"}
        />
       
      </div>
    );
  }
}

// const About = ()=>{

//     return (
//         <div>

//             <h1>About</h1>
//             <h2>This is about page</h2>
//             <User name = {"Dipti Patil"} location={"Pune"} Contact ={"9763475280"}/>

//             <UserClass name ={"Ashish kumar"} location={"Pune"} Contact ={"9304713226"}/>
//         </div>
//     );
// }

export default About;
