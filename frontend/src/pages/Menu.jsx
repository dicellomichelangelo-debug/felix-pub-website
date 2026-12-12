import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import MenuSection from "../components/MenuSection";
import { menu } from "../data/menu";

function Menu() {
  const sections = menu.filter((s) => s.slug !== "birre");

  return (
    <Container className="py-5">
      <h1 className="page-title text-center mb-4">Il nostro menu</h1>
      <Row className="g-4">
        {sections.map((section) => (
          <Col key={section.slug} md={6}>
            <MenuSection section={section} />
          </Col>
        ))}
      </Row>
      <p className="text-center mt-4">
        Cerchi qualcosa da bere? Guarda la{" "}
        <Link to="/birre">selezione di birre</Link>.
      </p>
    </Container>
  );
}

export default Menu;
