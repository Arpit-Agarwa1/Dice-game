import React, { useEffect, useState } from "react";
import rollSound from "/Users/arpitagarwal/Desktop/React/Dice Game/dice-game/src/assets/dice-142528.mp3";
import useSound from "use-sound";

import "./Numbers.css";
// images
import dice1 from "/Users/arpitagarwal/Desktop/React/Dice Game/dice-game/src/assets/1.jpg";
import dice2 from "/Users/arpitagarwal/Desktop/React/Dice Game/dice-game/src/assets/2.jpg";
import dice3 from "/Users/arpitagarwal/Desktop/React/Dice Game/dice-game/src/assets/3.jpg";
import dice4 from "/Users/arpitagarwal/Desktop/React/Dice Game/dice-game/src/assets/4.jpg";
import dice5 from "/Users/arpitagarwal/Desktop/React/Dice Game/dice-game/src/assets/5.jpg";
import dice6 from "/Users/arpitagarwal/Desktop/React/Dice Game/dice-game/src/assets/6.jpg";
import mark from "/Users/arpitagarwal/Desktop/React/Dice Game/dice-game/src/assets/question mark.avif";

export default function Numbers() {
  const [num, setNum] = useState([]);
  const diceImg = [dice1, dice2, dice3, dice4, dice5, dice6];
  const [curretDice, setCurrentDice] = useState([mark]);
  const [sum, setSum] = useState([]);
  const [total, setTotal] = useState([]);
  const [playSound] = useSound(rollSound);

  useEffect(() => {
    let arr = [];
    for (let i = 1; i <= 100; i++) arr.push(i);
    setNum(arr);
  }, []);

  function DiceRollRandom() {
    playSound();
    let index = Math.floor(Math.random() * diceImg.length);
    setSum([...sum, index + 1]);
    setCurrentDice(diceImg[index]);
  }
  useEffect(() => {
    Add(sum);
  }, [sum]);
  //   console.log(sum);

  function Add(sum) {
    let temp = 0;
    for (let i = 0; i < sum.length; i++) {
      temp = temp + sum[i];
    }

    setTotal([...total, temp]);
  }
  console.log(total);

  return (
    <>
      <div className="numbers-container">
        {num.map((value) => (
          <div
            className={`box ${total.includes(value) ? "highlight" : ""}`}
            key={value}
          >
            {value}
          </div>
        ))}
      </div>

      <div className="dice-container">
        <img src={curretDice} alt="Dice" className="dice-img" />

        <div className="btn-group">
          <button className="btn primary" onClick={DiceRollRandom}>
            Click Me
          </button>
          <button className="btn secondary">Undo</button>
        </div>
      </div>
    </>
  );
}
