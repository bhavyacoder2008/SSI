import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="navi">
      <div className="heading-component">
        <div className="image">
          <img src="./src/assets/image.png" alt="" />
        </div>

        <span className="heading">
          Shine Scientific International Pvt. Ltd.
        </span>
        {/* <span className="phn"></span><i class="fa-brands fa-whatsapp"></i><p className="num">+91 9540408104</p> */}
      </div>
      <div className="nav">
        <div className="links">
          <Link to="/">Home</Link>
          <Link to="/contact">Contact us</Link>
          <Link to="/product">Products</Link>
        </div>
      </div>
    </div>
  );
}
