import { Link } from "react-router-dom";
import githubIcon from "../../images/github.svg";
import facebookIcon from "../../images/facebook.svg";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p className="footer__copyright">© 2026 Supersite, Powered by News API</p>
      <nav className="footer__nav" aria-label="Footer">
        <div className="footer__links">
          <Link className="footer__link" to="/">
            Home
          </Link>
          <a className="footer__link" href="https://tripleten.com" target="_blank" rel="noreferrer">
            Practicum by Yandex
          </a>
        </div>
        <div className="footer__socials">
          <a className="footer__social" href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
            <img className="footer__icon" src={githubIcon} alt="" />
          </a>
          <a className="footer__social" href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
            <img className="footer__icon" src={facebookIcon} alt="" />
          </a>
        </div>
      </nav>
    </footer>
  );
}

export default Footer;
