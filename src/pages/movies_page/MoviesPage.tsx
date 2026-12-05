import "@/pages/movies_page/MoviesPage.css";
import { Link } from "react-router";

function MoviesPage() {
  return (
    <>
      <header>
        <div className="navbar_container">
          <h3>movies</h3>
          <div className="home_link">
            <Link to={"/"}>
              <button>home</button>
            </Link>
          </div>
        </div>
      </header>
      <div className="movies_page">
        <div>
          <button className="add_movie">+</button>
        </div>
      </div>
    </>
  );
}
export default MoviesPage;
