import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./Header.module.css";

const Header = () => {
  const [activeTab, setActiveTab] = useState("Home");
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/") {
      setActiveTab("Home");
    } else if (location.pathname === "/add") {
      setActiveTab("AddContact");
    } else if (location.pathname === "/about") {
      setActiveTab("About");
    } else {
      setActiveTab("");
    }
  }, [location]);

  return (
    <div className={styles.header}>
      <p className={styles.logo}>Contact App</p>
      <div className={styles.headerRight}>
        <Link to="/">
          <p
            data-tab="Home"
            className={activeTab === "Home" ? styles.active : ""}
            onClick={() => setActiveTab("Home")}
          >
            Home
          </p>
        </Link>
        <Link to="/add">
          <p
            data-tab="AddContact"
            className={activeTab === "AddContact" ? styles.active : ""}
            onClick={() => setActiveTab("AddContact")}
          >
            Add Contact
          </p>
        </Link>
        <Link to="/about">
          <p
            data-tab="About"
            className={activeTab === "About" ? styles.active : ""}
            onClick={() => setActiveTab("About")}
          >
            About
          </p>
        </Link>
      </div>
    </div>
  );
};

export default Header;
