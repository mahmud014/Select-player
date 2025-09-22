import React, { useState } from "react";
import userImg from "../../assets/user.png";
import flagImg from "../../assets/red-flag.png";
import { toast } from "react-toastify";

const AvailablePlayer = ({
  player,
  setAvailableBalance,
  availableBalance,
  setPurchasePlayer,
  purchasePlayer,
}) => {
  const [isSelected, setIsSelected] = useState(false);

  const handlePlayers = (playerData) => {
    const playerPrice = parseInt(playerData.price.replace(/[^0-9.]/g, ""));
    if (availableBalance < playerPrice) {
      toast("Not Engough Money");
      return;
    }
    if (purchasePlayer.length === 6) {
      toast("Already Six Player Selected");
      return;
    } else {
      setIsSelected(true);
      setAvailableBalance(availableBalance - playerPrice);
    }
    setPurchasePlayer([...purchasePlayer, playerData]);
    toast(`${playerData["player-name"]} selected!`);
  };
  return (
    <div>
      <div className="card bg-base-100 shadow-sm p-4">
        <figure>
          <img
            className="w-[200px] h-[200px]"
            src={player["player-img"]}
            alt={player["player-name"]}
          />
        </figure>
        <div className="mt-4">
          <div className="flex items-center gap-4">
            <img className="h-6 w-6" src={userImg} alt="" />
            <h2 className="card-title">{player["player-name"]}</h2>
          </div>

          <div className="flex justify-between items-center mt-4 border-b border-gray-200 p-2">
            <div className="flex items-center gap-4">
              <img className="h-4 w-4" src={flagImg} alt="" />
              <p>{player["player-country"]}</p>
            </div>
            <button className="btn">{player["playing-role"]}</button>
          </div>

          <div className="flex justify-between items-center mt-2 font-semibold ">
            <h4>Rating</h4>
            <span className="mr-4 ">{player.rating}</span>
          </div>

          <div className="flex justify-between items-center mt-2">
            <h4 className="font-semibold">{player["batting-style"]}</h4>
            <h4>{player["bowling-style"]}</h4>
          </div>
          <div className="flex justify-between items-center">
            <h4 className="font-semibold">
              Price: <span>{player.price}</span>
            </h4>
            <button
              disabled={isSelected}
              onClick={() => {
                handlePlayers(player);
              }}
              className="btn mt-2"
            >
              {isSelected == !true ? "Choose Player" : "Selected"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvailablePlayer;
