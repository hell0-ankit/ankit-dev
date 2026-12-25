import { useEffect } from "react";
import { site } from "../data/site";

// Shared page wrapper that also sets the browser tab title
export default function Page({ title, children }) {
  useEffect(() => { document.title = `${title} | ${site.name}`; }, [title]);
  return children;
}
