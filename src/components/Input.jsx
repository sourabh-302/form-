import React, { useState } from "react";

function Input() {
  const [year, setYear] = useState("");
  const [result, setResult] = useState("");

  const checkLeapYear = () => {
    const y = Number(year);

    if ((y % 400 === 0) || (y % 4 === 0 && y % 100 !== 0)) {
      setResult("Leap Year");
    } else {
      setResult("Not a Leap Year");   
    }
  };

  return (
    <div>
      <input
        type="number"
        placeholder="Enter year"
        onChange={(e) => setYear(e.target.value)}
        className="border-2 rounded-xl px-4 py-2  "
      />
      <button className="mt-6 bg-black text-white px-6 py-2 rounded-xl " onClick={checkLeapYear}>Check</button>
      <p>{result}</p>
    </div>
  );
}

export default Input;

