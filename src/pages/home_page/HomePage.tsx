import { Link } from "react-router";
import "@/pages/home_page/HomePage.css";

function HomePage() {
  return (
    <>
      <h1 className="title">This is a home page</h1>
      <div className="home_page">
        <Link to={"/login"}>
          <button>Go to login</button>
        </Link>
      </div>
    </>
  );
}
export default HomePage;
