import { BrowserRouter, Routes, Route } from "react-router-dom";

import Homepage from "./pages/Homepage";
import Process from "./pages/Process";
import Featured from "./pages/featured";
import Catalogue from "./pages/catalogue";
import Services from "./pages/services";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import About from "./pages/about";


import "./App.css";

function Home() {
  return (
    <>
      <Navbar />
      <Homepage />
      <Process />
      <Featured />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogue" element={<Catalogue />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;