import { Link } from "react-router";
export default function NotFound() {
  return <section className="empty"><div className="not-found">404</div><h1>Page not found</h1><p>Sorry, this page doesn't exist.</p><Link className="button" to="/">Back to Home</Link></section>;
}
