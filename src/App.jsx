import { useState } from "react";
import "./App.css";

function App() {
  const [formType, setFormType] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  // function changeTypeHandler(type) {
  //   setFormType(type);
  // }
  // function usernameHandler(userName) {
  //   setUsername(userName);
  // }
  // function passwordHandler(pass) {
  //   setPassword(pass);
  // }
  // function emailHandler(newEmail) {
  //   setEmail(newEmail);
  // }
  function loginHandler(event) {
    event.preventDefault();
  }

  return (
    <div className="login-page">
      <div className="form">
        {formType === "login" ? (
          <form className="login-form " onSubmit={loginHandler}>
            <input
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              type="text"
              placeholder="username"
            />
            <input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              type="password"
              placeholder="password"
            />
            <button type="submit">login</button>
            <p className="message">
              Not registered?{" "}
              <a onClick={() => setFormType("register")} href="#">
                Create an account
              </a>
            </p>
          </form>
        ) : (
          <form className="register-form">
            <input
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              type="text"
              placeholder="name"
            />
            <input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              type="password"
              placeholder="password"
            />
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              type="text"
              placeholder="email address"
            />
            <button>create</button>
            <p className="message">
              Already registered?{" "}
              <a onClick={() => setFormType("login")} href="#">
                Sign In
              </a>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export default App;
