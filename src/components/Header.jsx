import { Link } from "react-router-dom";
const Header = () => {
  return (
    <div className="header-container">
      <img
        className="logo"
        alt="logo"
        src="https://www.logodesign.net/logo/fast-food-delivery-9162ld.png"
      />
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about">About Us</Link>
        </li>
        <li>
          <Link to="/contact">Contact</Link>
        </li>
        <li>
          <button>Login</button>
        </li>
      </ul>
    </div>
  );
};

export default Header;
