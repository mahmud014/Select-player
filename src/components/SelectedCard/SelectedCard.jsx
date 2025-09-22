import React from "react";

const SelectedCard = ({ player, removePlayers }) => {
  const handleRemoved = () => {
    removePlayers(player);
  };
  return (
    <div className="flex justify-between  items-center rounded-xl mt-5 p-2 border border-gray-300">
      <div className="flex items-center gap-4">
        <img
          className="w-12 object-cover rounded-xl"
          src={player["player-img"]}
          alt=""
        />
        <div>
          <h1 className="text-xl font-semibold">{player["player-name"]}</h1>
          <p className="text-gray-500">{player["batting-style"]}</p>
        </div>
      </div>
      <div>
        <img
          onClick={handleRemoved}
          className="w-8 h-8 cursor-pointer"
          src="https://i.ibb.co.com/SD3GTBB9/delete.png"
          alt=""
        />
      </div>
    </div>
  );
};

export default SelectedCard;
