import { Suspense, useState } from "react";
import "./App.css";
import AvailablePlayers from "./components/AvailablePlayers/AvailablePlayers";

import NavBar from "./components/NavBar/NavBar";
import SelectedPlayers from "./components/SelectedPlayers/SelectedPlayers";
import { toast, ToastContainer } from "react-toastify";

const fetchPlayers = async () => {
  const res = await fetch("/Players.json");
  return res.json();
};
const playersPromise = fetchPlayers();

function App() {
  const [toggle, setToggle] = useState(true);
  const [availableBalance, setAvailableBalance] = useState(6000000);
  const [purchasePlayer, setPurchasePlayer] = useState([]);

  const removePlayers = (removePlayer) => {
    const playerPrice = parseInt(removePlayer.price.replace(/[^0-9.]/g, ""));
    const filterData = purchasePlayer.filter(
      (player) => player["player-name"] !== removePlayer["player-name"]
    );
    setPurchasePlayer(filterData);
    toast(`${removePlayer["player-name"]} Removed`);
    setAvailableBalance(availableBalance + playerPrice);
  };

  return (
    <>
      <NavBar availableBalance={availableBalance}></NavBar>

      <div className="max-w-[1320px] mx-auto flex justify-between items-center">
        <h1 className="font-bold text-2xl">
          {toggle == !false
            ? "Available Players"
            : `Selected players(${purchasePlayer.length}/6)`}
        </h1>
        <div>
          <button
            onClick={() => setToggle(true)}
            className={`py-2 px-5 cursor-pointer border border-gray-200 border-r-0 rounded-l-2xl ${
              toggle === true ? "bg-lime-300" : ""
            }`}
          >
            Available
          </button>
          <button
            onClick={() => setToggle(false)}
            className={`py-2 px-5 cursor-pointer border border-gray-200 border-l-0 rounded-r-2xl ${
              toggle === false ? "bg-lime-300" : ""
            }`}
          >
            Selected <span>({purchasePlayer.length})</span>
          </button>
        </div>
      </div>

      {toggle === true ? (
        <Suspense
          fallback={<span className="loading loading-ring loading-xl"></span>}
        >
          <AvailablePlayers
            purchasePlayer={purchasePlayer}
            setPurchasePlayer={setPurchasePlayer}
            availableBalance={availableBalance}
            setAvailableBalance={setAvailableBalance}
            playersPromise={playersPromise}
          ></AvailablePlayers>
        </Suspense>
      ) : (
        <SelectedPlayers
          removePlayers={removePlayers}
          purchasePlayer={purchasePlayer}
        ></SelectedPlayers>
      )}
      <ToastContainer />
    </>
  );
}

export default App;
