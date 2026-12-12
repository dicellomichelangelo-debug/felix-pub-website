import { Card, ListGroup, Badge } from "react-bootstrap";
import { formatPrice } from "../utils/formatPrice";

const PLACEHOLDER = "/images/placeholder.svg";

function MenuSection({ section }) {
  return (
    <Card className="menu-card h-100">
      <Card.Header as="h2" className="menu-card-title">
        {section.category}
      </Card.Header>
      <ListGroup variant="flush">
        {section.items.map((item) => (
          <ListGroup.Item
            key={item.name}
            className="d-flex align-items-center gap-3"
          >
            <img
              src={item.image || PLACEHOLDER}
              alt={item.name}
              className="menu-item-img"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = PLACEHOLDER;
              }}
            />
            <div className="flex-grow-1">
              <div className="fw-semibold">
                {item.name}{" "}
                {item.onTap && <Badge bg="danger">alla spina</Badge>}
              </div>
              {item.description && (
                <small className="text-muted">{item.description}</small>
              )}
            </div>
            <span className="fw-bold text-nowrap">
              {formatPrice(item.price)}
            </span>
          </ListGroup.Item>
        ))}
      </ListGroup>
      {section.note && (
        <Card.Footer className="small fst-italic">{section.note}</Card.Footer>
      )}
    </Card>
  );
}

export default MenuSection;
