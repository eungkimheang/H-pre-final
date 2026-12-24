import { Link, useParams } from "react-router";

export default function FoodDetail({ menu, onAddToCart }) {
  const { id } = useParams();
  const food = menu.find(item => item.id === Number(id));
  if (!food) return <section className="empty"><h1>Item not found</h1><Link className="button" to="/menu">Back to Menu</Link></section>;
  return <section className="detail"><div className="detail-icon">{food.icon}</div><div>
    <Link to="/menu">← Back to menu</Link><p className="eyebrow">{food.category}</p><h1>{food.name}</h1>
    <h2>${food.price.toFixed(2)}</h2><p>{food.description}</p>
    {!food.available && <p className="sold">Sold Out</p>}
    <button className="button" disabled={!food.available} onClick={() => onAddToCart(food)}>Add to Cart</button>
  </div></section>;
}
