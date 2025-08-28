import { useState } from "react";
import "./App.css";
import Heading from "./components/common/typography/typography";

function App() {
  return (
    <>
      <div>
        <h1 className="text-3xl font-bold underline">Hello</h1>
        <Heading />
      </div>
    </>
  );
}

export default App;
