import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import MenuSection from "../components/MenuSection";
import { menu } from "../data/menu";

function Menu() {
  const sections = menu.filter((s) => s.slug !== "birre");

  return (
    <Container className="py-5 menu-container">
      <h1 className="page-title text-center mb-5">Il nostro menu</h1>
      {sections.map((section) => (
        <MenuSection key={section.slug} section={section} />
      ))}
      <p className="text-center mt-4">
        Cerchi qualcosa da bere? Guarda la{" "}
        <Link to="/birre">selezione di birre</Link>.
      </p>
    </Container>
  );
}

export default Menu;
