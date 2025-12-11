import { Link } from "react-router-dom";
import { getCookie } from "../../utils/cookie";
import { FiLogIn } from "react-icons/fi";
import { TiHome } from "react-icons/ti";
import styles from "./Layout.module.css";

function Layout({ children }) {
  const init = getCookie();
  return (
    <>
      <header>
        <h3>Store</h3>
        <div className={styles.acount}>
            {init ? (
              <Link to="/dashbord">
                Dashbord
                <TiHome />
              </Link>
            ) : (
              <Link to="/login">
                Login
                <FiLogIn />
              </Link>
            )}
        </div>
      </header>
      <div>{children}</div>
    </>
  );
}

export default Layout;
