import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./pages/Home";
import Drawing from "./pages/Drawing";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:code" element={<Drawing />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
