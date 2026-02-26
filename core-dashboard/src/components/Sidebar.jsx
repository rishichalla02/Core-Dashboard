import "../styles/sidebar.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleDoubleLeft,
  faAtlas,
  faBolt,
  faCircle,
  faCircleHalfStroke,
  faCircleInfo,
  faFileText,
  faHome,
  faInfo,
  faMagnifyingGlass,
  faNoteSticky,
  faPeopleGroup,
  faPerson,
  faPersonCirclePlus,
  faPersonRifle,
  faPictureInPicture,
  faPieChart,
  faS,
  faTentArrowDownToLine,
  faUser,
  faUserGroup,
  faUserPlus,
} from "@fortawesome/free-solid-svg-icons";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="logo-contianer">
        <img src="../src/assets/logo.png" alt="logo" className="logo" />
        <FontAwesomeIcon icon={faAngleDoubleLeft} className="arrow" />
      </div>

      <ul className="menu">
        <li>
          <FontAwesomeIcon icon={faHome} className="menu-icon" />
          Home
        </li>
        <li>
          <FontAwesomeIcon icon={faUser} className="menu-icon" />
          My Info
        </li>
        <li className="active">
          {" "}
          <FontAwesomeIcon icon={faUserGroup} className="menu-icon" />
          People
        </li>
        <li>
          {" "}
          <FontAwesomeIcon icon={faPeopleGroup} className="menu-icon" />
          Team Management
        </li>
        <li>
          {" "}
          <FontAwesomeIcon icon={faFileText} className="menu-icon" />
          Project Setup
        </li>
        <li>
          {" "}
          <FontAwesomeIcon icon={faUserPlus} className="menu-icon" />
          Hiring
        </li>
        <li>
          {" "}
          <FontAwesomeIcon icon={faPieChart} className="menu-icon" />
          Report
        </li>
      </ul>

      <div className="settings">
        <FontAwesomeIcon icon={faCircle} className="menu-icon" />
        Settings
      </div>
    </div>
  );
};

export default Sidebar;
