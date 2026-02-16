import { useState, useEffect } from "react";

function StopWatch() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let timer;
    if (isRunning) {
      timer = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer); //unmount
  }, [isRunning]);

  function start() {
    setIsRunning(true);
  }

  function stop() {
    setIsRunning(false);
  }

  function reset() {
    setIsRunning(false);
    setSeconds(0);
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{seconds}s</h1>
      <button onClick={start} style={{ background: "green", marginRight: "5px" }}>
        Start
      </button>
      <button onClick={stop} style={{ background: "red", marginRight: "5px" }}>
        Stop
      </button>
      <button onClick={reset} style={{ background: "yellow" }}>
        Reset
      </button>
    </div>
  );
}

export default StopWatch;




// // with pause 
// import { useState, useEffect } from "react";

// function StopWatch() {
//   const [seconds, setSeconds] = useState(0);
//   const [isRunning, setIsRunning] = useState(false);
//   const [isPaused, setIsPaused] = useState(false);

//   useEffect(() => {
//     let timer;
//     if (isRunning && !isPaused) {
//       timer = setInterval(() => {
//         setSeconds((prev) => prev + 1);
//       }, 1000);
//     }
//     return () => clearInterval(timer);
//   }, [isRunning, isPaused]);

//   function start() {
//     setIsRunning(true);
//     setIsPaused(false);
//   }

//   function pause() {
//     setIsPaused(true);
//   }

//   function resume() {
//     setIsPaused(false);
//   }

//   function reset() {
//     setIsRunning(false);
//     setIsPaused(false);
//     setSeconds(0);
//   }

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h1>{seconds}s</h1>
//       {!isRunning ? (
//         <button onClick={start} style={{ background: "green", marginRight: "5px" }}>
//           Start
//         </button>
//       ) : !isPaused ? (
//         <button onClick={pause} style={{ background: "orange", marginRight: "5px" }}>
//           Pause
//         </button>
//       ) : (
//         <button onClick={resume} style={{ background: "blue", marginRight: "5px" }}>
//           Resume
//         </button>
//       )}
//       <button onClick={reset} style={{ background: "yellow" }}>
//         Reset
//       </button>
//     </div>
//   );
// }

// export default StopWatch;
