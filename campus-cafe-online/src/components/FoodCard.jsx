import { Link } from "react-router";

export default function FoodCard({ food, onAddToCart }) {
  return <article className="food-card">
    <div className="food-icon">{food.icon}</div><div className="food-info">
      <div className="food-title"><h2>{food.name}</h2>{!food.available && <span className="sold">Sold Out</span>}</div>
      <p className="muted">{food.category}</p><strong>${food.price.toFixed(2)}</strong>
      <div className="actions"><Link className="button light" to={`/menu/${food.id}`}>View details</Link>
      <button className="button" disabled={!food.available} onClick={() => onAddToCart(food)}>Add to Cart</button></div>
    </div>
  </article>;
}
