import { useState } from "react";
import FoodCard from "../components/FoodCard.jsx";

export default function Menu({ menu, onAddToCart }) {
  const [search, setSearch] = useState("");
  const filtered = menu.filter(food => food.name.toLowerCase().includes(search.trim().toLowerCase()));
  return <section><div className="page-heading"><div><span className="eyebrow">WHAT'S COOKING?</span><h1>Our Menu</h1><p className="muted">Choose something delicious for your break.</p></div>
    <input className="search" type="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search food..." aria-label="Search food"/></div>
    {filtered.length ? <div className="grid">{filtered.map(food => <FoodCard key={food.id} food={food} onAddToCart={onAddToCart}/>)}</div> :
      <div className="empty"><h2>No food found</h2><p>Try another food name.</p></div>}
  </section>;
}
