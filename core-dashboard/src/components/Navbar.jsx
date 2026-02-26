import "../styles/navbar.css";

const Navbar = () => {
  return (
    <div className="navbar">
      <h2>People</h2>

      <div className="nav-right">
        <div><img src="../src/assets/mst.png" alt="MST" className="mst" /></div>
        <img src="../src/assets/men.png" alt="image is here" className="avatar"/>
      </div>
    </div>
  );
};

export default Navbar;