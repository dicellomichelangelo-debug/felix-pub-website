import { Container, Spinner, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";
import MenuSection from "../components/MenuSection";
import { useMenu } from "../hooks/useMenu";

function Menu() {
  const { menu, loading, error } = useMenu();
  const sections = menu.filter(
    (s) => s.slug !== "birre" && s.slug !== "bibite",
  );

  return (
    <Container className="py-5 menu-container">
      <h1 className="page-title text-center mb-5">Il nostro menu</h1>

      {loading && (
        <div className="text-center">
          <Spinner animation="border" variant="warning" />
        </div>
      )}
      {error && <Alert variant="danger">{error}</Alert>}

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
