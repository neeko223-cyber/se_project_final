import { formatArticleDate, formatKeyword } from "../../utils/format";
import bookmarkIcon from "../../images/bookmark.svg";
import bookmarkHoverIcon from "../../images/bookmark-hover.svg";
import bookmarkMarkedIcon from "../../images/bookmark-marked.svg";
import trashIcon from "../../images/trash.svg";
import trashHoverIcon from "../../images/trash-hover.svg";
import "./NewsCard.css";

function CardActionIcon({ isSavedPage, isSaved, isInactive }) {
  if (isSavedPage) {
    return (
      <span className="card__icon-wrap">
        <img className="card__icon card__icon_trash card__icon_default" src={trashIcon} alt="" />
        <img className="card__icon card__icon_trash card__icon_hover" src={trashHoverIcon} alt="" />
      </span>
    );
  }

  if (isSaved) {
    return <img className="card__icon card__icon_marked" src={bookmarkMarkedIcon} alt="" />;
  }

  return (
    <span className="card__icon-wrap">
      <img className="card__icon card__icon_default" src={bookmarkIcon} alt="" />
      {!isInactive && <img className="card__icon card__icon_hover" src={bookmarkHoverIcon} alt="" />}
    </span>
  );
}

function NewsCard({ article, isSaved, isSavedPage, isLoggedIn, onAction }) {
  let label = "Save article";

  if (isSavedPage) {
    label = "Remove from saved";
  } else if (!isLoggedIn) {
    label = "Sign in to save articles";
  } else if (isSaved) {
    label = "Remove from saved";
  }

  const isInactive = !isSavedPage && !isLoggedIn;
  const actionClassName = [
    "card__action",
    isSaved ? "card__action_saved" : "",
    isInactive ? "card__action_inactive" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className="card">
      <div className="card__image-wrap">
        {article.urlToImage && (
          <img className="card__image" src={article.urlToImage} alt={article.title} />
        )}
        {isSavedPage && article.keyword && (
          <span className="card__keyword">{formatKeyword(article.keyword)}</span>
        )}
        <button
          className={actionClassName}
          type="button"
          aria-label={label}
          onClick={() => onAction(article)}
        >
          <span className="card__tooltip">{label}</span>
          <CardActionIcon isSavedPage={isSavedPage} isSaved={isSaved} isInactive={isInactive} />
        </button>
      </div>
      <div className="card__body">
        <time className="card__date" dateTime={article.publishedAt}>
          {formatArticleDate(article.publishedAt)}
        </time>
        <h3 className="card__title">
          <a className="card__link" href={article.url} target="_blank" rel="noreferrer">
            {article.title}
          </a>
        </h3>
        <p className="card__text">{article.description}</p>
        <p className="card__source">{article.source?.name}</p>
      </div>
    </article>
  );
}

export default NewsCard;
