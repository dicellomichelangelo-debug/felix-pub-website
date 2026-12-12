import { Container } from "react-bootstrap";
import MenuSection from "../components/MenuSection";
import { menu } from "../data/menu";

function Birre() {
  const birre = menu.find((s) => s.slug === "birre");
  const bibite = menu.find((s) => s.slug === "bibite");

  return (
    <Container className="py-5 menu-container">
      <h1 className="page-title text-center mb-5">Birre e bibite</h1>
      <MenuSection section={birre} />
      <MenuSection section={bibite} />
    </Container>
  );
}

export default Birre;
