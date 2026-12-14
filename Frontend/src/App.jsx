import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Components/HomeComponents/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import RobotAssistant from "./Components/RobotAssistant";
import Contact from "./Pages/Contact";
import About from "./Pages/About";
function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
      </Routes>

      <Footer />
      <RobotAssistant />
    </BrowserRouter>
  );
}

export default App;