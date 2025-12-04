import { logout } from "../auth";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();

  const exit = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <h1>Профіль</h1>
      <button onClick={exit}>Вийти</button>
    </>
  );
}
