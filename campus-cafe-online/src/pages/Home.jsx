import { useNavigate } from "react-router";

export default function Home() {
  const navigate = useNavigate();
  return <section className="hero"><div><span className="eyebrow">FRESH • QUICK • CAMPUS-FRIENDLY</span>
    <h1>Your campus café,<br/><em>just a few clicks away.</em></h1>
    <p>Browse today's menu, add your favourites to the cart, and place your order before you arrive.</p>
    <button className="button large" onClick={() => navigate("/menu")}>Order Now →</button></div>
    <div className="hero-art">🍛<span>🧋</span></div></section>;
}
