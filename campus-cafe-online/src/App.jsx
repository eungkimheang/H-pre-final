import { useState } from "react";
import { Route, Routes } from "react-router";
import { menu } from "./data/menu.js";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Menu from "./pages/Menu.jsx";
import FoodDetail from "./pages/FoodDetail.jsx";
import Cart from "./pages/Cart.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  const [cart, setCart] = useState([]);
  function addToCart(food) {
    if (!food.available) return;
    setCart(current => {
      const found = current.find(item => item.id === food.id);
      return found
        ? current.map(item => item.id === food.id ? { ...item, qty: item.qty + 1 } : item)
        : [...current, { ...food, qty: 1 }];
    });
  }
  function increase(id) {
    setCart(current => current.map(item => item.id === id ? { ...item, qty: item.qty + 1 } : item));
  }
  function decrease(id) {
    setCart(current => current.map(item => item.id === id ? { ...item, qty: item.qty - 1 } : item).filter(item => item.qty > 0));
  }
  function remove(id) { setCart(current => current.filter(item => item.id !== id)); }

  return <div className="app"><Navbar cart={cart}/><main className="container"><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/menu" element={<Menu menu={menu} onAddToCart={addToCart}/>}/>
    <Route path="/menu/:id" element={<FoodDetail menu={menu} onAddToCart={addToCart}/>}/>
    <Route path="/cart" element={<Cart cart={cart} onIncrease={increase} onDecrease={decrease} onRemove={remove} onPlaceOrder={() => setCart([])}/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Routes></main><footer>Made fresh for your campus day ☕</footer></div>;
}
