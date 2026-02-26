import Navbar from "../components/Navbar";
import EmployeeCard from "../components/EmployeeCard";
import Footer from "../components/Footer";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import "../styles/layout.css";

const employees = [
  {
    name: "Ethan Lee",
    role: "IT Specialist",
    badge: "../src/assets/profile_badge.svg",
    image: "../src/assets/men.png",
    dots: "../src/assets/dots.png",
  },
  {
    name: "Emily Baker",
    role: "Marketing Manager",
    badge: "../src/assets/profile_badge.svg",
    image: "../src/assets/women.png",
    dots: "../src/assets/dots.png",
  },
  {
    name: "Michael Shaun",
    role: "Sales Director",
    badge: "../src/assets/profile_badge.svg",
    image: "../src/assets/men.png",
    dots: "../src/assets/dots.png",
  },
  {
    name: "Liam Carter",
    role: "Product Designer",
    badge: "../src/assets/profile_badge.svg",
    image: "../src/assets/women.png",
    dots: "../src/assets/dots.png",
  },
  {
    name: "Methoon Lee",
    role: "Marketing Manager",
    badge: "../src/assets/profile_badge.svg",
    image: "../src/assets/men.png",
    dots: "../src/assets/dots.png",
  },
  {
    name: "Reny Baker",
    role: "IT Specialist",
    badge: "../src/assets/profile_badge.svg",
    image: "../src/assets/women.png",
    dots: "../src/assets/dots.png",
  },
  {
    name: "Michael Starc",
    role: "Sales Director",
    badge: "../src/assets/profile_badge.svg",
    image: "../src/assets/men.png",
    dots: "../src/assets/dots.png",
  },
  {
    name: "Leon Carter",
    role: "Product Designer",
    badge: "../src/assets/profile_badge.svg",
    image: "../src/assets/men.png",
    dots: "../src/assets/dots.png",
  },{
    name: "Mic Shown",
    role: "IT Specialist",
    badge: "../src/assets/profile_badge.svg",
    image: "../src/assets/women.png",
    dots: "../src/assets/dots.png",
  },{
    name: "Micky Tracer",
    role: "Marketing Manager",
    badge: "../src/assets/profile_badge.svg",
    image: "../src/assets/men.png",
    dots: "../src/assets/dots.png",
  },{
    name: "Farry March",
    role: "Product Designer",
    badge: "../src/assets/profile_badge.svg",
    image: "../src/assets/women.png",
    dots: "../src/assets/dots.png",
  },
];

const People = () => {
  return (
    <div className="main-content">
      <Navbar />
      <div className="card-container">
        <div className="plus-contianer">
          <FontAwesomeIcon icon={faMagnifyingGlass} className="icon" />
            <input type="text" placeholder="Search by Employee Name or Number" />
          <img src="../src/assets/plus.png" alt="plus" className="plus" />
        </div>
        <div className="grid">
          {employees.map((emp, index) => (
            <EmployeeCard key={index} {...emp} />
          ))}
        </div>
      <Footer />
      </div>

    </div>
  );
};

export default People;
