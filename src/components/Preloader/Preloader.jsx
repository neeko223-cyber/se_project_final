import notFoundIcon from "../../images/not-found.svg";
import "./Preloader.css";

const messages = {
  nothing: "Sorry, but nothing matched your search terms.",
  error: "Sorry, something went wrong during the request. Please try again later.",
};

function Preloader({ status = "loading" }) {
  if (status === "loading") {
    return (
      <div className="preloader preloader_status_loading" role="status">
        <div className="preloader__circle">
          <div className="circle-preloader" />
        </div>
        <p className="preloader__text">Searching for news...</p>
      </div>
    );
  }

  const title = status === "nothing" ? "Nothing Found" : "";

  return (
    <div className={`preloader preloader_status_${status}`} role="status">
      <img className="preloader__icon" src={notFoundIcon} alt="" />
      {title && <h2 className="preloader__title">{title}</h2>}
      <p className="preloader__text">{messages[status]}</p>
    </div>
  );
}

export default Preloader;
