import { useEffect, useState } from "react";

const User = () => {
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    fetchUserInfo();
  }, []);

  const fetchUserInfo = async () => {
    const data = await fetch(
      "https://api.github.com/users/aakankshabirajdar22",
    );

    const json = await data.json();

    console.log(json);

    setUserInfo(json);
  };

  if (userInfo === null) {
    return <h2>Loading...</h2>;
  }

  const {
    avatar_url,
    name,
    login,
    location,
    bio,
    public_repos,
    followers,
    following,
  } = userInfo;

  return (
    <div className="user-card">
      <img src={avatar_url} alt={name} width="180" />

      <h2>{name}</h2>

      <h3>@{login}</h3>

      <p>{bio}</p>

      <h4>📍 {location}</h4>

      <h4>Repositories : {public_repos}</h4>

      <h4>Followers : {followers}</h4>

      <h4>Following : {following}</h4>
    </div>
  );
};

export default User;
