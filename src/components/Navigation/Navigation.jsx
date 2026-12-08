import { NavLink } from "react-router-dom";
import menuWhite from "../../images/menu-white.svg";
import menuBlack from "../../images/menu-black.svg";
import closeWhite from "../../images/close-white.svg";
import closeBlack from "../../images/close-black.svg";
import logoutWhite from "../../images/logout-white.svg";
import logoutBlack from "../../images/logout-black.svg";
import "./Navigation.css";

function linkClassName({ isActive }) {
  return isActive ? "navigation__link navigation__link_active" : "navigation__link";
}

function Navigation({
  theme,
  isLoggedIn,
  userName,
  isMenuOpen,
  onToggleMenu,
  onSignIn,
  onSignOut,
}) {
  const isSolid = theme === "solid";
  const menuIcon = isSolid ? menuBlack : menuWhite;
  const closeIcon = isSolid ? closeBlack : closeWhite;
  const logoutIcon = isSolid ? logoutBlack : logoutWhite;

  return (
    <nav
      className={`navigation navigation_theme_${theme}${isMenuOpen ? " navigation_open" : ""}`}
      aria-label="Main"
    >
      <button
        className="navigation__menu-button"
        type="button"
        aria-expanded={isMenuOpen}
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        onClick={onToggleMenu}
      >
        <img className="navigation__menu-icon" src={isMenuOpen ? closeIcon : menuIcon} alt="" />
      </button>
      <div className="navigation__panel">
        <NavLink className={linkClassName} to="/" end>
          Home
        </NavLink>
        {isLoggedIn && (
          <NavLink className={linkClassName} to="/saved-news">
            Saved articles
          </NavLink>
        )}
        {isLoggedIn ? (
          <button className="navigation__logout" type="button" onClick={onSignOut}>
            <span className="navigation__user">{userName}</span>
            <span className="navigation__logout-icons">
              <img className="navigation__logout-icon navigation__logout-icon_default" src={logoutIcon} alt="" />
              {isSolid && (
                <img className="navigation__logout-icon navigation__logout-icon_hover" src={logoutWhite} alt="" />
              )}
            </span>
          </button>
        ) : (
          <button className="navigation__signin" type="button" onClick={onSignIn}>
            Sign in
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navigation;
