import profileImage from "./assets/profile.webp";
import styles from "./page.module.css";
import { Link } from "react-router-dom";
import logo from "./assets/logo.png";
import { APP_VARIABLES } from "./constants";
import { useSelector } from "react-redux";

export default function Nav({ token }) {
  const { email } = useSelector((state) => state.user) || {};

  const NAV = [
    {
      label: "Templates",
      key: "templates",
    },
    ...(APP_VARIABLES?.superAdminEmail === email
      ? [
          {
            label: "Financials",
            key: "financials",
          },
          {
            label: "Analytics",
            key: "analytics",
          },
          {
            label: "Creds",
            key: "creds",
          },
        ]
      : []),
  ];
  return (
    <div className={styles.navContainer}>
      <div className={styles.navContainerChild}>
        <Link to="/">
          <img src={logo} alt="Logo" style={{ width: 100, height: 40 }} />
        </Link>
      </div>
      {token && (
        <div className={styles.navContainerOption}>
          {NAV.map(({ label, key }) => (
            <Link key={key} className={styles.navContainerChild} to={`/${key}`}>
              {label}
            </Link>
          ))}
        </div>
      )}
      <div className={styles.navContainerProfileChild}>
        {token && (
          <Link to="/profile">
            <img
              src={profileImage}
              alt="Logo"
              style={{ width: 60, height: 60 }}
            />
          </Link>
        )}
      </div>
    </div>
  );
}
