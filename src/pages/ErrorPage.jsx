import { Link } from "react-router-dom";
import useSeo from "../hooks/useSeo";

const ErrorPage = () => {
  useSeo();
  return (
  <main className="grid min-h-screen place-items-center px-5 text-center">
    <div>
      <p className="dim">404</p>
      <h1 className="display mt-2 text-5xl md:text-7xl">
        This page <span className="accent">isn’t here</span>.
      </h1>
      <Link to="/" className="pill pill-primary mt-8">
        Back to the portfolio
      </Link>
    </div>
  </main>
  );
};

export default ErrorPage;
