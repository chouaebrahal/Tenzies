import { useState, useEffect, useRef } from "react";
import "./App.css";
import Die from "./components/Die";
import { useWindowSize } from 'react-use'
import Confetti from "react-confetti";
export default function App() {
  const [dice, setDice] = useState(() => generateNewDiceNumbers());
  const { width, height } = useWindowSize()
  const ref = useRef(null);
  let endGame = false;
  if (
    dice.every((e) => e.isHeld === true) &&
    dice.every((e) => e.value === dice[0].value)
  ) {
    endGame = true;
  }
  useEffect(()=>{
     ref.current.focus()
  },[endGame])
  function generateNewDiceNumbers() {
    return new Array(10)
      .fill(0)
      .map(() => {
        return Math.ceil(Math.random() * 6);
      })
      .map((e, i) => ({ id: i, value: 5, isHeld: false }));
  }
  console.log(generateNewDiceNumbers());

  function dieClicked(id) {
    setDice((oldDice) =>
      oldDice.map((die) =>
        die.id === id ? { ...die, isHeld: !die.isHeld } : die
      )
    );
  }

  const rollDice = () => {
    console.log("role dice");
    if(endGame){
       setDice(generateNewDiceNumbers())
    }else{
      setDice((oldDice) =>
        oldDice.map((die) =>
          die.isHeld ? die : { ...die, value: Math.ceil(Math.random() * 6) }
        )
      );

    }
  };
  const elements = dice.map((die) => (
    <Die
      key={die.id}
      value={die.value}
      isHeld={die.isHeld}
      dieClicked={() => dieClicked(die.id)}
      isEnd={endGame}
    />
  ));

  return (
    <main className="main">
      {endGame ? <Confetti width={width} height={height} /> : null}
      <div  className="container">
        {endGame ? (
          <div className="congratulations">
            <h3>🎉 Congratulations!</h3>
            <p>
              You nailed it — game complete! Ready to roll again and beat your
              best? Let’s play! 🎲🔥
            </p>
          </div>
        ) : (
          <div>
            <h3>Tenzies</h3>
            <p>
              Roll until all dice are the same. Click each die to freeze it at
              its current value between rolls.
            </p>
          </div>
        )}

        <div className="dices-container">{elements}</div>
        <button ref={ref}  className="rolle-btn" onClick={rollDice}>
          {!endGame ? "Roll" : "New Game"}
        </button>
      </div>
    </main>
  );
}
