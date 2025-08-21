import { useState, useMemo } from "react";

import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [num, setNum] = useState(4);
  const Factorial = (n) => {
    console.log("factorial called!");
    if (n <= 0) return 1;
    return n * Factorial(n - 1);
  };

  const fact = useMemo(() => Factorial(num), [num]);

  return (
    <>
      <h2>
        Fact of {num} is: {fact}
      </h2>
      <button type="button" onClick={() => setNum(num + 1)}>
        Increment Number
      </button>
      <hr />
      <h2> Count is: {count} </h2>
      <button type="button" onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </>
  );
}

export default App;
