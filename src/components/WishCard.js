import * as React from "react";
import PropTypes from "prop-types";
import { PLACEHOLDER, resolvePicture, safeUrl } from "../utils";

export default function WishCard({ item, index }) {
  const [isImageOpen, setIsImageOpen] = React.useState(false);
  const openButtonRef = React.useRef(null);
  const closeButtonRef = React.useRef(null);
  const link = safeUrl(item.shopLink);
  const picture = resolvePicture(item.picture);

  React.useEffect(() => {
    if (!isImageOpen) return undefined;

    function onKeyDown(event) {
      if (event.key === "Escape") setIsImageOpen(false);
    }

    closeButtonRef.current?.focus();
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      openButtonRef.current?.focus();
    };
  }, [isImageOpen]);

  return (
    <>
      <article className="item">
        <button
          ref={openButtonRef}
          type="button"
          className="pic image-button"
          onClick={() => setIsImageOpen(true)}
          aria-label={`Enlarge picture of ${item.itemName}`}
        >
          <img
            src={picture}
            alt={item.itemName}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = PLACEHOLDER;
            }}
          />
        </button>
        <div>
          <div className="rank">Wish {index + 1}</div>
          <h3>{item.itemName}</h3>
          {link ? (
            <a href={link} target="_blank" rel="noopener noreferrer">
              {link}
            </a>
          ) : (
            <span>No shop link</span>
          )}
        </div>
      </article>

      {isImageOpen && (
        <div
          className="image-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Full-size picture of ${item.itemName}`}
        >
          <button
            ref={closeButtonRef}
            type="button"
            className="lightbox-close"
            onClick={() => setIsImageOpen(false)}
            aria-label="Close enlarged image"
          >
            ×
          </button>
          <img
            className="lightbox-image"
            src={picture}
            alt={item.itemName}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = PLACEHOLDER;
            }}
          />
        </div>
      )}
    </>
  );
}

WishCard.propTypes = {
  item: PropTypes.shape({
    itemName: PropTypes.string.isRequired,
    shopLink: PropTypes.string,
    picture: PropTypes.string,
  }).isRequired,
  index: PropTypes.number.isRequired,
};
