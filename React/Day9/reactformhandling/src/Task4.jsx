import { useState } from "react";

function App() {
  const [search, setSearch] = useState("");

  return (
    <div>
      <h2>Search Input</h2>

      <input
        type="text"
        placeholder="Search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <p>You are searching for: {search}</p>
    </div>
  );
}

export default App;