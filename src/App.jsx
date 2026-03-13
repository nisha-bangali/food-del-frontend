import { Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Footer from "./components/Footer"
import { useState } from "react";
import LoginPopup from "./components/LoginPopup";
import Cart from "./pages/Cart";
import PlaceOrder from "./pages/PlaceOrder";
import Verify from "./pages/verify";
import MyOrders from "./pages/MyOrders";


function App() {
  const[isLoginPopupOpen, setIsLoginPopupOpen] = useState(false);

  return (
    <>
     {
      isLoginPopupOpen ? <LoginPopup setIsLoginPopupOpen={setIsLoginPopupOpen}/>: <></>
     }
      <div className="App">
        <Navbar setIsLoginPopupOpen={setIsLoginPopupOpen}/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/placeorder" element={<PlaceOrder />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/myorders" element={<MyOrders />} />
        </Routes>
      </div>
      <Footer />
    </>
  )
}

export default App
