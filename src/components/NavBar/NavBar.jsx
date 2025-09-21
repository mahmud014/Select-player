import React from "react";
import navImg from "../../assets/logo.png";
import dollerImg from "../../assets/dollar.png";
const NavBar = () => {
  return (
    <div className="navbar max-w-[1320px] mx-auto">
      <div className="flex-1">
        <a className="text-xl">
          <img className="w-15 h-15" src={navImg} alt="" />
        </a>
      </div>
      <div className="flex gap-12 items-center">
        <div className="flex gap-8">
          <a href="">Home</a>
          <a href="">Fixture</a>
          <a href="">Teams</a>
          <a href="">Schedules</a>
        </div>
        <div>
          <button className="flex gap-2">
            <span>0</span>
            <span>Coin</span>
            <span>
              <img className="w-7 h-7" src={dollerImg} alt="" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
