import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../auth";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();

    if (username === "anhelina" && password === "123") {
      login();
      navigate("/profile");
    } else {
      setError("Ім'я користувача або пароль введені не вірно");
    }
  };

  return (
    <>
      <h1>Вхід</h1>
      <form onSubmit={onSubmit}>
        <input placeholder="Username" onChange={(e) => setUsername(e.target.value)} />
        <input placeholder="Password" type="password" onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">Увійти</button>
      </form>
      {error && <p style={{color:"red"}}>{error}</p>}
    </>
  );
}
