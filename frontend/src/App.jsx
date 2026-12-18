import { Routes, Route } from "react-router-dom";
import AppNavbar from "./components/AppNavbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Birre from "./pages/Birre";

function App() {
  return (
    <div className="app-shell">
      <AppNavbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/birre" element={<Birre />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
