import "../styles/card.css";

const EmployeeCard = ({ name, role, badge, image, dots }) => {
  return (
    <div className="card">
      <img src={image} alt="image is here" className="profile-img" />
      <span>
        <img src={badge} alt="badge" className="badge" />
      </span>
      <div className="text">
        <h3>{name}</h3>
        <p>{role}</p>
        <p><img src={dots} alt="dots" className="dots" /></p>
      </div>
    </div>
  );
};

export default EmployeeCard;
