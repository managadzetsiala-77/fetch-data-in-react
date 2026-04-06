// import { useEffect, useState } from "react";

// function App() {
//   const [advice, setAdvice] = useState([]);
//   async function getData() {
//     const response = await fetch("https://api.adviceslip.com/advice");
//     const data = await response.json();
//     setAdvice(data.slip);
//   }

//   useEffect(() => {
//     getData();
//   }, []);

//   console.log(advice);

//   return (
//     <>
//       <h1>{advice.advice}</h1>
//       <button onClick={getData} className="p-3 border-2 bg-amber-700 coor">get new advice</button>
//     </>
//   );
// }

// export default App;
import { useEffect } from "react";
import { useState } from "react";

function App() {
  // let count = 0;
  // function useUser(initialValue) {
  //   let name = initialValue
  //   let changeName = (newValue) => {
  //     this.name =changeName
  //   }
  //   return {name, changeName}
  // }
  // const {name, changeName} = useUser(changeName)

  const [count, setCount] = useState(0);
  const [advice, setAdvice] = useState([]);
  const [adviceCounter, setAdviceCounter] = useState(-1);
  const [isLoaring, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  function handleIncrease() {
    setCount((prev) => prev + 1);
  }

  function handleDecrease() {
    // რომ არ გადავიდეს მინუსში
    setCount((prev) => (prev > 1 ? prev - 1 : 0));
  }
  function handleReset() {
    setCount(0);
  }
  async function getData() {
    setIsLoading(true);
    setError("");
    try {
      const response = await fetch("https://api.adviceslip.com/advice");
      if (!response.ok) {
        throw new Error("Can`t fatch data!");
      }
      const data = await response.json();
      setAdvice(data.slip);
      setIsLoading(false);
      setAdviceCounter((prev) => prev + 1);
    } catch (error) {
      setError(error.message);
    }
  }

  //მონაცემის წამოღების ფუნქციონალი
  useEffect(function () {
    getData();
  }, []);

  console.log(advice);

  return (
    <>
      <h2>this is count: {count}</h2>
      <button onClick={handleIncrease} className="p-3 border-2">
        increase
      </button>
      <button onClick={handleDecrease} className="p-3 border-2 ml-3">
        decrease
      </button>
      <button onClick={handleReset} className="p-3 border-2 mb-3 ml-3">
        reset
      </button>
      {error && <h2>{error}</h2>}
      {!error && isLoaring && <h2>Loading...</h2>}
      {!error && !isLoaring && <h2>{advice.advice}</h2>}
      {/* {isLoaring ? <h2>Loading ...</h2> : <h2>{advice.advice}</h2>} */}

      <button onClick={getData} className="p-3 border-2">
        get new advice
      </button>
      <h3>you have read {adviceCounter} device</h3>
    </>
  );
}

export default App;
