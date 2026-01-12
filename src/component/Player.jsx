import { useState } from "react";

const Player = () => {
  const playerStyle = {
    border: "2px solid green",
    padding: "20px",
    margin: "20px",
    color: "green",
  };
  const [runs, setRuns] = useState(0);
  const singleRun = () => {
    const newRuns = runs + 1;
    setRuns(newRuns);
  };
  const fourRuns = () => {
    const newRuns = runs + 4;
    setRuns(newRuns);
  };
  const sixRuns = () => {
    const newRuns = runs + 6;
    setRuns(newRuns);
  };

  return (
    <div style={playerStyle}>
      <h1>Player Score : {runs}</h1>
      <button onClick={singleRun}>Singel</button>
      <button onClick={fourRuns}>Four</button>
      <button onClick={sixRuns}>Six</button>
    </div>
  );
};

export default Player;
