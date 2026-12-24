import { useState } from "react";
import { Link } from "react-router";

const emptyForm = { name: "", phone: "", pickupTime: "" };

export default function Cart({ cart, onIncrease, onDecrease, onRemove, onPlaceOrder }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(null);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  function change(e) {
    const { name, value } = e.target;
    setForm(old => ({ ...old, [name]: value }));
    setErrors(old => ({ ...old, [name]: "" }));
  }
  function submit(e) {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Name is required.";
    if (!/^\d{9,10}$/.test(form.phone.trim())) next.phone = "Phone must contain 9 to 10 digits.";
    if (!form.pickupTime) next.pickupTime = "Please choose a pickup time.";
    setErrors(next);
    if (Object.keys(next).length === 0 && cart.length > 0) {
      setSuccess({ name: form.name.trim(), time: form.pickupTime });
      setForm(emptyForm);
      onPlaceOrder();
    }
  }

  // Confirmation is checked before the empty-cart condition because a valid order clears the cart.
  if (success) return <section className="empty success"><div className="success-mark">✓</div><span className="eyebrow">ORDER CONFIRMED</span>
    <h1>Thank you, {success.name}!</h1><p>Your order will be ready at <strong>{success.time}</strong>.</p>
    <Link className="button" to="/menu">Order more</Link><button className="text-button" onClick={() => setSuccess(null)}>Back to cart</button></section>;

  if (cart.length === 0) return <section className="empty"><div className="empty-icon">🛍️</div><h1>Your cart is empty</h1>
    <p>Add something tasty from the menu to get started.</p><Link className="button" to="/menu">Browse Menu</Link></section>;

  return <section><div className="page-heading"><div><span className="eyebrow">ALMOST THERE</span><h1>Your Cart</h1><p className="muted">{count} item(s) in your order</p></div></div>
    <div className="cart-layout"><div className="cart-list">
      {cart.map(item => <article className="cart-row" key={item.id}><div className="cart-food-icon">{item.icon}</div>
        <div><h2>{item.name}</h2><p className="muted">${item.price.toFixed(2)} each</p><button className="remove" onClick={() => onRemove(item.id)}>Remove</button></div>
        <div className="quantity"><button aria-label={`Decrease ${item.name}`} onClick={() => onDecrease(item.id)}>−</button><span>{item.qty}</span><button aria-label={`Increase ${item.name}`} onClick={() => onIncrease(item.id)}>+</button></div>
        <strong>${(item.price * item.qty).toFixed(2)}</strong></article>)}
      <div className="total"><span>Total</span><strong>${total.toFixed(2)}</strong></div>
    </div>
    <form className="checkout" onSubmit={submit} noValidate><span className="eyebrow">CHECKOUT</span><h2>Pickup details</h2>
      <label>Name<input name="name" value={form.name} onChange={change} placeholder="Your name"/>{errors.name && <small>{errors.name}</small>}</label>
      <label>Phone<input name="phone" value={form.phone} onChange={change} inputMode="numeric" placeholder="9–10 digit phone number"/>{errors.phone && <small>{errors.phone}</small>}</label>
      <label>Pickup time<select name="pickupTime" value={form.pickupTime} onChange={change}><option value="">Choose a time</option><option>11:30</option><option>12:00</option><option>12:30</option></select>{errors.pickupTime && <small>{errors.pickupTime}</small>}</label>
      <div className="total"><span>Amount due</span><strong>${total.toFixed(2)}</strong></div><button className="button full" type="submit">Place Order</button>
    </form></div></section>;
}
