import { useRef, useState } from "react";

function Login() {
  const usernameInput = useRef(null);
  const passwordInput = useRef(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin() {
    setUsername(usernameInput.current.value);
    setPassword(passwordInput.current.value);
  }

  return (
    <header className="App-header">
      <p className="BlackText">
        <b style={{ fontSize: '40px' }}>Login</b>
      </p>
      <input ref={usernameInput} className="loginInput" type="text" placeholder="Username" />
      <input ref={passwordInput} className="loginInput" type="password" placeholder="Password" />
      <button className="BlackText" type="button" onClick={handleLogin}>Login</button>
      <p className="BlackText">
        Don't have an account? <a className="BlackText" href="/register">Register</a>
      </p>
    </header>
  );
}

export default Login;
