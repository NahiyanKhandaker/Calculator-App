import { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(0);
  const [operator, setOperator] = useState(null);
  const [expression, setExpression] = useState("");

  const handleNumber = (num) => {
    setInput((prev) => prev + num);
  };

  const handleDecimal = () => {
    if (!input.includes(".")) {
      setInput((prev) => (prev === "" ? "0." : prev + "."));
    }
  };

  const handleOperator = (op) => {
    if (input === "" && result === 0) return;

    if (operator !== null && input !== "") {
      // calculate the pending operation
      const current = Number(input);
      let newResult = result;
      switch (operator) {
        case "+":
          newResult += current;
          break;
        case "-":
          newResult -= current;
          break;
        case "*":
          newResult *= current;
          break;
        case "/":
          newResult /= current;
          break;
        default:
          break;
      }
      setResult(newResult);
      setExpression(`${expression} ${input} ${op}`);
    } else if (input !== "") {
      setResult(Number(input));
      setExpression(`${input} ${op}`);
    } else {
      // if no input, but result exists, just change operator
      setExpression(`${result} ${op}`);
    }
    setOperator(op);
    setInput("");
  };

  const calculate = () => {
    if (input === "" || operator === null) return;

    const current = Number(input);
    let newResult = result;

    switch (operator) {
      case "+":
        newResult += current;
        break;
      case "-":
        newResult -= current;
        break;
      case "*":
        newResult *= current;
        break;
      case "/":
        newResult /= current;
        break;
      default:
        break;
    }

    setExpression(`${expression} ${input} =`);
    setResult(newResult);
    setInput("");
    setOperator(null);
  };

  const backspace = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const resetAll = () => {
    setInput("");
    setResult(0);
    setOperator(null);
    setExpression("");
  };

  return (
    <div className="calculator">
      <h1>Calculator</h1>

      <div className="display">
        <div className="expression">{expression}</div>
        <div className="result">{input || result}</div>
      </div>

      <div className="buttons">
        <button onClick={resetAll} className="wide">AC</button>
        <button onClick={backspace}>⌫</button>
        <button
          className={operator === "/" ? "active" : ""}
          onClick={() => handleOperator("/")}
        >
          /
        </button>

        {[7, 8, 9].map((n) => (
          <button key={n} onClick={() => handleNumber(n)}>{n}</button>
        ))}
        <button
          className={operator === "*" ? "active" : ""}
          onClick={() => handleOperator("*")}
        >
          *
        </button>

        {[4, 5, 6].map((n) => (
          <button key={n} onClick={() => handleNumber(n)}>{n}</button>
        ))}
        <button
          className={operator === "-" ? "active" : ""}
          onClick={() => handleOperator("-")}
        >
          -
        </button>

        {[1, 2, 3].map((n) => (
          <button key={n} onClick={() => handleNumber(n)}>{n}</button>
        ))}
        <button
          className={operator === "+" ? "active" : ""}
          onClick={() => handleOperator("+")}
        >
          +
        </button>

        <button className="wide" onClick={() => handleNumber(0)}>0</button>
        <button onClick={handleDecimal}>.</button>
        <button className="equals" onClick={calculate}>=</button>
      </div>
    </div>
  );
}

export default App;
