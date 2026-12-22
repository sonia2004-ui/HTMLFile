import { useState } from "react";

function App() {
  const [show, setShow] = useState(true);

  return (
    <div>
      {show && <h2>This is my content</h2>}

      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"}
      </button>
    </div>
  );
}

export default App;