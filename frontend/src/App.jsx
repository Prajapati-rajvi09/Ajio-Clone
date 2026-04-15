import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { Men } from "./pages/Men";
import { Dycrud } from "./pages/Dycrud";
import { Fees } from "./pages/Fees";
import Result from "./pages/Result";
import { Women } from "./pages/Women";
import { Kids } from "./pages/Kids";
import { Indie } from "./pages/Indie";
import Attendance from "./pages/Attendance";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import Shopping from "./pages/Shopping";
import AdminLayout from "./pages/AdminLayout";
import AdminDashboard from "./pages/AdminDashboard";
import AdminProducts from "./pages/AdminProducts";
import AdminUsers from "./pages/AdminUsers";
import Checkout from "./pages/Checkout";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Men" element={<Men />} />
          <Route path="/Dycrud" element={<Dycrud />} />
          <Route path="/Fees" element={<Fees />} />
          <Route path="/Result" element={<Result />} />
          <Route path="/Women" element={<Women />} />
          <Route path="/Kids" element={<Kids />} />
          <Route path="/Indie" element={<Indie />} />
          <Route path="/Attendance" element={<Attendance />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/shopping" element={<Shopping />} />
          <Route path="/checkout" element={<Checkout />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="users" element={<AdminUsers />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}


export default App;
