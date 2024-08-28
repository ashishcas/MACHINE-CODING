import { useState, useRef } from "react";

const Timer = () => {
  const [second, setSeconds] = useState("00:00");
  const [pause, setPaused] = useState(true);
  const [timeout, setTimeout] = useState(null);
    // const timeout = useRef(null);
//   let timeout = null;

  const formatter = (totalSeconds) => {
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;
    console.log(minutes, seconds);
    let minString = `${minutes}`.padStart(2, "0");
    let secondsString = `${seconds}`.padStart(2, "0");

    return `${minString}:${secondsString}`;
  };
  const timeHandler = () => {
    let timeoutTemp = setInterval(() => {
      setSeconds(function (prev) {
        let temp = prev.split(":");
        let minutes = parseInt(temp[0]);
        let seconds = parseInt(temp[1]);
        let total = minutes * 60 + seconds + 1;
        console.log(total);
        return formatter(total);
      });
    }, [1000]);
    setTimeout(timeoutTemp)
    console.log({timeout});
    setPaused(false);
  };

  const clearTimer = () => {
    console.log({timeout})
    clearInterval(timeout);
    setPaused(true);
  };
  const resetInterval = () => {
    clearInterval(timeout);
    // setTime("00:00");
    setSeconds("00:00");
    setPaused(false);
  };
  return (
    <>
      <div>{second}</div>
      <button onClick={timeHandler}>Start</button>

      {pause ? (
        <button onClick={resetInterval}>Reset</button>
      ) : (
        <button onClick={clearTimer}>Pause</button>
      )}
    </>
  );
};

export default Timer;
