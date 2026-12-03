import { Link } from "react-router";
import "@/pages/login_page/LoginPage.css";

function LoginPage() {
  return (
    <>
      <h1 className="title">This is a login page</h1>
      <div className="login_page">
        <div className="login_container">
          <div className="login_content">
            <div className="input_box">
              <input name="email" placeholder="email" />
              <input name="password" placeholder="password" />
            </div>
            <div className="button_box">
              <Link to={"/"}>
                <button>log in</button>
              </Link>
              <Link to={"/signup"}>
                <button>go to sing up</button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default LoginPage;
