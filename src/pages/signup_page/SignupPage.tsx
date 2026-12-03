import { Link } from "react-router";
import "@/pages/signup_page/SignupPage.css";

function SignupPage() {
  return (
    <>
      <h1 className="title">This is a signup page</h1>
      <div className="signup_page">
        <div className="signup_container">
          <div className="signup_content">
            <div className="input_box">
              <input name="name" placeholder="name" />
              <input name="email" placeholder="email" />
              <input name="password" placeholder="password" />
            </div>
            <div className="button_box">
              <Link to={"/"}>
                <button>sign up</button>
              </Link>
              <Link to={"/login"}>
                <button>go to login</button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default SignupPage;
