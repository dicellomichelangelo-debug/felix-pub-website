import { Routes, Route } from "react-router-dom";
import AppNavbar from "./components/AppNavbar";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Birre from "./pages/Birre";
import Contatti from "./pages/Contatti";

function App() {
  return (
    <>
      <AppNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/birre" element={<Birre />} />
        <Route path="/contatti" element={<Contatti />} />
      </Routes>
    </>
  );
}

export default App;
