import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer>
      <div className="footer-container">
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <ul>
            <li>
              Address : 
              Shine Scientific International Pvt Ltd 3583/2 Gali Hakim Wali
              Netaji Subhash Marg Darya Ganj New Delhi-110002, India.
            </li>
            <li>
              E-mail :{" "}
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=shinescientific@gmail.com"
                target="_blank"
              >
                scientificshine@gmail.com
              </a>{" "}
              (Click on mail to E-mail us)
            </li>
            <li>Whatsapp : +91 9540408104 / 9711462853</li>
          </ul>
        </div>
        <div className="footer-mainLinks">
          <h3>Main Links</h3>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/contact">Contact Us</Link>
            </li>
            <li>
              <Link to="/product">Products</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
