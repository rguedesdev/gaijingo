// Style Sheet CSS
import styles from "./navbar.module.css";

// Icones
import { FiLogIn } from "react-icons/fi";
import { FaRegEdit } from "react-icons/fa";

function NavbarComponent() {
  return (
    <nav className={styles.navbarContainer}>
      <ul className={styles.navUl}>
        <li className={styles.navLi}>
          <FiLogIn size={16} />
          <span>Login</span>
        </li>
        <li className={styles.navLi}>
          <FaRegEdit size={16} />
          <span>Cadastrar</span>
        </li>
      </ul>
    </nav>
  );
}

export { NavbarComponent };
