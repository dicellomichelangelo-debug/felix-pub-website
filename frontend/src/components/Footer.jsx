import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  GeoAltFill,
  TelephoneFill,
  EnvelopeFill,
  ClockFill,
  Instagram,
  Facebook,
  Whatsapp,
} from "react-bootstrap-icons";
import { contacts } from "../data/contacts";

function Footer() {
  const { name, address, phone, whatsapp, email, hours, social } = contacts;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  const phoneHref = `tel:${phone.replace(/\s/g, "")}`;

  return (
    <footer className="site-footer">
      <Container>
        <Row className="g-4">
          <Col md={4}>
            <h2 className="footer-title">{name}</h2>
            <p className="footer-text">
              Panini, fritti, taglieri e una buona selezione di birre in
              un'atmosfera da pub classico.
            </p>
            <div className="footer-social">
              {social.instagram && (
                <a
                  href={social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <Instagram />
                </a>
              )}
              {social.facebook && (
                <a
                  href={social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <Facebook />
                </a>
              )}
              {whatsapp && (
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                >
                  <Whatsapp />
                </a>
              )}
            </div>
          </Col>

          <Col md={4}>
            <h2 className="footer-title">Contatti</h2>
            <ul className="footer-list">
              <li>
                <GeoAltFill />
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
                  {address}
                </a>
              </li>
              <li>
                <TelephoneFill />
                <a href={phoneHref}>{phone}</a>
              </li>
              {email && (
                <li>
                  <EnvelopeFill />
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              )}
            </ul>
          </Col>

          <Col md={4}>
            <h2 className="footer-title">Orari</h2>
            <ul className="footer-list">
              {hours.map((h) => (
                <li key={h.days}>
                  <ClockFill />
                  <span>
                    <strong>{h.days}</strong>
                    <br />
                    {h.time}
                  </span>
                </li>
              ))}
            </ul>
          </Col>
        </Row>

        <div className="footer-bottom">
          <nav className="footer-nav">
            <Link to="/">Home</Link>
            <Link to="/menu">Menu</Link>
            <Link to="/birre">Birre</Link>
            <Link to="/contatti">Contatti</Link>
          </nav>
          <small>
            © {new Date().getFullYear()} {name}. Tutti i diritti riservati.
          </small>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
