import { Link } from "react-router-dom";
import Container from "./Container";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-200 bg-slate-50 py-8">
      <Container className="flex flex-col items-center gap-3 text-center text-sm text-slate-600 sm:flex-row sm:justify-between sm:text-left">
        <p>Nepal Explorer &mdash; Explore &bull; Discover &bull; Travel</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link to="/terms" className="hover:text-brand-700 hover:underline">
            Terms &amp; Conditions
          </Link>
          <span>&copy; {year} All rights reserved</span>
        </div>
      </Container>
    </footer>
  );
}
