import React, { use } from "react";
import AvailablePlayer from "./AvailablePlayer";

const AvailablePlayers = ({
  playersPromise,
  setAvailableBalance,
  availableBalance,
  purchasePlayer,
  setPurchasePlayer,
}) => {
  const playerData = use(playersPromise);

  return (
    <div className=" max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
      {playerData.map((player) => (
        <AvailablePlayer
          purchasePlayer={purchasePlayer}
          setPurchasePlayer={setPurchasePlayer}
          availableBalance={availableBalance}
          setAvailableBalance={setAvailableBalance}
          player={player}
        ></AvailablePlayer>
      ))}
    </div>
  );
};

export default AvailablePlayers;
