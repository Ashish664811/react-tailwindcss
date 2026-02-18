import React from "react";
import { Link } from "react-router-dom";

class UserClass extends React.Component {
  constructor() {
    super();

    this.state = {
      userinfo: {
        name: "Dummy",
        location: "default",
        bio: "default bio",
        avatar_url: "https://avatars.githubusercontent.com/u/9919?s=280&v=4",
        blog: "https://github.blog",
      },
    };
  }

  async componentDidMount() {
    const data = await fetch("https://api.github.com/users/Ashish664811");

    const json = await data.json();

    this.setState({
      userinfo: json,
    });
  }

  render() {
    const { name, location, bio, avatar_url, blog } = this.state.userinfo || {};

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
  }
}

export default UserClass;
