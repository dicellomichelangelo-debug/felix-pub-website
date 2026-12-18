import { Badge } from "react-bootstrap";
import { formatPrice } from "../utils/formatPrice";
import { imageUrl } from "../utils/imageUrl";

const PLACEHOLDER = "/images/placeholder.svg";

function MenuSection({ section }) {
  return (
    <section className="menu-section">
      <h2 className="menu-section-title">
        <span>{section.category}</span>
      </h2>

      <div className="menu-items">
        {section.items.map((item) => (
          <div key={item.id} className="menu-item">
            <img
              src={imageUrl(item.image) || PLACEHOLDER}
              alt={item.name}
              className="menu-item-img"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = PLACEHOLDER;
              }}
            />
            <div className="menu-item-body">
              <div className="menu-item-head">
                <span className="menu-item-name">
                  {item.name}{" "}
                  {item.onTap && <Badge bg="danger">alla spina</Badge>}
                </span>
                <span className="menu-item-dots" aria-hidden="true"></span>
                <span className="menu-item-price">
                  {formatPrice(item.price)}
                </span>
              </div>
              {item.description && (
                <small className="menu-item-desc">{item.description}</small>
              )}
            </div>
          </div>
        ))}
      </div>

      {section.note && <p className="menu-section-note">{section.note}</p>}
    </section>
  );
}

export default MenuSection;
