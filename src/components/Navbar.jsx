import React, { useState } from "react";
import styles from "./Navbar.module.css";
import logo from "../assets/logo.png";
import search_icon from "../assets/search_icon.png";
import basket_icon from "../assets/basket_icon.png";
import "bootstrap/dist/css/bootstrap.min.css";

const Navbar = () => {
  const [menu, setMenu] = useState("home");
  return (
    <div className={styles.navbar}>
      <img src={logo} alt="site-logo" className={styles.logo} />
      <ul className="navbar-menu">
        <li
          className={`${styles.navItem} ${menu === "home" ? styles.active : ""}
        `}
          onClick={() => setMenu("home")}
        >
          Home
        </li>
        <li
          className={`${styles.navItem} ${
            menu === "menu" ? styles.active : ""
          }`}
          onClick={() => setMenu("menu")}
        >
          Menu
        </li>
        <li
          className={`${styles.navItem} ${
            menu === "mobile-App" ? styles.active : ""
          }`}
          onClick={() => setMenu("mobile-App")}
        >
          Mobile-App
        </li>
        <li
          className={`${styles.navItem} ${
            menu === "contact-us" ? styles.active : ""
          }`}
          onClick={() => setMenu("contact-us")}
        >
          contact-us
        </li>
      </ul>
      <div className={styles.navbar_right}>
        <img src={search_icon} alt="" />
        <div className={styles.navbarSearcIcon}>
          <img src={basket_icon} alt="" />
          <div className={styles.dot}></div>
        </div>
        <button
          type="button"
          className="btn btn-outline-secondary"
          style={{ borderRadius: "50px" }}
        >
          Sign In
        </button>
      </div>
    </div>
  );
};

export default Navbar;
