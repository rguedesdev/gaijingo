"use client";

import { useState } from "react";
import styles from "./sidebar.module.css";

import {
  FaStar,
  FaRegPaperPlane,
  FaBars,
  FaTimes,
  FaUserCircle,
  FaCog,
} from "react-icons/fa";
import { PiCardsThree } from "react-icons/pi";
import { SiLivechat } from "react-icons/si";

function SidebarComponent() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <aside
      className={`${styles.verticalSidebar} ${isOpen ? styles.expanded : styles.collapsed}`}
    >
      <nav className={styles.nav}>
        <header className={styles.header}>
          {/* Botão de Toggle */}
          <div className={styles.sidebarToggleContainer}>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={styles.navToggle}
            >
              <span className={styles.toggleIcons}>
                {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
              </span>
            </button>
          </div>

          {/* Estrutura da Logo dividida entre Ícone e Texto */}
          <figure className={styles.figure}>
            <div className={styles.logoContainer}>
              {/* Substitua pelo src do seu ícone [AL] */}
              <img className={styles.logoIcon} src="" alt="Icon" />
              {/* Substitua pelo src da sua tipografia "AniList" ou texto puro */}
              <span className={styles.logoText}>GajinGO</span>
            </div>
          </figure>
        </header>

        <section className={styles.sidebarWrapper}>
          <ul className={styles.sidebarList}>
            <li className={styles.sidebarItem}>
              <a
                className={styles.sidebarLink}
                href="#"
                data-tooltip="Flashcards"
              >
                <span className={styles.icon}>
                  <PiCardsThree size={22} />
                </span>
                <span className={styles.text}>Flashcards</span>
              </a>
            </li>

            <li className={styles.sidebarItem}>
              <a
                className={styles.sidebarLink}
                href="#"
                data-tooltip="Favourite"
              >
                <span className={styles.icon}>
                  <SiLivechat size={18} />
                </span>
                <span className={styles.text}>Gaijin LiveChat</span>
              </a>
            </li>

            <li className={styles.sidebarItem}>
              <a className={styles.sidebarLink} href="#" data-tooltip="Sent">
                <span className={styles.icon}>
                  <FaRegPaperPlane size={18} />
                </span>
                <span className={styles.text}>Sent</span>
              </a>
            </li>

            <li className={styles.sidebarItem}>
              <a className={styles.sidebarLink} href="#" data-tooltip="Profile">
                <span className={styles.icon}>
                  <FaUserCircle size={18} />
                </span>
                {isOpen && <span className={styles.text}>Perfil</span>}
              </a>
            </li>

            <li className={styles.sidebarItem}>
              <a
                className={styles.sidebarLink}
                href="#"
                data-tooltip="Settings"
              >
                <span className={styles.icon}>
                  <FaCog size={18} />
                </span>
                {isOpen && <span className={styles.text}>Configurações</span>}
              </a>
            </li>
          </ul>
        </section>
      </nav>
    </aside>
  );
}

export { SidebarComponent };

// "use client";

// // Imports Principais
// import { useState } from "react";

// // Style Sheet CSS
// import styles from "./sidebar.module.css";

// // Icones
// import {
//   FaInbox,
//   FaStar,
//   FaRegPaperPlane,
//   FaBars,
//   FaTimes,
//   FaUserCircle,
//   FaCog,
// } from "react-icons/fa";

// import { PiCardsThree } from "react-icons/pi";

// function SidebarComponent() {
//   const [isOpen, setIsOpen] = useState(true);

//   return (
//     <aside
//       className={`${styles.verticalSidebar} ${isOpen ? styles.expanded : styles.collapsed}`}
//     >
//       <nav className={styles.nav}>
//         <header className={styles.header}>
//           {/* Botão de Toggle exatamente como no HTML original */}
//           <div className={styles.sidebarToggleContainer}>
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className={styles.navToggle}
//             >
//               <span className={styles.toggleIcons}>
//                 {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
//               </span>
//             </button>
//           </div>

//           <figure className={styles.figure}>
//             <img className={styles.logo} src={``} alt="Logo" />
//             {isOpen && (
//               <figcaption className={styles.figcaption}>
//                 {/* <p className={styles.userId}>Codepen</p>
//                 <p className={styles.userRole}>Coder</p> */}
//               </figcaption>
//             )}
//           </figure>
//         </header>

//         <section className={styles.sidebarWrapper}>
//           <ul className={styles.sidebarList}>
//             {isOpen && (
//               <li className={`${styles.sidebarItem} ${styles.itemHeading}`}>
//                 <h2 className={styles.sidebarItemHeading}>general</h2>
//               </li>
//             )}

//             <li className={styles.sidebarItem}>
//               <a
//                 className={styles.sidebarLink}
//                 href="#"
//                 data-tooltip="Flashcards"
//               >
//                 <span className={styles.icon}>
//                   <PiCardsThree size={22} />
//                 </span>
//                 {isOpen && <span className={styles.text}>Flashcards</span>}
//               </a>
//             </li>

//             <li className={styles.sidebarItem}>
//               <a
//                 className={styles.sidebarLink}
//                 href="#"
//                 data-tooltip="Favourite"
//               >
//                 <span className={styles.icon}>
//                   <FaStar size={18} />
//                 </span>
//                 {isOpen && <span className={styles.text}>Favourite</span>}
//               </a>
//             </li>

//             <li className={styles.sidebarItem}>
//               <a className={styles.sidebarLink} href="#" data-tooltip="Sent">
//                 <span className={styles.icon}>
//                   <FaRegPaperPlane size={18} />
//                 </span>
//                 {isOpen && <span className={styles.text}>Sent</span>}
//               </a>
//             </li>
//           </ul>

//           <ul className={styles.sidebarList}>
//             {isOpen && (
//               <li className={`${styles.sidebarItem} ${styles.itemHeading}`}>
//                 <h2 className={styles.sidebarItemHeading}>account</h2>
//               </li>
//             )}

//             <li className={styles.sidebarItem}>
//               <a className={styles.sidebarLink} href="#" data-tooltip="Profile">
//                 <span className={styles.icon}>
//                   <FaUserCircle size={18} />
//                 </span>
//                 {isOpen && <span className={styles.text}>Profile</span>}
//               </a>
//             </li>

//             <li className={styles.sidebarItem}>
//               <a
//                 className={styles.sidebarLink}
//                 href="#"
//                 data-tooltip="Settings"
//               >
//                 <span className={styles.icon}>
//                   <FaCog size={18} />
//                 </span>
//                 {isOpen && <span className={styles.text}>Settings</span>}
//               </a>
//             </li>
//           </ul>
//         </section>
//       </nav>
//     </aside>
//   );
// }

// export { SidebarComponent };
