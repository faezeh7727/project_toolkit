/** @format */

import { useState } from "react";
import ShowProjectButton from "./components/ShowProjectsButton";
import Home from "./components/Home";

function App() {
  const [showProjects, setShowProjects] = useState(false);

  return (
    <>
      {showProjects ? (
        <Home />
      ) : (
        <ShowProjectButton
          onShowProjects={() => setShowProjects(true)}
        />
      )}
    </>
  );
}

export default App;

