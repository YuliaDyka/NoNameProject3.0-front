import { Link } from "react-router";
import "@/pages/home_page/HomePage.css";

function HomePage() {
  return (
    <>
      <header>
        <div className="navbar_container">
          <div className="left">
            <h3 className="logo">NoName</h3>
            <a
              href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
              className="navbar_link"
              target="_blank"
            >
              Головна
            </a>
            <a
              href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
              className="navbar_link"
              target="_blank"
            >
              Кабінет
            </a>
          </div>
          <div className="right">
            <Link to={"/login"} className="btn">
              <button>log out</button>
            </Link>
          </div>
        </div>
      </header>
      <div className="home_page">
        <div className="home_content">
          <Link to={"/movies"}>
            <button>movies</button>
          </Link>
          <button className="btn_temp" title="comming soon...">
            shows
          </button>
          <button className="btn_temp" title="comming soon...">
            books
          </button>
        </div>
      </div>
    </>
  );
}
export default HomePage;
