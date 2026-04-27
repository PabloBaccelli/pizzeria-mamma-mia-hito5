import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./js/components/Navbar";
import Footer from "./js/components/Footer";

import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Login from "./pages/LoginPage";
import Register from "./pages/RegisterPage";
import Pizza from "./pages/Pizza";

import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/pizza/p001" element={<Pizza />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/404" element={<NotFound />} />

        {/* Ruta catch-all */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;