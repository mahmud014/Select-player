import React, { use } from "react";

const AvailablePlayers = ({ playersPromise }) => {
  const playerData = use(playersPromise);
  console.log(playersPromise);
  return (
    <div>
      <h1>hello</h1>
    </div>
  );
};

export default AvailablePlayers;
