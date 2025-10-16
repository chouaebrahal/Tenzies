import "../App.css";
import { useState } from "react";

const Die = ({ value, isHeld, dieClicked ,isEnd}) => {
  const [clicked, setClicked] = useState(false);
  function handleClick() {
    setTimeout(() => {
      setClicked((prev) => !prev);
    }, 200);
    setClicked((prev) => !prev);
    dieClicked();
  }

  return (
    <button
      disabled={isEnd}
      onClick={handleClick}
      className={`die ${clicked ? "clicked" : "unclicked"}`}
      style={{ backgroundColor: isHeld ? "rgba(89, 227, 145, 1)" : "#fff" }}
    >
      {value}
    </button>
  );
};

export default Die;
