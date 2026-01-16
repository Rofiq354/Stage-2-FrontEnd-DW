import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
// import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Products from "./pages/Products";
import { CartPage } from "./pages/Cart";
import { CartProvider } from "./contexts/CartProvider";
import { ProductDetail } from "./pages/ProductDetail";
import ProductLists from "./pages/ProductLists";

function App() {
  return (
    <>
      <CartProvider>
        <BrowserRouter>
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />}>
              <Route index element={<ProductLists />} />
              <Route path="cart" element={<CartPage />} />
              <Route path=":productId" element={<ProductDetail />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </>
  );
}

export default App;
