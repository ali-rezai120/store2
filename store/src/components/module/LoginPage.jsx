import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { Toaster } from "react-hot-toast";

import { postData } from "../../utils/httpReq";
import { getCookie, setCookie } from "../../utils/cookie";
import validateFrom from "../../utils/validation";
import styles from "./LoginPage.module.css";

function LoginPage() {
  const [username, setName] = useState("mor_2314");
  const [password, setPassword] = useState("83r5^_");

  const navigate = useNavigate();

  useEffect(() => {
    const init = getCookie();

    if (init) navigate("/");
  }, []);

  const clickHandler = async (e) => {
    e.preventDefault();

    const validation = validateFrom(username, password);
    if (!validation) return;

    const res = await postData("auth/login", { username, password });
    setCookie(res.token);
    navigate("/");
  };

  return (
    <div className={styles.container}>
      <h2>Login</h2>
      <form>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" onClick={clickHandler}>
          Login
        </button>
      </form>
      <Link to="/store">
        <FaArrowLeft />
        <p>back</p>
      </Link>
      <Toaster />
    </div>
  );
}

export default LoginPage;
