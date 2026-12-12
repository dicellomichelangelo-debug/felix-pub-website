import { Container, Row, Col } from "react-bootstrap";
import MenuSection from "../components/MenuSection";
import { menu } from "../data/menu";

function Birre() {
  const birre = menu.find((s) => s.slug === "birre");
  const bibite = menu.find((s) => s.slug === "bibite");

  return (
    <Container className="py-5">
      <h1 className="page-title text-center mb-4">Birre e bibite</h1>
      <Row className="g-4">
        <Col md={6}>
          <MenuSection section={birre} />
        </Col>
        <Col md={6}>
          <MenuSection section={bibite} />
        </Col>
      </Row>
    </Container>
  );
}

export default Birre;
