import React from "react";
import SelectedCard from "../SelectedCard/SelectedCard";

const SelectedPlayers = ({ purchasePlayer, removePlayers }) => {
  return (
    <div className="max-w-[1320px] mx-auto">
      {purchasePlayer.map((player) => (
        <SelectedCard
          removePlayers={removePlayers}
          player={player}
        ></SelectedCard>
      ))}
    </div>
  );
};

export default SelectedPlayers;
