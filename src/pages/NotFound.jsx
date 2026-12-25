import { Link } from "react-router-dom";

export default function NotFound() {
  return <div className="section"><h1 className="mb-4 text-4xl">Page not found</h1><Link className="underline" to="/">Go to the home page</Link></div>;
}
