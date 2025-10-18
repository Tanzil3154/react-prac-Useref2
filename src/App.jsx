import React, { useRef } from "react";

const App = () => {
  let myheadLine=useRef(); // সরাসরি variable

  const change = () => {
    myheadLine.innerText = "I am happy";
  };

  return (
    <div>
      <h1 ref={(el) => (myheadLine = el)}>Hello</h1>
      <button onClick={change}>Submit</button>

    </div>
  );
};

export default App;
