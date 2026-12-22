import { useState } from "react";

function App() {
  const [text, setText] = useState("Hello React");

  return (
    <div>
      <h1>{text}</h1>

      <button onClick={() => setText("Welcome to React")}>
        Change Text
      </button>
    </div>
  );
}

export default App;