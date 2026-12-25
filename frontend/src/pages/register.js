import { useRef, useState } from "react";

function Register() {
  const usernameInput = useRef(null);
  const passwordInput = useRef(null);
  const confirmPasswordInput = useRef(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  function handleRegister() {
    const enteredPassword = passwordInput.current.value;
    const enteredConfirmPassword = confirmPasswordInput.current.value;

    if (enteredPassword !== enteredConfirmPassword) {
      setPasswordError("The passwords do not match!");
      return;
    }

    if (/[^0-9A-Za-z_!@#$%^&*]/.test(enteredPassword)) {
      setPasswordError("The password must contain only numbers, letters or special characters(!, @, #, $, %, ^, &, *)!");
      return;
    }

    setPasswordError("");
    setUsername(usernameInput.current.value);
    setPassword(enteredPassword);
  }

  return (
    <header className="App-header">
      <p className="BlackText">
        <b>Register</b>
      </p>
      <input ref={usernameInput} className="loginInput" type="text" placeholder="Username" />
      <input ref={passwordInput} className="loginInput" type="password" placeholder="Password" />
      <input ref={confirmPasswordInput} className="loginInput" type="password" placeholder="Confirm Password" />
      <button className="BlackText" type="button" onClick={handleRegister}>Register</button>
      {passwordError && (<p style={{ color: "red" }}>{passwordError}</p> )}
      <p className="BlackText">
        Already have an account? <a className="BlackText" href="/login">Log in</a>
      </p>
    </header>
  );
}

export default Register;
