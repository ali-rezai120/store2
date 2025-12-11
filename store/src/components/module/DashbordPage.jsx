import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { TailSpin } from "react-loader-spinner";
import { TiHome } from "react-icons/ti";
import { MdLogout, MdEmail } from "react-icons/md";
import { FaUser, FaPhoneAlt } from "react-icons/fa";
import { FaPaperclip, FaLocationDot } from "react-icons/fa6";
import { getCookie } from "../../utils/cookie";
import styles from "./DashbordPage.module.css";
import { getData } from "../../utils/httpReq";
import toast, { Toaster } from "react-hot-toast";

function DashbordPage() {
  const [users, setUsers] = useState([]);
  const [loader, setLoader] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const init = getCookie();
    if (!init) navigate("/login");

    const fechUsers = async () => {
      try {
        setLoader(true);
        const users = await getData("users");
        setUsers(users);
        setLoader(false);
      } catch (error) {
        toast.error("Not found user");
      }
    };
    fechUsers();
  }, []);

  const logoutHandler = () => {
    document.cookie = `token=; max-age=0`;
    navigate("/")
  }

  return (
    <>
      <header>
        <h3>Store</h3>
        <div className={styles.acount}>
          <Link to="/">
            Home
            <TiHome />
          </Link>
          <button onClick={logoutHandler} className={styles.logout}>
            Logout
            <MdLogout />
          </button>
        </div>
      </header>
      <main>
        <h1>Users List:</h1>
        <div className={styles.container}>
          {loader ? (
            <TailSpin
              visible={true}
              height="200"
              width="200"
              color="#2465f7"
              ariaLabel="tail-spin-loading"
              radius="1"
              wrapperStyle={{}}
              wrapperClass=""
            />
          ) : (
            <>
              {users.map((user) => (
                <div className={styles.card} key={user.id}>
                  <h3>{user.id}</h3>
                  <div>
                    <p>
                      <FaUser /> Name:
                    </p>
                    <span>
                      {user.name.firstname} {user.name.lastname}
                    </span>
                  </div>
                  <div>
                    <p>
                      <FaPaperclip /> Username:
                    </p>
                    <span>{user.username}</span>
                  </div>
                  <div>
                    <p>
                      <MdEmail /> Email:
                    </p>
                    <span>{user.email}</span>
                  </div>
                  <div>
                    <p>
                      <FaPhoneAlt /> Phone:
                    </p>
                    <span>{user.phone}</span>
                  </div>
                  <div>
                    <p>
                      <FaLocationDot /> Address:
                    </p>
                    <span>
                      {user.address.city} - {user.address.street} - {user.address.zipcode}
                    </span>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </main>
      <Toaster />
    </>
  );
}

export default DashbordPage;
